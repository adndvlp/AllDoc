---
titulo: JSON a CSV
orden: 20
busqueda:
  - DictWriter
  - writeheader
  - JSON CSV
plantilla: curso
---

## Explicación

`csv.DictWriter` convierte diccionarios planos en filas delimitadas. Declara las columnas para obtener una salida consistente.

## Ejemplo [1] · Exportar montos a CSV

```python probar
import csv
p = carpeta / "resumen.csv"
with open(p, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["id", "monto"])
    w.writeheader()
    w.writerows(resumen)
print(p.read_text(encoding="utf-8"))
```

El encabezado y tres filas se escriben sin conservar tipos explícitos.

### Resultado

Líneas `id,monto`, `101,120.5`, `102,80`, `103,50`.

## Para recordar

CSV no guarda tipos ni objetos anidados de manera nativa.
