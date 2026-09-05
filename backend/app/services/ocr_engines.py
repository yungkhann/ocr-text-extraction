from __future__ import annotations

from abc import ABC, abstractmethod
from collections import defaultdict
from dataclasses import dataclass, field
from pathlib import Path

import pytesseract
from PIL import Image
from pytesseract import Output

from app.core.config import settings


@dataclass(slots=True)
class OCRLine:
    text: str
    bbox: tuple[int, int, int, int]
    confidence: float
    engine: str


@dataclass(slots=True)
class OCRResult:
    engine: str
    lines: list[OCRLine] = field(default_factory=list)


class OCREngine(ABC):
    name: str

    @abstractmethod
    def recognize(self, image_path: Path) -> OCRResult:
        """Recognize useful line-level review units from a page image."""


def resolve_kraken_model_path() -> Path:
    configured = settings.kraken_model_path.expanduser()
    if configured.is_file():
        return configured
    candidates = sorted((Path.home() / ".local" / "share" / "htrmopo").glob("**/medium.safetensors"))
    if candidates:
        return candidates[-1]
    raise RuntimeError(
        f"Kraken model not found at {configured}. Run `kraken get {settings.kraken_model_doi}` "
        "or set KRAKEN_MODEL_PATH."
    )


def _polygon_bbox(points: list[list[int]] | list[tuple[int, int]]) -> tuple[int, int, int, int]:
    if not points:
        return 0, 0, 0, 0
    xs = [int(point[0]) for point in points]
    ys = [int(point[1]) for point in points]
    left, top, right, bottom = min(xs), min(ys), max(xs), max(ys)
    return left, top, max(1, right - left), max(1, bottom - top)


class KrakenEngine(OCREngine):
    name = "kraken"

    def __init__(self, model_path: Path | None = None):
        self.model_path = model_path
        self._segmentation_model = None
        self._recognition_model = None

    def _load(self):
        if self._segmentation_model is None or self._recognition_model is None:
            from kraken.tasks import RecognitionTaskModel, SegmentationTaskModel

            self._segmentation_model = SegmentationTaskModel.load_model()
            self.model_path = self.model_path or resolve_kraken_model_path()
            self._recognition_model = RecognitionTaskModel.load_model(self.model_path)
        return self._segmentation_model, self._recognition_model

    def recognize(self, image_path: Path) -> OCRResult:
        from kraken.configs import RecognitionInferenceConfig, SegmentationInferenceConfig

        segmentation_model, recognition_model = self._load()
        image = Image.open(image_path).convert("RGB")
        cpu = settings.kraken_device.casefold() == "cpu"
        accelerator = "cpu" if cpu else "auto"
        device: int | str = 1 if cpu else settings.kraken_device
        segmentation = segmentation_model.predict(
            image,
            SegmentationInferenceConfig(accelerator=accelerator, device=device, raise_on_error=False),
        )
        records = recognition_model.predict(
            image,
            segmentation,
            RecognitionInferenceConfig(
                accelerator=accelerator,
                device=device,
                batch_size=8,
                num_threads=4,
                raise_on_error=False,
            ),
        )
        lines: list[OCRLine] = []
        for record in records:
            text = record.prediction.strip()
            confidences = [float(value) for value in record.confidences]
            bbox = _polygon_bbox(record.boundary or record.baseline)
            lines.append(
                OCRLine(
                    text=text,
                    bbox=bbox,
                    confidence=round(sum(confidences) / len(confidences), 4) if confidences else 0.0,
                    engine=self.name,
                )
            )
        return OCRResult(engine=self.name, lines=lines)


class TesseractEngine(OCREngine):
    name = "tesseract"

    def recognize(self, image_path: Path) -> OCRResult:
        try:
            data = pytesseract.image_to_data(
                Image.open(image_path),
                lang=settings.ocr_language,
                config="--oem 1 --psm 6",
                output_type=Output.DICT,
            )
        except pytesseract.TesseractNotFoundError as exc:
            raise RuntimeError("Tesseract is not installed or not on PATH") from exc
        except pytesseract.TesseractError as exc:
            raise RuntimeError(
                f"Tesseract failed; confirm language data '{settings.ocr_language}' is installed: {exc}"
            ) from exc

        grouped: dict[tuple[int, int, int], list[int]] = defaultdict(list)
        for index, text in enumerate(data["text"]):
            if text and text.strip():
                grouped[(data["block_num"][index], data["par_num"][index], data["line_num"][index])].append(index)

        lines: list[OCRLine] = []
        for indexes in grouped.values():
            words = [data["text"][index].strip() for index in indexes]
            confidences = [float(data["conf"][index]) for index in indexes if float(data["conf"][index]) >= 0]
            left = min(data["left"][index] for index in indexes)
            top = min(data["top"][index] for index in indexes)
            right = max(data["left"][index] + data["width"][index] for index in indexes)
            bottom = max(data["top"][index] + data["height"][index] for index in indexes)
            lines.append(
                OCRLine(
                    text=" ".join(words),
                    bbox=(left, top, right - left, bottom - top),
                    confidence=round((sum(confidences) / len(confidences)) / 100, 4) if confidences else 0.0,
                    engine=self.name,
                )
            )
        return OCRResult(engine=self.name, lines=lines)


def build_engine(name: str) -> OCREngine:
    normalized = name.strip().casefold()
    if normalized == "kraken":
        return KrakenEngine()
    if normalized == "tesseract":
        return TesseractEngine()
    raise ValueError(f"Unsupported OCR engine: {name}")
