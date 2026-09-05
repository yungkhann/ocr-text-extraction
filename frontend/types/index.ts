export type DocumentRecord = {
  id: string;
  filename: string;
  status: "uploaded" | "processing" | "review_ready" | "failed" | "verified";
  page_count: number;
  language: string;
  document_family: string | null;
  created_at: string;
  updated_at: string;
  total_regions: number;
  low_confidence_regions: number;
  verified_regions: number;
  changed_regions: number;
  ready_pages: number;
  last_error: string | null;
};

export type Region = {
  id: string;
  region_type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  reading_order: number;
  raw_ocr: string;
  suggested_text: string | null;
  verified_text: string | null;
  confidence: number;
  ocr_engine: string;
  created_at: string;
  updated_at: string;
};

export type PageSummary = {
  id: string;
  page_number: number;
  width: number;
  height: number;
  status: string;
  image_url: string;
  region_count: number;
  low_confidence_count: number;
};

export type PageRecord = PageSummary & { regions: Region[] };

export type CorrectionHistory = {
  id: string;
  before_text: string;
  after_text: string;
  created_at: string;
};

export type OCREvidence = {
  id: string;
  engine: string;
  raw_ocr: string;
  confidence: number;
  similarity: number | null;
  created_at: string;
};
