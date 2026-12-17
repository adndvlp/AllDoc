---
titulo: Exportar CSV
orden: 40
busqueda:
  - csv
  - writer
  - exportar
plantilla: curso
---

## Explicación

csv.writer escribe encabezados y filas en un archivo de texto.

## Ejemplo [1] · Exportar clientes

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import csv
    from pathlib import Path
    from tempfile import TemporaryDirectory
    cur.execute("SELECT customer_id,name FROM customers ORDER BY customer_id")
    with TemporaryDirectory() as tmp:
        path = Path(tmp)/"customers.csv"
        with path.open("w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(cur.column_names)
            w.writerows(cur)
        print(path.read_text(encoding="utf-8"))
```

### Resultado

Encabezado customer_id,name y cuatro filas: 1,Ana; 2,Luis; 3,Marta; 4,Diego. El archivo temporal se elimina al salir.

## Para recordar

Especifica encoding y newline; el CSV no conserva tipos ni distingue por sí solo NULL de texto vacío.
