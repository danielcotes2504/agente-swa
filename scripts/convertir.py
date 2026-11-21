#!/usr/bin/env python3
"""Convierte las diapositivas PDF de resources/ a Markdown + PNG por página.

Uso:  python3 scripts/convertir.py            (desde agente-swa/)
Requiere poppler-utils (pdftotext, pdftoppm, pdfimages, pdfinfo).

Salida:
  material/<modulo>/<deck>.md          texto por diapositiva
  material/<modulo>/img/<deck>/p-NN.png  render de cada diapositiva
  material/INDICE.md                   índice general
Si existe transcripciones/<deck>.md (secciones "## N"), su contenido se inserta
en la diapositiva N como "Contenido visual". Esas transcripciones se escriben a
mano/IA mirando el PNG y no se pierden al reconvertir.
Las diapositivas con imágenes de contenido (no decorativas) o con poco texto
se marcan como [VISUAL] para que el agente abra el PNG.

Las imágenes solo se regeneran si el CONTENIDO del PDF cambió (hash SHA-256
guardado en material/.fuentes.json), no por la fecha del archivo: así, bajar
los PDF de Drive en otro equipo no obliga a regenerar todo.
"""
import re, sys, json, hashlib, subprocess, collections, unicodedata
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
SRC = BASE / "resources"
OUT = BASE / "material"
MANIFIESTO = OUT / ".fuentes.json"
DPI = "80"          # 960x540pt -> ~1067x600 px, legible y liviano
POCO_TEXTO = 25     # palabras por debajo de esto => probablemente visual

def run(*cmd):
    return subprocess.run(cmd, capture_output=True, text=True, check=True).stdout

def paginas_con_imagen(pdf):
    """Páginas con imágenes de contenido. Una imagen cuyo objeto se repite en
    3+ páginas se considera decorativa (fondos, portadillas, logos)."""
    filas = []
    for linea in run("pdfimages", "-list", str(pdf)).splitlines()[2:]:
        c = linea.split()
        if len(c) > 10 and c[2] == "image" and int(c[3]) * int(c[4]) > 150 * 150:
            filas.append((int(c[0]), c[10]))
    usos = collections.Counter(obj for _, obj in set(filas))
    return {p for p, obj in filas if usos[obj] < 3}

def transcripciones(deck):
    f = BASE / "transcripciones" / f"{deck}.md"
    if not f.exists():
        return {}
    partes = re.split(r"^## (\d+)\s*$", f.read_text(encoding="utf-8"), flags=re.M)
    return {int(partes[i]): partes[i + 1].strip() for i in range(1, len(partes), 2)}

def nfc(texto):
    """Normaliza Unicode (la ñ puede venir descompuesta según el sistema o Drive)."""
    return unicodedata.normalize("NFC", texto)

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for bloque in iter(lambda: f.read(1 << 20), b""):
            h.update(bloque)
    return h.hexdigest()

def limpiar(t):
    t = t.replace("\f", "").strip()
    t = re.sub(r"\n{3,}", "\n\n", t)
    return t

pdfs = sorted(SRC.glob("*/*.pdf"), key=lambda p: nfc(str(p)))
if not pdfs:
    sys.exit(f"No hay PDF en {SRC}/<modulo>/. Descarga la carpeta resources/ desde Proton Drive "
             "(ver GUIA-MANTENIMIENTO.md). No se modificó nada.")

manifiesto = json.loads(MANIFIESTO.read_text(encoding="utf-8")) if MANIFIESTO.exists() else {}
indice = ["# Índice del material\n"]
for pdf in pdfs:
    modulo, deck = nfc(pdf.parent.name), nfc(pdf.stem)
    dest = OUT / modulo
    imgdir = dest / "img" / deck
    imgdir.mkdir(parents=True, exist_ok=True)
    n = int(re.search(r"Pages:\s+(\d+)", run("pdfinfo", str(pdf))).group(1))
    con_img = paginas_con_imagen(pdf)
    pngs = sorted(imgdir.glob("p-*.png"))
    huella = sha256(pdf)
    anterior = manifiesto.get(deck, {}).get("sha256")
    cambio = anterior is not None and anterior != huella
    if cambio or len(pngs) != n:
        for f in pngs:
            f.unlink()
        run("pdftoppm", "-png", "-r", DPI, str(pdf), str(imgdir / "p"))
        if cambio and (BASE / "transcripciones" / f"{deck}.md").exists():
            print(f"  ⚠ {deck}: el PDF cambió y ya tenía transcripciones; revisa que la numeración siga coincidiendo")
    manifiesto[deck] = {"modulo": modulo, "archivo": nfc(pdf.name), "paginas": n, "sha256": huella}
    # pdftoppm nombra p-01.png o p-001.png según n; normalizamos a 2-3 dígitos
    ancho = len(str(n))
    md = [f"# {deck}\n", f"Fuente: `resources/{modulo}/{nfc(pdf.name)}` · {n} diapositivas\n"]
    visuales = []
    trans = transcripciones(deck)
    for p in range(1, n + 1):
        texto = limpiar(run("pdftotext", "-f", str(p), "-l", str(p), str(pdf), "-"))
        palabras = len(texto.split())
        visual = p in con_img or palabras < POCO_TEXTO
        png = f"img/{deck}/p-{p:0{ancho}d}.png"
        etiqueta = " [VISUAL]" if visual else ""
        md.append(f"\n---\n\n## Diapositiva {p}{etiqueta}\n")
        if visual:
            visuales.append(p)
            md.append(f"> Imagen: `{png}`\n")
        md.append(texto or "_(sin texto)_")
        if p in trans:
            md.append("\n**Contenido visual (transcrito de la imagen):**\n")
            md.append(trans[p])
        md.append("")
    (dest / f"{deck}.md").write_text("\n".join(md), encoding="utf-8")
    indice.append(f"- `{modulo}/{deck}.md` — {n} diapositivas, {len(visuales)} visuales, {len(trans)} transcritas")
    print(f"{modulo}/{deck}: {n} págs, {len(visuales)} visuales, {len(trans)} transcritas")

(OUT / "INDICE.md").write_text("\n".join(indice) + "\n", encoding="utf-8")
MANIFIESTO.write_text(json.dumps(manifiesto, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
