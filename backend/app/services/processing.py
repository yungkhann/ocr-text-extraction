from __future__ import annotations

from datetime import datetime, timezone
import json
from pathlib import Path

import cv2
import fitz
import numpy as np
from PIL import Image
from sqlalchemy import delete, select

from app.core.config import settings
from app.db.session import SessionLocal
from app.models import Correction, Document, OCREvidence, Page, ProcessingRun, Region
from app.services.corrections import suggest_corrections
from app.services.ocr_engines import OCRResult, build_engine, resolve_kraken_model_path
from app.services.ocr_quality import (
    filter_and_deduplicate,
    is_scientific_string,
    is_suspicious_text,
    match_region,
    needs_quality_review,
    text_similarity,
)


def _deskew(gray: np.ndarray) -> np.ndarray:
    coords = np.column_stack(np.where(gray < 180))
    if len(coords) < 100:
        return gray
    angle = cv2.minAreaRect(coords[:, ::-1].astype(np.float32))[-1]
    angle = -(90 + angle) if angle < -45 else -angle
    if abs(angle) < 0.15 or abs(angle) > 5:
        return gray
    height, width = gray.shape
    matrix = cv2.getRotationMatrix2D((width / 2, height / 2), angle, 1.0)
    return cv2.warpAffine(gray, matrix, (width, height), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)


def preprocess_page(source_path: Path, destination_path: Path) -> np.ndarray:
    image = cv2.imread(str(source_path))
    if image is None:
        raise ValueError(f"Could not read rendered page: {source_path}")
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    # Kraken performs materially better on preserved grayscale strokes than on
    # the hard Otsu image the previous Tesseract-first pipeline produced.
    gray = cv2.createCLAHE(clipLimit=1.35, tileGridSize=(12, 12)).apply(gray)
    gray = _deskew(gray)
    destination_path.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(destination_path), gray)
    return gray


def detect_table_boxes(gray: np.ndarray) -> list[tuple[int, int, int, int]]:
    def count_runs(values: np.ndarray) -> int:
        active = values.astype(bool)
        return int(np.count_nonzero(active & ~np.pad(active[:-1], (1, 0), constant_values=False)))

    inverse = cv2.threshold(gray, 180, 255, cv2.THRESH_BINARY_INV)[1]
    horizontal_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (max(30, gray.shape[1] // 20), 1))
    vertical_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (1, max(30, gray.shape[0] // 30)))
    horizontal = cv2.morphologyEx(inverse, cv2.MORPH_OPEN, horizontal_kernel)
    vertical = cv2.morphologyEx(inverse, cv2.MORPH_OPEN, vertical_kernel)
    mask = cv2.add(horizontal, vertical)
    mask = cv2.dilate(mask, np.ones((5, 5), np.uint8), iterations=2)
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    boxes: list[tuple[int, int, int, int]] = []
    page_area = gray.shape[0] * gray.shape[1]
    for contour in contours:
        x, y, width, height = cv2.boundingRect(contour)
        area = width * height
        if area <= page_area * 0.015 or width <= gray.shape[1] * 0.25 or height <= 45:
            continue
        # A scan frame is not a table. Historical covers often have a dark
        # rectangular border plus vertical paper streaks that resemble a grid.
        if area >= page_area * 0.60:
            continue
        # A table needs a grid. This rejects rectangular archive stamps and
        # page borders that previously became large false table regions.
        h_projection = np.count_nonzero(horizontal[y:y + height, x:x + width], axis=1)
        v_projection = np.count_nonzero(vertical[y:y + height, x:x + width], axis=0)
        horizontal_lines = count_runs(h_projection > width * 0.35)
        vertical_lines = count_runs(v_projection > height * 0.35)
        if horizontal_lines >= 3 and vertical_lines >= 2:
            boxes.append((x, y, width, height))
    if not boxes:
        # Faded Soviet tables often have small gaps where rules cross. In that
        # case the combined mask does not form a closed contour, so recover one
        # grid from long interior rule segments without admitting page borders.
        horizontal_contours, _ = cv2.findContours(horizontal, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        vertical_contours, _ = cv2.findContours(vertical, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        horizontal_rules = [
            cv2.boundingRect(contour)
            for contour in horizontal_contours
            if cv2.boundingRect(contour)[2] > gray.shape[1] * 0.25
            and gray.shape[0] * 0.03 < cv2.boundingRect(contour)[1] < gray.shape[0] * 0.95
        ]
        vertical_rules = [
            cv2.boundingRect(contour)
            for contour in vertical_contours
            if cv2.boundingRect(contour)[3] > gray.shape[0] * 0.12
            and gray.shape[1] * 0.03 < cv2.boundingRect(contour)[0] < gray.shape[1] * 0.92
        ]
        if len(horizontal_rules) >= 3 and len(vertical_rules) >= 2:
            left = min(rule[0] for rule in horizontal_rules)
            top = min(rule[1] for rule in horizontal_rules)
            right = max(rule[0] + rule[2] for rule in horizontal_rules)
            bottom = max(rule[1] + rule[3] for rule in horizontal_rules)
            width, height = right - left, bottom - top
            area = width * height
            crossing_verticals = sum(
                left <= x <= right and y < bottom and y + rule_height > top
                for x, y, _, rule_height in vertical_rules
            )
            if (
                crossing_verticals >= 2
                and page_area * 0.015 < area < page_area * 0.60
                and width > gray.shape[1] * 0.25
            ):
                boxes.append((left, top, width, height))
    return boxes


def _is_in_table(box: tuple[int, int, int, int], tables: list[tuple[int, int, int, int]]) -> bool:
    x, y, width, height = box
    center_x, center_y = x + width / 2, y + height / 2
    return any(tx <= center_x <= tx + tw and ty <= center_y <= ty + th for tx, ty, tw, th in tables)


def _group_paragraph_lines(regions: list[dict], max_lines: int = 3) -> list[dict]:
    """Combine vertically adjacent full lines into small review paragraphs."""
    grouped: list[dict] = []
    for source in sorted(regions, key=lambda item: (item["y"], item["x"])):
        item = dict(source)
        item["_line_count"] = 1
        item["_last_box"] = (item["x"], item["y"], item["width"], item["height"])
        if not grouped or item["region_type"] == "table":
            grouped.append(item)
            continue
        previous = grouped[-1]
        if previous["region_type"] == "table" or previous["_line_count"] >= max_lines:
            grouped.append(item)
            continue

        px, py, pw, ph = previous["_last_box"]
        ix, iy, iw, ih = item["_last_box"]
        gap = iy - (py + ph)
        overlap = max(0, min(px + pw, ix + iw) - max(px, ix)) / max(1, min(pw, iw))
        aligned = abs(px - ix) <= max(150, int(max(pw, iw) * 0.12))
        close = -min(ph, ih) * 0.30 <= gap <= max(ph, ih) * 1.05
        if overlap < 0.56 or not aligned or not close:
            grouped.append(item)
            continue

        old_weight = max(1, len(previous["raw_ocr"]))
        new_weight = max(1, len(item["raw_ocr"]))
        previous["confidence"] = round(
            (previous["confidence"] * old_weight + item["confidence"] * new_weight) / (old_weight + new_weight), 4
        )
        previous["engine_confidence"] = previous["confidence"]
        previous["raw_ocr"] = f'{previous["raw_ocr"]}\n{item["raw_ocr"]}'
        left = min(previous["x"], item["x"])
        top = min(previous["y"], item["y"])
        right = max(previous["x"] + previous["width"], item["x"] + item["width"])
        bottom = max(previous["y"] + previous["height"], item["y"] + item["height"])
        previous.update(x=left, y=top, width=right - left, height=bottom - top)
        previous["_line_count"] += 1
        previous["_last_box"] = item["_last_box"]

    for item in grouped:
        item.pop("_line_count", None)
        item.pop("_last_box", None)
    return grouped


def _regions_from_result(result: OCRResult, table_boxes: list[tuple[int, int, int, int]]) -> list[dict]:
    regions: list[dict] = []
    for line in result.lines:
        x, y, width, height = line.bbox
        box = (x, y, width, height)
        regions.append({
            "region_type": "table" if _is_in_table(box, table_boxes) else "paragraph",
            "x": x,
            "y": y,
            "width": width,
            "height": height,
            "reading_order": 0,
            "raw_ocr": line.text,
            "confidence": line.confidence,
            "engine_confidence": line.confidence,
            "ocr_engine": result.engine,
        })
    paragraphs = [region for region in regions if region["region_type"] != "table"]
    table_regions: list[dict] = []
    for table_box in table_boxes:
        matching = [
            region
            for region in regions
            if region["region_type"] == "table" and _is_in_table(
                (region["x"], region["y"], region["width"], region["height"]), [table_box]
            )
        ]
        confidence = sum(item["confidence"] for item in matching) / len(matching) if matching else 0.0
        table_regions.append(
            {
                "region_type": "table",
                "x": table_box[0],
                "y": table_box[1],
                "width": table_box[2],
                "height": table_box[3],
                "reading_order": 0,
                "raw_ocr": "\n".join(item["raw_ocr"] for item in matching),
                "confidence": round(confidence, 4),
                "engine_confidence": round(confidence, 4),
                "ocr_engine": result.engine,
            }
        )
    combined = sorted(_group_paragraph_lines(paragraphs) + table_regions, key=lambda item: (item["y"], item["x"]))
    for reading_order, item in enumerate(combined):
        item["reading_order"] = reading_order
    return combined


def _comparison_for_region(primary: dict, secondary: list[dict]) -> dict | None:
    if primary["region_type"] == "table":
        matching = [item for item in secondary if _is_in_table(
            (item["x"], item["y"], item["width"], item["height"]),
            [(primary["x"], primary["y"], primary["width"], primary["height"])],
        )]
        if not matching:
            return None
        return {
            "raw_ocr": "\n".join(item["raw_ocr"] for item in matching),
            "confidence": round(sum(item["confidence"] for item in matching) / len(matching), 4),
            "ocr_engine": matching[0]["ocr_engine"],
        }
    matching: list[dict] = []
    left, right = primary["x"], primary["x"] + primary["width"]
    top, bottom = primary["y"], primary["y"] + primary["height"]
    for candidate in secondary:
        center_y = candidate["y"] + candidate["height"] / 2
        horizontal_overlap = max(
            0,
            min(right, candidate["x"] + candidate["width"]) - max(left, candidate["x"]),
        ) / max(1, min(primary["width"], candidate["width"]))
        if top <= center_y <= bottom and horizontal_overlap >= 0.35:
            matching.append(candidate)
    if not matching:
        matched = match_region(primary, secondary)
        matching = [matched] if matched else []
    if not matching:
        return None
    matching.sort(key=lambda item: (item["y"], item["x"]))
    return {
        "raw_ocr": "\n".join(item["raw_ocr"] for item in matching),
        "confidence": round(sum(item["confidence"] for item in matching) / len(matching), 4),
        "ocr_engine": matching[0]["ocr_engine"],
    }


def _review_confidence(primary_confidence: float, text: str, similarity: float | None) -> tuple[float, bool]:
    suspicious = needs_quality_review(text)
    review_confidence = primary_confidence
    if suspicious:
        review_confidence = min(review_confidence, 0.64)
    if similarity is not None and similarity < 0.82:
        review_confidence = min(review_confidence, 0.69)
    # Meaningful scientific strings remain reviewable but are never discarded
    # or changed automatically merely because their shape is unusual.
    if is_scientific_string(text):
        suspicious = False
    return round(max(0.0, min(1.0, review_confidence)), 4), suspicious


def _write_metrics(document_id: str, run_id: str, metrics: dict) -> None:
    destination = settings.storage_dir / "metrics" / document_id
    destination.mkdir(parents=True, exist_ok=True)
    (destination / f"{run_id}.json").write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")


def _model_label(primary_name: str) -> str | None:
    if primary_name != "kraken":
        return None
    try:
        return str(resolve_kraken_model_path())
    except RuntimeError:
        return f"{settings.kraken_model_path} (unavailable; fallback reported)"


def retry_document(document_id: str) -> None:
    process_document(document_id)


def process_document(document_id: str) -> None:
    db = SessionLocal()
    run: ProcessingRun | None = None
    try:
        document = db.get(Document, document_id)
        if not document:
            return
        document.status = "processing"
        primary_name = settings.ocr_primary_engine.casefold()
        fallback_name = settings.ocr_fallback_engine.casefold()
        run = ProcessingRun(document_id=document.id, engine=primary_name)
        db.add(run)
        db.commit()

        primary_engine = build_engine(primary_name)
        fallback_engine = build_engine(fallback_name) if fallback_name != primary_name else None
        comparison_engine = fallback_engine if settings.ocr_compare_engines else None

        source = Path(document.original_path)
        pdf = fitz.open(source)
        document.page_count = len(pdf)
        page_dir = settings.storage_dir / "pages" / document.id
        processed_dir = settings.storage_dir / "processed" / document.id
        page_dir.mkdir(parents=True, exist_ok=True)
        processed_dir.mkdir(parents=True, exist_ok=True)

        existing_pages = {page.page_number: page for page in db.scalars(select(Page).where(Page.document_id == document.id))}
        page_errors: list[str] = []
        fallback_events: list[str] = []
        comparison_events: list[str] = []
        ready_count = 0
        metric_totals: dict[str, int | float] = {
            "total_detected_regions": 0,
            "meaningful_regions": 0,
            "garbage_regions_rejected": 0,
            "needs_review_count": 0,
            "suspicious_quality_count": 0,
            "confidence_sum": 0.0,
        }
        for page_index, pdf_page in enumerate(pdf):
            page_number = page_index + 1
            image_path = page_dir / f"page_{page_number:04d}.png"
            processed_path = processed_dir / f"page_{page_number:04d}.png"
            matrix = fitz.Matrix(settings.ocr_dpi / 72, settings.ocr_dpi / 72)
            pixmap = pdf_page.get_pixmap(matrix=matrix, alpha=False)
            pixmap.save(image_path)

            page = existing_pages.get(page_number)
            if page is None:
                page = Page(
                    document_id=document.id,
                    page_number=page_number,
                    image_path=str(image_path),
                    width=pixmap.width,
                    height=pixmap.height,
                    status="processing",
                )
                db.add(page)
                db.flush()
            else:
                page.image_path = str(image_path)
                page.width = pixmap.width
                page.height = pixmap.height
                page.status = "processing"
                region_ids = select(Region.id).where(Region.page_id == page.id)
                db.execute(delete(OCREvidence).where(OCREvidence.region_id.in_(region_ids)))
                db.execute(delete(Correction).where(Correction.region_id.in_(region_ids)))
                db.execute(delete(Region).where(Region.page_id == page.id))
            db.commit()

            try:
                processed = preprocess_page(image_path, processed_path)
                tables = detect_table_boxes(processed)
                active_engine = primary_engine
                try:
                    primary_result = primary_engine.recognize(processed_path)
                except Exception as primary_error:
                    if fallback_engine is None:
                        raise
                    active_engine = fallback_engine
                    primary_result = fallback_engine.recognize(processed_path)
                    fallback_events.append(f"Page {page_number}: {primary_name} failed: {primary_error}")

                detected = _regions_from_result(primary_result, tables)
                extracted, rejected_count = filter_and_deduplicate(detected, processed)
                secondary_regions: list[dict] = []
                if comparison_engine is not None and active_engine.name != comparison_engine.name:
                    try:
                        comparison_result = comparison_engine.recognize(processed_path)
                        secondary_regions = _regions_from_result(comparison_result, tables)
                    except Exception as comparison_error:
                        comparison_events.append(
                            f"Page {page_number}: comparison engine {comparison_engine.name} failed: {comparison_error}"
                        )

                for item in extracted:
                    comparison = _comparison_for_region(item, secondary_regions)
                    similarity = text_similarity(item["raw_ocr"], comparison["raw_ocr"]) if comparison else None
                    signal_similarity = (
                        similarity
                        if comparison
                        and comparison["confidence"] >= 0.40
                        and not is_suspicious_text(comparison["raw_ocr"])
                        else None
                    )
                    item["confidence"], suspicious = _review_confidence(
                        item["engine_confidence"], item["raw_ocr"], signal_similarity
                    )
                    raw_text = item["raw_ocr"]
                    suggestion = suggest_corrections(db, raw_text, document.document_family, item["confidence"])
                    engine_confidence = item.pop("engine_confidence")
                    region = Region(page_id=page.id, suggested_text=suggestion, **item)
                    db.add(region)
                    db.flush()
                    db.add(
                        OCREvidence(
                            region_id=region.id,
                            engine=active_engine.name,
                            raw_ocr=raw_text,
                            confidence=engine_confidence,
                            similarity=1.0,
                        )
                    )
                    if comparison:
                        db.add(
                            OCREvidence(
                                region_id=region.id,
                                engine=comparison["ocr_engine"],
                                raw_ocr=comparison["raw_ocr"],
                                confidence=comparison["confidence"],
                                similarity=round(similarity or 0.0, 4),
                            )
                        )
                    if suspicious:
                        metric_totals["suspicious_quality_count"] += 1
                    if item["confidence"] < settings.low_confidence_threshold:
                        metric_totals["needs_review_count"] += 1
                    metric_totals["confidence_sum"] += engine_confidence

                metric_totals["total_detected_regions"] += len(detected)
                metric_totals["meaningful_regions"] += len(extracted)
                metric_totals["garbage_regions_rejected"] += rejected_count
                page.status = "ready"
            except Exception as page_error:
                page.status = "failed"
                page_errors.append(f"Page {page_number}: {page_error}")
                db.commit()
                continue
            db.commit()
            ready_count += 1

        document.status = "review_ready" if ready_count else "failed"
        messages = fallback_events + comparison_events + page_errors
        if not ready_count:
            run.status = "failed"
        elif page_errors:
            run.status = "completed_with_errors"
        elif fallback_events or comparison_events:
            run.status = "completed_with_fallback"
        else:
            run.status = "completed"
        run.error_message = "\n".join(messages)[:4000] if messages else None
        run.finished_at = datetime.now(timezone.utc)
        db.commit()

        meaningful = int(metric_totals["meaningful_regions"])
        _write_metrics(
            document.id,
            run.id,
            {
                "document_id": document.id,
                "run_id": run.id,
                "primary_engine": primary_name,
                "model": _model_label(primary_name),
                "compare_engines": settings.ocr_compare_engines,
                "fallback_engine": fallback_name,
                "fallback_pages": len(fallback_events),
                "comparison_errors": len(comparison_events),
                "page_errors": len(page_errors),
                "total_detected_regions": int(metric_totals["total_detected_regions"]),
                "meaningful_regions": meaningful,
                "garbage_regions_rejected": int(metric_totals["garbage_regions_rejected"]),
                "needs_review_count": int(metric_totals["needs_review_count"]),
                "suspicious_quality_count": int(metric_totals["suspicious_quality_count"]),
                "average_ocr_confidence": round(float(metric_totals["confidence_sum"]) / meaningful, 4)
                if meaningful
                else None,
            },
        )
    except Exception as exc:
        db.rollback()
        document = db.get(Document, document_id)
        if document:
            document.status = "failed"
        if run:
            run.status = "failed"
            run.error_message = str(exc)[:4000]
            run.finished_at = datetime.now(timezone.utc)
        db.commit()
    finally:
        db.close()


def crop_region(region: Region) -> Path:
    page = region.page
    source = Path(page.image_path)
    destination = settings.storage_dir / "crops" / f"{region.id}.png"
    if not destination.exists():
        image = Image.open(source)
        pad = 12
        bounds = (
            max(0, region.x - pad),
            max(0, region.y - pad),
            min(page.width, region.x + region.width + pad),
            min(page.height, region.y + region.height + pad),
        )
        image.crop(bounds).save(destination)
    return destination
