#!/usr/bin/env python3
"""Genera salidas/cuaderno/curso.html: cuaderno de los módulos 1, 2, 3 y 5.

Contenido condensado en scripts/cuaderno_curso/*.txt; las diapositivas salen de material/.
"""
import html, json, re
from pathlib import Path
from cuaderno_tendencias import RAIZ, imagen

FUENTES = RAIZ / "scripts/cuaderno_curso"
SALIDA = RAIZ / "salidas/cuaderno/curso.html"


def md(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    s = re.sub(r"`(.+?)`", r"<code>\1</code>", s)
    s = re.sub(r"(?<!\w)_(.+?)_(?!\w)", r"<i>\1</i>", s)
    return re.sub(r"\(([^()]*diap\.[^()]*)\)", r"<small class=cita>(\1)</small>", s)


def arbol(lineas):
    nodos, pila = [], [(-1, None)]
    for l in lineas:
        nivel = (len(l) - len(l.lstrip())) // 2
        nodo = (l.strip(), [])
        while pila[-1][0] >= nivel:
            pila.pop()
        (pila[-1][1][1] if pila[-1][1] else nodos).append(nodo)
        pila.append((nivel, nodo))

    def pintar(n, nivel):
        texto, hijos = n
        if not hijos:
            return f"<li><span>{md(texto)}</span></li>"
        cuerpo = "".join(pintar(h, nivel + 1) for h in hijos)
        return f"<li><details open><summary>{md(texto)}</summary><ul>{cuerpo}</ul></details></li>"

    return f'<ul class="mapa">{"".join(pintar(n, 0) for n in nodos)}</ul>'


def convertir(lineas):
    """Convierte el marcado de las fuentes (y de las guías) en tarjetas HTML."""
    tarjetas, titulo, cuerpo, i = [], "", [], 0

    def cerrar():
        if cuerpo:
            ancho = any(x.startswith(('<ul class="mapa', '<div class="flujo', '<pre')) or x.count("<th>") > 4 for x in cuerpo)
            tarjetas.append(f'<article class="card{" ancha" if ancho else ""}">{f"<h3>{md(titulo)}</h3>" if titulo else ""}{"".join(cuerpo)}</article>')
            cuerpo.clear()

    while i < len(lineas):
        l = lineas[i]
        m = re.match(r"#{2,4} (.+)", l)
        if m:
            cerrar()
            titulo = m.group(1)
        elif l == "@mapa":
            j = i + 1
            if j < len(lineas):
                j += 1
                while j < len(lineas) and lineas[j].startswith("  "):
                    j += 1
            cuerpo.append(arbol(lineas[i + 1:j]))
            i = j - 1
        elif l.startswith(("@flujo ", "@capas ")):
            tipo, resto = l[1:].split(" ", 1)
            pasos = [p.strip() for p in resto.split(" > ")]
            cuerpo.append(f'<div class="{tipo}">' + "".join(
                f'<span{" class=abierta" if p.endswith(":abierta") else ""}>{md(p.replace(" :", " · "))}</span>' for p in pasos) + "</div>")
        elif l in ("@html", "```"):
            fin = "@fin" if l == "@html" else "```"
            j = lineas.index(fin, i + 1)
            bloque = "\n".join(lineas[i + 1:j])
            cuerpo.append(bloque if l == "@html" else f"<pre>{html.escape(bloque)}</pre>")
            i = j
        elif l.startswith("@guia "):
            _, nombre, sec = l.split()
            texto = (RAIZ / f"salidas/guias/{nombre}.md").read_text(encoding="utf-8")
            patron = rf"^## (?:Parte )?{sec}\. [^\n]*\n(.*?)(?=^## |\Z)"
            parte = re.search(patron, texto, re.M | re.S)
            if not parte:
                raise SystemExit(f"No encuentro la sección {sec} en {nombre}")
            cerrar()
            titulo = ""
            tarjetas.append(convertir(parte.group(1).split("\n")))
        elif l.startswith("|"):
            filas = []
            while i < len(lineas) and lineas[i].startswith("|"):
                celdas = [c.strip() for c in lineas[i][1:-1].split("|")]
                if not all(re.fullmatch(r":?-+:?", c) for c in celdas):
                    filas.append(celdas)
                i += 1
            i -= 1
            cab = "".join(f"<th>{md(c)}</th>" for c in filas[0])
            resto = "".join("<tr>" + "".join(f"<td>{md(c)}</td>" for c in f) + "</tr>" for f in filas[1:])
            cuerpo.append(f"<div class=tabla><table><tr>{cab}</tr>{resto}</table></div>")
        elif re.match(r"\s*(-|\d+\.) ", l):
            cuerpo.append(f'<p class="v-{(len(l) - len(l.lstrip())) // 2}">• {md(re.sub(r"^\s*(-|\d+\.) ", "", l))}</p>')
        elif l.strip() and l.strip() != "---":
            cuerpo.append(f"<p>{md(l.lstrip('> ').strip())}</p>")
        i += 1
    cerrar()
    return "".join(tarjetas)


def diapositivas(slug):
    ruta = next(RAIZ.glob(f"material/[1235]-*/{slug}.md"))
    t = re.split(r"^## Diapositiva (\d+)([^\n]*)$", ruta.read_text(encoding="utf-8"), flags=re.M)
    total = len(t) // 3
    res = []
    for n, marca, cuerpo in zip(t[1::3], t[2::3], t[3::3]):
        n = int(n)
        if n <= 2 or n == total:
            continue
        if "**Contenido visual" in cuerpo:
            cuerpo = cuerpo.split("**Contenido visual", 1)[1].split("\n", 1)[1]
        texto = re.sub(r"^> Imagen.*$|^---$|[*#`]", "", cuerpo, flags=re.M)
        texto = "\n".join(x.strip() for x in texto.split("\n") if x.strip())
        img = ruta.parent / "img" / slug / f"p-{n:02d}.png"
        res.append({"n": n, "t": texto, "img": imagen(img) if "VISUAL" in marca and img.exists() else ""})
    return res


def main():
    mazos = []
    for f in sorted(FUENTES.glob("*.txt")):
        for bloque in re.split(r"^= ", f.read_text(encoding="utf-8"), flags=re.M)[1:]:
            lineas = bloque.rstrip().split("\n")
            slug, titulo, modulo = [x.strip() for x in lineas[0].split("|")]
            mazos.append({"id": slug, "titulo": titulo, "modulo": modulo,
                          "html": convertir(lineas[1:]), "diaps": diapositivas(slug)})
    datos = json.dumps(mazos, ensure_ascii=False).replace("</", "<\\/")
    plantilla = (FUENTES / "plantilla.html").read_text(encoding="utf-8")
    SALIDA.write_text(plantilla.replace("/*DATOS*/null", datos), encoding="utf-8")
    imgs = sum(1 for m in mazos for d in m["diaps"] if d["img"])
    print(f"{SALIDA} · {len(mazos)} mazos · {imgs} imágenes · {SALIDA.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
