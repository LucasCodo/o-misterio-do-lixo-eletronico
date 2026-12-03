"""Empacota os arquivos essenciais da Operacao Desconecta em um ZIP offline."""

from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parent.parent
OUT_ZIP = ROOT / "dist" / "operacao-desconecta-offline.zip"

INCLUDE_DIRS = ["assets", "css", "js", "docs", "scripts"]
INCLUDE_FILES = ["index.html", "manifest.webmanifest", "sw.js", "README.md"]


def build_offline_package() -> Path:
    OUT_ZIP.parent.mkdir(parents=True, exist_ok=True)
    added = []
    with zipfile.ZipFile(OUT_ZIP, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for rel in INCLUDE_FILES:
            fp = ROOT / rel
            if fp.is_file():
                zf.write(fp, arcname=rel)
                added.append(rel)

        for folder in INCLUDE_DIRS:
            dir_path = ROOT / folder
            if not dir_path.is_dir():
                continue
            for fp in sorted(dir_path.rglob("*")):
                if fp.is_file() and "__pycache__" not in fp.parts:
                    rel = fp.relative_to(ROOT).as_posix()
                    zf.write(fp, arcname=rel)
                    added.append(rel)

    print(f"Pacote criado com {len(added)} arquivos em: {OUT_ZIP}")
    return OUT_ZIP


if __name__ == "__main__":
    build_offline_package()
