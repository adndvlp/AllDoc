---
titulo: Escribir y añadir registros
orden: 30
busqueda:
  - append
  - jsonl
  - ndjson
  - dump por línea
plantilla: curso
---

## Explicación

Para escribir JSONL, serializa cada registro sin sangría y agrega un salto de línea. El modo `a` permite añadir registros al final.

## Ejemplo [1] · Añadir un registro a una copia

```python probar
p = carpeta / "copia.jsonl"
p.write_text(ruta_jsonl.read_text(encoding="utf-8"), encoding="utf-8")
with open(p, "a", encoding="utf-8") as f:
    f.write(json.dumps({"id": 104, "monto": 10}) + "\n")
print(len(p.read_text(encoding="utf-8").splitlines()))
```

El archivo original permanece intacto.

### Resultado

`4`.

## Para recordar

Un documento por línea; no uses `indent` en JSONL.
