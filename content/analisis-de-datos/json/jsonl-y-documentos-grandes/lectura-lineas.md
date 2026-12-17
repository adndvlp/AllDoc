---
titulo: Leer línea por línea
orden: 20
busqueda:
  - streaming
  - leer ndjson
  - for line
plantilla: curso
---

## Explicación

Recorre un archivo JSONL con `for` y deserializa cada línea. El archivo no necesita cargarse entero en memoria.

## Ejemplo [1] · Sumar montos incrementalmente

```python probar
total = 0
with open(ruta_jsonl, encoding="utf-8") as f:
    for linea in f:
        total += json.loads(linea)["monto"]
print(total)
```

Solo se mantiene el acumulador y el registro actual.

### Resultado

`250.5`.

## Para recordar

Una línea vacía no es un valor JSON válido; define si la rechazas o la omites.
