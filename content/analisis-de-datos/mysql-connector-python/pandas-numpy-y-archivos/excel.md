---
titulo: Excel
orden: 50
busqueda:
  - to_excel
  - openpyxl
  - xlsx
plantilla: curso
---

## Explicación

pandas u openpyxl pueden guardar resultados en un libro XLSX.

## Ejemplo [1] · Crear un libro de clientes

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import pandas as pd
    from pathlib import Path
    from tempfile import TemporaryDirectory
    cur.execute("SELECT customer_id,name FROM customers ORDER BY customer_id")
    df = pd.DataFrame(cur.fetchall(), columns=cur.column_names)
    with TemporaryDirectory() as tmp:
        path = Path(tmp)/"customers.xlsx"
        df.to_excel(path,index=False)
        print(pd.read_excel(path).shape)
```

### Resultado

(4, 2).

## Para recordar

Controla encabezados, tipos y precisión; no uses Excel como base transaccional.

## Nota

Instala pandas y openpyxl; el archivo temporal desaparece al terminar.
