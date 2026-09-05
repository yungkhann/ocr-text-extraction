from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


PROJECT_ROOT = Path(__file__).resolve().parents[3]


class Settings(BaseSettings):
    app_name: str = "АрхивOCR"
    database_url: str = "sqlite:///./storage/ocr.db"
    storage_dir: Path = PROJECT_ROOT / "storage"
    max_upload_mb: int = 50
    frontend_origin: str = "http://localhost:3000"
    ocr_language: str = "rus"
    ocr_dpi: int = 275
    low_confidence_threshold: float = 0.75

    model_config = SettingsConfigDict(env_file=(PROJECT_ROOT / ".env", ".env"), extra="ignore")

    def ensure_storage(self) -> None:
        for name in ("originals", "pages", "processed", "crops"):
            (self.storage_dir / name).mkdir(parents=True, exist_ok=True)


settings = Settings()
