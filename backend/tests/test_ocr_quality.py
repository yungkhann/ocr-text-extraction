import numpy as np
import cv2

from app.services.ocr_quality import filter_and_deduplicate, has_scientific_content, is_suspicious_text
from app.services.processing import _group_paragraph_lines, _review_confidence, detect_table_boxes


def region(text: str, *, x: int = 20, confidence: float = 0.9) -> dict:
    return {
        "region_type": "paragraph",
        "x": x,
        "y": 20,
        "width": 160,
        "height": 30,
        "reading_order": 0,
        "raw_ocr": text,
        "confidence": confidence,
        "engine_confidence": confidence,
        "ocr_engine": "kraken",
    }


def test_rejects_consonant_garbage_but_preserves_scientific_values():
    assert is_suspicious_text("ЗждФжЖжЖжж")
    for value in ["SiO2", "Fe2O3", "MnO", "1:50000", "M-44-96-A", "1950 г.", "76,40"]:
        assert has_scientific_content(value), value
        assert not is_suspicious_text(value), value


def test_filters_blank_garbage_and_duplicate_regions():
    image = np.full((200, 300), 255, dtype=np.uint8)
    image[20:50, 20:180] = 80
    source = [region("Геологическая карта"), region("Геологическая карта", x=21), region("ЗждФжЖжЖжж"), region("")]
    accepted, rejected = filter_and_deduplicate(source, image)
    assert [item["raw_ocr"] for item in accepted] == ["Геологическая карта"]
    assert rejected == 3


def test_engine_disagreement_is_a_review_signal_without_replacing_primary_text():
    confidence, suspicious = _review_confidence(0.94, "Геологическая карта Рудного Алтая", 0.71)
    assert confidence < 0.75
    assert suspicious is False


def test_adjacent_lines_become_small_paragraph_not_token_cards():
    lines = [
        {**region("Первая строка", x=20), "y": 20},
        {**region("Вторая строка", x=24), "y": 55},
        {**region("Третья строка", x=22), "y": 90},
        {**region("Отдельный заголовок", x=20), "y": 180},
    ]
    grouped = _group_paragraph_lines(lines)
    assert len(grouped) == 2
    assert grouped[0]["raw_ocr"] == "Первая строка\nВторая строка\nТретья строка"
    assert grouped[1]["raw_ocr"] == "Отдельный заголовок"


def test_table_detector_keeps_grid_but_rejects_outer_page_border():
    image = np.full((1000, 800), 245, dtype=np.uint8)
    cv2.rectangle(image, (10, 10), (790, 990), 30, 5)
    for y in (250, 350, 450, 700):
        cv2.line(image, (120, y), (680, y), 25, 5)
    for x in (120, 320, 500, 680):
        cv2.line(image, (x, 250), (x, 700), 25, 5)
    boxes = detect_table_boxes(image)
    assert len(boxes) == 1
    x, y, width, height = boxes[0]
    assert x > 50 and y > 100
    assert width < 700 and height < 600


def test_scientific_table_region_bypasses_prose_garbage_heuristics():
    image = np.full((400, 500), 245, dtype=np.uint8)
    image[50:350, 50:450:30] = 30
    table = {**region("SiO2 | 76,40 | Fe2O3 | 0,26"), "region_type": "table", "x": 50, "y": 50, "width": 400, "height": 300}
    accepted, rejected = filter_and_deduplicate([table], image)
    assert len(accepted) == 1
    assert rejected == 0
