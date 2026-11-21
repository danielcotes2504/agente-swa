#!/usr/bin/env python3
"""Valida kahoot/banco.json y genera kahoot/banco.js para la app del Kahoot.

Uso:  python3 scripts/kahoot_banco.py      (desde agente-swa/)

Cada pregunta en banco.json:
  {"mazo": "4-disponibilidad", "diap": 21, "pregunta": "...",
   "opciones": ["A", "B", "C", "D"], "correcta": 0, "explicacion": "..."}
- 2 opciones (V/F) o 4; "correcta" es el índice (0..n-1).
- Límites de Kahoot: pregunta <= 120 caracteres, cada opción <= 75.
- "mazo" debe existir en material/.
banco.js se genera: no lo edites a mano.
"""
import json, sys, unicodedata
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
SRC = BASE / "kahoot" / "banco.json"
OUT = BASE / "kahoot" / "banco.js"

nfc = lambda s: unicodedata.normalize("NFC", s)
mazos = {nfc(md.stem): nfc(md.parent.name) for md in (BASE / "material").glob("*/*.md")}
banco = json.loads(SRC.read_text(encoding="utf-8"))
for q in banco:
    if "mazo" in q:
        q["mazo"] = nfc(q["mazo"])
errores, vistas = [], set()
for i, q in enumerate(banco, 1):
    donde = f"#{i} ({q.get('mazo', '?')})"
    faltan = {"mazo", "diap", "pregunta", "opciones", "correcta", "explicacion"} - q.keys()
    if faltan:
        errores.append(f"{donde}: faltan campos {sorted(faltan)}"); continue
    if q["mazo"] not in mazos:
        errores.append(f"{donde}: el mazo no existe en material/")
    if len(q["pregunta"]) > 120:
        errores.append(f"{donde}: pregunta de {len(q['pregunta'])} caracteres (máx 120)")
    if len(q["opciones"]) not in (2, 4):
        errores.append(f"{donde}: debe tener 2 o 4 opciones")
    for o in q["opciones"]:
        if len(o) > 75:
            errores.append(f"{donde}: opción de {len(o)} caracteres (máx 75): {o[:40]}…")
    if len(set(q["opciones"])) != len(q["opciones"]):
        errores.append(f"{donde}: opciones repetidas")
    if not (isinstance(q["correcta"], int) and 0 <= q["correcta"] < len(q["opciones"])):
        errores.append(f"{donde}: índice 'correcta' inválido")
    clave = q["pregunta"].strip().lower()
    if clave in vistas:
        errores.append(f"{donde}: pregunta duplicada")
    vistas.add(clave)

if errores:
    print("Errores en banco.json:"); print("\n".join("  - " + e for e in errores)); sys.exit(1)

for i, q in enumerate(banco, 1):
    q["id"] = i
    q["modulo"] = mazos[q["mazo"]]
OUT.write_text("// Generado por scripts/kahoot_banco.py desde banco.json. No editar.\n"
               "window.BANCO_PREGUNTAS = " + json.dumps(banco, ensure_ascii=False, indent=1) + ";\n",
               encoding="utf-8")
from collections import Counter
print(f"OK: {len(banco)} preguntas → {OUT.relative_to(BASE)}")
for mazo, n in sorted(Counter(q["mazo"] for q in banco).items()):
    print(f"  {mazo}: {n}")
