from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class RegionUpdate(BaseModel):
    verified_text: str = Field(max_length=100_000)


class RegionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    region_type: str
    x: int
    y: int
    width: int
    height: int
    reading_order: int
    raw_ocr: str
    suggested_text: str | None
    verified_text: str | None
    confidence: float
    ocr_engine: str
    created_at: datetime
    updated_at: datetime


class PageSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    page_number: int
    width: int
    height: int
    status: str
    image_url: str
    region_count: int
    low_confidence_count: int


class PageOut(PageSummary):
    regions: list[RegionOut]


class DocumentOut(BaseModel):
    id: str
    filename: str
    status: str
    page_count: int
    language: str
    document_family: str | None
    created_at: datetime
    updated_at: datetime
    total_regions: int
    low_confidence_regions: int
    verified_regions: int
    changed_regions: int
    ready_pages: int
    last_error: str | None = None


class UploadOut(BaseModel):
    id: str
    status: str


class CorrectionHistoryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    before_text: str
    after_text: str
    created_at: datetime


class OCREvidenceOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    engine: str
    raw_ocr: str
    confidence: float
    similarity: float | None
    created_at: datetime


class MessageOut(BaseModel):
    detail: str
