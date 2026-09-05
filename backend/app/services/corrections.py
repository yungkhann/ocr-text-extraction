import re
from difflib import SequenceMatcher
from pathlib import Path

from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.models import CorrectionPattern
from app.models.models import utcnow


TOKEN_RE = re.compile(r"[A-Za-zА-Яа-яЁё0-9]+(?:[.,:/-][A-Za-zА-Яа-яЁё0-9]+)*|\s+|[^\w\s]", re.UNICODE)
WORD_RE = re.compile(r"^[A-Za-zА-Яа-яЁё]+$", re.UNICODE)
NUMERIC_RE = re.compile(r"^\d+(?:[.,]\d+)?%?$")
IDENTIFIER_RE = re.compile(r"^(?=.*\d)[A-Za-zА-Яа-яЁё0-9]+(?:[:/.,-][A-Za-zА-Яа-яЁё0-9]+)*$")
CHEMICAL_RE = re.compile(r"^(?:[A-Z][a-z]?){2,}$")


def is_protected_token(token: str) -> bool:
    compact = token.strip()
    if not compact:
        return True
    return bool(
        NUMERIC_RE.fullmatch(compact)
        or IDENTIFIER_RE.fullmatch(compact)
        or CHEMICAL_RE.fullmatch(compact)
        or any(char.isdigit() for char in compact)
    )


def preserve_case(source: str, replacement: str) -> str:
    if source.isupper():
        return replacement.upper()
    if source[:1].isupper() and source[1:].islower():
        return replacement[:1].upper() + replacement[1:].lower()
    return replacement.lower() if source.islower() else replacement


def levenshtein(a: str, b: str) -> int:
    if len(a) < len(b):
        return levenshtein(b, a)
    previous = list(range(len(b) + 1))
    for index_a, char_a in enumerate(a, 1):
        current = [index_a]
        for index_b, char_b in enumerate(b, 1):
            current.append(min(current[-1] + 1, previous[index_b] + 1, previous[index_b - 1] + (char_a != char_b)))
        previous = current
    return previous[-1]


def extract_pattern_pairs(before: str, after: str) -> list[tuple[str, str]]:
    before_words = re.findall(r"[A-Za-zА-Яа-яЁё]+", before)
    after_words = re.findall(r"[A-Za-zА-Яа-яЁё]+", after)
    matcher = SequenceMatcher(a=[w.lower() for w in before_words], b=[w.lower() for w in after_words])
    pairs: list[tuple[str, str]] = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "replace" and i2 - i1 == 1 and j2 - j1 == 1:
            wrong, correct = before_words[i1], after_words[j1]
            if wrong.lower() != correct.lower() and not is_protected_token(wrong) and not is_protected_token(correct):
                pairs.append((wrong.lower(), correct.lower()))
    return pairs


def remember_correction(db: Session, before: str, after: str, document_family: str | None) -> list[tuple[str, str]]:
    pairs = extract_pattern_pairs(before, after)
    for wrong, correct in pairs:
        stmt = select(CorrectionPattern).where(
            CorrectionPattern.wrong_form == wrong,
            CorrectionPattern.correct_form == correct,
            CorrectionPattern.document_family.is_(document_family) if document_family is None else CorrectionPattern.document_family == document_family,
        )
        pattern = db.scalar(stmt)
        if pattern:
            pattern.frequency += 1
            pattern.last_seen_at = utcnow()
        else:
            db.add(CorrectionPattern(wrong_form=wrong, correct_form=correct, document_family=document_family))
    return pairs


def _vocabulary() -> set[str]:
    path = Path(__file__).resolve().parents[1] / "data" / "geology_ru.txt"
    return {line.strip().lower() for line in path.read_text(encoding="utf-8").splitlines() if line.strip()}


def suggest_corrections(db: Session, raw_text: str, document_family: str | None, confidence: float = 0.0) -> str | None:
    patterns = db.scalars(
        select(CorrectionPattern).where(
            or_(CorrectionPattern.document_family.is_(None), CorrectionPattern.document_family == document_family)
        ).order_by(CorrectionPattern.frequency.desc())
    ).all()
    exact: dict[str, str] = {}
    for pattern in patterns:
        exact.setdefault(pattern.wrong_form.lower(), pattern.correct_form)

    candidates = set(_vocabulary())
    candidates.update(exact.values())
    changed = False
    output: list[str] = []
    for token in TOKEN_RE.findall(raw_text):
        lower = token.lower()
        replacement: str | None = None
        if WORD_RE.fullmatch(token) and not is_protected_token(token):
            if lower in exact:
                replacement = exact[lower]
            elif confidence < 0.75 and len(lower) >= 5:
                ranked = sorted((levenshtein(lower, candidate), candidate) for candidate in candidates if abs(len(candidate) - len(lower)) <= 2)
                if ranked and ranked[0][0] <= 2:
                    second_distance = ranked[1][0] if len(ranked) > 1 else 99
                    if second_distance - ranked[0][0] >= 1:
                        replacement = ranked[0][1]
        if replacement and replacement.lower() != lower:
            output.append(preserve_case(token, replacement))
            changed = True
        else:
            output.append(token)
    return "".join(output) if changed else None

