"""Valida integridade estatica dos arquivos offline, PWA, acessibilidade e referencias de midia."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def validate() -> None:
    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    for icon in manifest["icons"]:
        rel = icon["src"].lstrip("./")
        assert (ROOT / rel).is_file(), f"Icone do manifest ausente: {rel}"

    sw_text = (ROOT / "sw.js").read_text(encoding="utf-8")
    urls = re.findall(r'"\./([^"]*)"', sw_text)
    assert len(urls) >= 20, f"Lista PRECACHE_URLS pequena demais: {len(urls)}"
    for rel in urls:
        if not rel:
            continue
        assert (ROOT / rel).is_file(), f"Recurso do sw.js ausente: {rel}"

    dossie_txt = (ROOT / "js" / "data" / "dossie.js").read_text(encoding="utf-8")
    html_txt = (ROOT / "index.html").read_text(encoding="utf-8")
    for label, txt in [("dossie.js", dossie_txt), ("index.html", html_txt)]:
        for match in re.findall(r"assets/[A-Za-z0-9_./-]+", txt):
            assert (ROOT / match).is_file(), f"Asset referenciado em {label} ausente: {match}"

    # Checagens essenciais de acessibilidade no index.html
    for marker in ('lang="pt-BR"', 'class="skip-link"', 'id="sr-announcer"', 'id="sr-alert"', 'id="pause-modal"', 'id="reset-modal"'):
        assert marker in html_txt, f"Marcador de acessibilidade ausente no index.html: {marker}"

    for img_tag in re.findall(r"<img\b[^>]*>", html_txt):
        assert "alt=" in img_tag, f"Tag <img> sem atributo alt: {img_tag}"

    for pattern in ("*.html", "*.css", "*.js", "*.webmanifest"):
        for fp in ROOT.rglob(pattern):
            content = fp.read_text(encoding="utf-8")
            ext_urls = re.findall(r"https?://[^\s\"'>)]+", content)
            assert not ext_urls, f"URL externa encontrada em {fp}: {ext_urls}"

    print(
        f"VALIDACAO_OK | manifest_icons={len(manifest['icons'])} | "
        f"sw_precache={len(urls)} | a11y_checks=ok | external_urls=0"
    )


if __name__ == "__main__":
    validate()
