from app.models import CorrectionPattern
from app.services.corrections import (
    extract_pattern_pairs,
    is_protected_token,
    preserve_case,
    suggest_corrections,
)


def test_extracts_only_unambiguous_word_replacement():
    assert extract_pattern_pairs("геологичеекой отчёт", "геологической отчёт") == [
        ("геологичеекой", "геологической")
    ]
    assert extract_pattern_pairs("полностью другой текст", "большая новая редакция документа") == []


def test_numeric_scientific_and_identifier_tokens_are_protected():
    for value in ["0,25", "1950", "Fe2O3", "SiO2", "Sі02", "Fе203", "MnO", "1:50000", "M-44-96-A"]:
        assert is_protected_token(value), value


def test_case_preserving_correction():
    assert preserve_case("геологичеекой", "геологической") == "геологической"
    assert preserve_case("Геологичеекой", "геологической") == "Геологической"
    assert preserve_case("ГЕОЛОГИЧЕЕКОЙ", "геологической") == "ГЕОЛОГИЧЕСКОЙ"


def test_known_pattern_changes_future_suggestion_without_touching_numbers(db):
    db.add(CorrectionPattern(wrong_form="геологичеекой", correct_form="геологической", frequency=3))
    db.commit()
    result = suggest_corrections(db, "Геологичеекой 1950 Fe2O3 1:50000", None, confidence=0.4)
    assert result == "Геологической 1950 Fe2O3 1:50000"


def test_mixed_script_scientific_tokens_are_never_autocorrected(db):
    db.add(CorrectionPattern(wrong_form="і", correct_form="i", frequency=9))
    db.commit()
    result = suggest_corrections(db, "Sі02 Fе203 76,40 M-44-96-A", None, confidence=0.2)
    assert result is None
