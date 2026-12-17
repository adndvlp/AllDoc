---
titulo: Exportación CSV y JSON
orden: 60
busqueda:
  - to_csv
  - json.dump
  - UTF-8
plantilla: curso
---

## Explicación

Guarda los registros en un formato que pueda utilizar otra herramienta.

## Ejemplo [1] · Guardar datos en dos formatos

```python probar
import csv
with TemporaryDirectory() as tmp:
    p = Path(tmp)
    (p / "pedidos.json").write_text(json.dumps(PEDIDOS), encoding="utf-8")
    with (p / "pedidos.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=PEDIDOS[0].keys())
        w.writeheader()
        w.writerows(PEDIDOS)
    print(len((p / "pedidos.csv").read_text().splitlines()))
```

Los archivos JSON y CSV tienen representaciones distintas de datos anidados y nulos.

### Resultado

`5` líneas: encabezado y cuatro registros.

## Para recordar

Los archivos JSON y CSV tienen representaciones distintas de datos anidados y nulos.
