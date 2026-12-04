#!/usr/bin/env python3
"""Genera salidas/cuaderno/tendencias.html: cuaderno buscable y autocontenido del módulo 4.

Fuentes: salidas/guias/tendencias-de-arquitectura.md y material/4-tendencias-de-arquitectura/.
Las imágenes se embeben reducidas (requiere Pillow); sin Pillow se enlazan por ruta relativa.
"""
import base64, io, json, os, re
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    Image = None

RAIZ = Path(__file__).resolve().parent.parent
MOD = RAIZ / "material/4-tendencias-de-arquitectura"
GUIA = RAIZ / "salidas/guias/tendencias-de-arquitectura.md"
PLANTILLA = RAIZ / "scripts/cuaderno_plantilla.html"
SALIDA = RAIZ / "salidas/cuaderno/tendencias.html"


def imagen(ruta):
    if Image is None:
        return os.path.relpath(ruta, SALIDA.parent)
    im = Image.open(ruta).convert("RGB")
    im.thumbnail((1100, 1100))
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=62, method=4)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


def tabla(lineas):
    filas = [[c.strip() for c in l.strip().strip("|").split("|")] for l in lineas]
    return filas[0], filas[2:]


def bloques(texto):
    """Divide markdown en viñetas, párrafos y tablas."""
    lineas, i = texto.split("\n"), 0
    while i < len(lineas):
        l = lineas[i]
        if l.startswith("|"):
            j = i
            while j < len(lineas) and lineas[j].startswith("|"):
                j += 1
            yield "tabla", tabla(lineas[i:j])
            i = j
            continue
        if l.strip() and l.strip() != "---":
            yield "texto", re.sub(r"^- ", "", l.strip())
        i += 1


def leer_guia():
    texto = GUIA.read_text(encoding="utf-8")
    partes = {m.group(1): m.group(2) for m in re.finditer(r"^## (\d)\. [^\n]*\n(.*?)(?=^## |\Z)", texto, re.M | re.S)}
    _, (cab, filas) = next(b for b in bloques(partes["1"]) if b[0] == "tabla")
    mapa = {f[0].strip("*"): dict(zip(["problema", "idea", "mejora", "cuesta"], f[1:])) for f in filas}
    fichas = []
    for m in re.finditer(r"^### (.+?)\n(.*?)(?=^### |\Z)", partes["2"], re.M | re.S):
        titulo, cuerpo = m.group(1), m.group(2)
        slug = re.search(r"\(`([\w-]+)`\)", titulo)
        nombre = re.sub(r"\s*\(`.*`\)", "", titulo).strip()
        if slug:
            slug = slug.group(1)
        else:
            slug = "rag-and-vector-databases" if nombre.startswith("RAG") else "slm"
        notas = []
        for tipo, b in bloques(cuerpo):
            if tipo == "texto":
                notas.append(b)
            else:
                c, fs = b
                notas += [f"**{f[0]}** (trade-off) → " + " · ".join(f"{c[k]}: {f[k]}" for k in range(1, len(c))) for f in fs]
        corto = "Monolito modular" if slug == "monolitos-modulares" else next((k for k in mapa if nombre.startswith(k.split(" +")[0])), None)
        if corto not in mapa:
            raise SystemExit(f"Sin fila en el mapa rápido: {nombre}")
        fichas.append({"id": slug, "nombre": nombre, "notas": notas, **mapa.get(corto, {})})
    extras = []
    for tipo, b in bloques(partes["3"]):
        if tipo == "tabla":
            extras += [{"tipo": "Confusión", "texto": f"**{a}** → {c}"} for a, c in b[1]]
    extras += [{"tipo": "Números", "texto": b} for t, b in bloques(partes["4"]) if t == "texto"]
    return fichas, extras


def leer_mazo(slug):
    texto = (MOD / f"{slug}.md").read_text(encoding="utf-8")
    trozos = re.split(r"^## Diapositiva (\d+)[^\n]*$", texto, flags=re.M)
    diaps = []
    for n, cuerpo in zip(trozos[1::2], trozos[2::2]):
        img = MOD / "img" / slug / f"p-{int(n):02d}.png"
        lineas = [l.strip() for l in cuerpo.split("\n")]
        lineas = [re.sub(r"[*_#>]+", "", l).strip() for l in lineas if l and l != "---" and not l.startswith("> Imagen")]
        diaps.append({"n": int(n), "t": "\n".join(l for l in lineas if l), "img": imagen(img) if img.exists() else ""})
    return diaps


def main():
    fichas, extras = leer_guia()
    faltan = {p.stem for p in MOD.glob("*.md")} - {f["id"] for f in fichas}
    if faltan:
        raise SystemExit(f"Mazos sin ficha en la guía: {sorted(faltan)}")
    for f in fichas:
        f["diaps"] = leer_mazo(f["id"])
    datos = json.dumps({"fichas": fichas, "extras": extras}, ensure_ascii=False).replace("</", "<\\/")
    SALIDA.parent.mkdir(parents=True, exist_ok=True)
    SALIDA.write_text(PLANTILLA.read_text(encoding="utf-8").replace("/*DATOS*/null", datos), encoding="utf-8")
    print(f"{SALIDA} · {len(fichas)} tendencias · {sum(len(f['diaps']) for f in fichas)} diapositivas · {SALIDA.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
