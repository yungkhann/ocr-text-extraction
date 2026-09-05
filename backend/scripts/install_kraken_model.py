"""Download the pinned Kraken model and copy it to the runtime path."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path


MODEL_DOI = "10.5281/zenodo.21788410"
DESTINATION = Path("/models/medium.safetensors")


def main() -> None:
    if DESTINATION.is_file():
        return
    subprocess.run(["kraken", "get", MODEL_DOI], check=True)
    matches = sorted((Path.home() / ".local" / "share" / "htrmopo").glob("**/medium.safetensors"))
    if not matches:
        raise RuntimeError(f"Kraken downloaded {MODEL_DOI}, but medium.safetensors was not found")
    DESTINATION.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(matches[-1], DESTINATION)


if __name__ == "__main__":
    main()
