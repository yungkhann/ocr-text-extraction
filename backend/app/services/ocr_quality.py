from __future__ import annotations

import re
from difflib import SequenceMatcher

import numpy as np


SCIENTIFIC_PATTERNS = (
    re.compile(r"\b(?:[A-ZА-ЯЁ]-?\d+(?:-\d+)*(?:-[A-ZА-ЯЁ])?)\b"),
    re.compile(r"\b\d+\s*:\s*\d+\b"),
    re.compile(r"\b\d{4}\s*г\.?\b", re.IGNORECASE),
    re.compile(r"\b\d+[,.]\d+\b"),
    re.compile(r"\b(?:[A-Z][a-z]?\d*){2,}\b"),
)
CYRILLIC_VOWELS = set("аеёиоуыэюяАЕЁИОУЫЭЮЯ")


def normalize_text(text: str) -> str:
    return " ".join(text.casefold().split())


def has_scientific_content(text: str) -> bool:
    return any(pattern.search(text) for pattern in SCIENTIFIC_PATTERNS)


def is_scientific_string(text: str) -> bool:
    value = text.strip().strip(".,;:()[]{}")
    return any(pattern.fullmatch(value) for pattern in SCIENTIFIC_PATTERNS)


def text_similarity(first: str, second: str) -> float:
    left, right = normalize_text(first), normalize_text(second)
    if not left or not right:
        return 0.0
    return SequenceMatcher(None, left, right).ratio()


def ink_density(image: np.ndarray, box: tuple[int, int, int, int]) -> float:
    x, y, width, height = box
    crop = image[max(0, y):max(0, y + height), max(0, x):max(0, x + width)]
    if crop.size == 0:
        return 0.0
    if crop.ndim == 3:
        crop = crop.mean(axis=2)
    return float(np.count_nonzero(crop < 200) / crop.size)


def is_suspicious_text(text: str) -> bool:
    value = text.strip()
    if not value or is_scientific_string(value):
        return False
    visible = [character for character in value if not character.isspace()]
    if len(visible) < 2:
        return True
    alphanumeric = sum(character.isalnum() for character in visible)
    if alphanumeric / len(visible) < 0.48:
        return True
    if re.search(r"(.)\1{4,}", value, flags=re.IGNORECASE):
        return True
    cyrillic = [character for character in visible if "а" <= character.casefold() <= "я" or character.casefold() == "ё"]
    # Long consonant-only Cyrillic strings are typical OCR noise, not Russian words.
    if len(cyrillic) >= 8 and not any(character in CYRILLIC_VOWELS for character in cyrillic):
        return True
    words = re.findall(r"[A-Za-zА-Яа-яЁё]+", value)
    if len(value) >= 14 and len(words) <= 1 and not any(character.isdigit() for character in value):
        return True
    return False


def needs_quality_review(text: str) -> bool:
    """Flags plausible text that still looks corrupted without deleting evidence."""
    value = text.strip()
    if not value or is_scientific_string(value):
        return False
    visible = [character for character in value if not character.isspace()]
    latin = sum("a" <= character.casefold() <= "z" for character in visible)
    cyrillic = sum("а" <= character.casefold() <= "я" or character.casefold() == "ё" for character in visible)
    if latin >= 3 and cyrillic >= 3:
        return True
    unusual = sum(not character.isalnum() and character not in ".,:;!?()[]{}\"'«»—–-/+%№" for character in visible)
    return bool(visible) and unusual / len(visible) > 0.12


def is_meaningful_region(region: dict, page_image: np.ndarray) -> bool:
    text = region.get("raw_ocr", "").strip()
    if not text:
        return False
    box = (region["x"], region["y"], region["width"], region["height"])
    page_height, page_width = page_image.shape[:2]
    if region["width"] < 8 or region["height"] < 7:
        return False
    density = ink_density(page_image, box)
    if density < 0.006:
        return False
    if region.get("region_type") == "table":
        # A table is already supported by multiple intersecting image rules;
        # prose-language heuristics are invalid for formula/value-heavy cells.
        return sum(character.isalnum() for character in text) >= 3
    # Exclude long, thin page rules/borders even if OCR emits punctuation for them.
    if region["width"] > page_width * 0.75 and region["height"] < max(12, page_height * 0.006):
        return False
    near_edge = region["x"] <= 4 or region["y"] <= 4 or region["x"] + region["width"] >= page_width - 4
    if near_edge and density > 0.72 and not has_scientific_content(text):
        return False
    return not is_suspicious_text(text)


def intersection_over_union(first: dict, second: dict) -> float:
    left = max(first["x"], second["x"])
    top = max(first["y"], second["y"])
    right = min(first["x"] + first["width"], second["x"] + second["width"])
    bottom = min(first["y"] + first["height"], second["y"] + second["height"])
    intersection = max(0, right - left) * max(0, bottom - top)
    if not intersection:
        return 0.0
    first_area = first["width"] * first["height"]
    second_area = second["width"] * second["height"]
    return intersection / max(1, first_area + second_area - intersection)


def filter_and_deduplicate(regions: list[dict], page_image: np.ndarray) -> tuple[list[dict], int]:
    meaningful = [region for region in regions if is_meaningful_region(region, page_image)]
    meaningful.sort(key=lambda item: (-item.get("engine_confidence", item["confidence"]), item["y"], item["x"]))
    accepted: list[dict] = []
    for candidate in meaningful:
        duplicate = any(
            intersection_over_union(candidate, existing) >= 0.72
            and (
                text_similarity(candidate["raw_ocr"], existing["raw_ocr"]) >= 0.72
                or normalize_text(candidate["raw_ocr"]) in normalize_text(existing["raw_ocr"])
                or normalize_text(existing["raw_ocr"]) in normalize_text(candidate["raw_ocr"])
            )
            for existing in accepted
        )
        if not duplicate:
            accepted.append(candidate)
    accepted.sort(key=lambda item: (item["y"], item["x"]))
    for order, region in enumerate(accepted):
        region["reading_order"] = order
    return accepted, len(regions) - len(accepted)


def match_region(primary: dict, candidates: list[dict]) -> dict | None:
    overlaps = [(intersection_over_union(primary, candidate), candidate) for candidate in candidates]
    overlaps = [item for item in overlaps if item[0] >= 0.08]
    if not overlaps:
        return None
    overlaps.sort(key=lambda item: item[0], reverse=True)
    return overlaps[0][1]
