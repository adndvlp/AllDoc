---
titulo: Pandas, NumPy y archivos
orden: 10
busqueda:
  - DataFrame
  - CSV
  - Excel
  - JSON
plantilla: curso
---

## Explicación

Los resultados de un cursor se pueden convertir a estructuras analíticas o exportar a archivos.

## Ejemplo [1] · Crear un DataFrame a partir del cursor

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import pandas as pd
    cur.execute("SELECT customer_id,name FROM customers ORDER BY customer_id")
    df = pd.DataFrame(cur.fetchall(), columns=cur.column_names)
    print(df.shape)
```

### Resultado

(4, 2).

## Para recordar

El conector trae filas; las bibliotecas analíticas hacen la transformación.

## Nota

Instala pandas con python -m pip install pandas.
