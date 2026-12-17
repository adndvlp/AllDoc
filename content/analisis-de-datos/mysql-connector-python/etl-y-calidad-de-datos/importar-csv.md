---
titulo: Importar CSV
orden: 20
busqueda:
  - csv.DictReader
  - import
  - batch
plantilla: curso
---

## Explicación

Convierte los campos de texto a sus tipos de destino antes de una inserción parametrizada.

## Ejemplo [1] · Cargar un CSV mínimo en una tabla de trabajo

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    import csv
    from io import StringIO
    reader = csv.DictReader(StringIO("id,amount\n1,10.50\n2,20.00\n"))
    rows = [(int(r["id"]), Decimal(r["amount"])) for r in reader]
    cur.execute("CREATE TEMPORARY TABLE lab_csv (id INT PRIMARY KEY, amount DECIMAL(10,2))")
    cur.executemany("INSERT INTO lab_csv VALUES (%s,%s)", rows)
    cnx.commit()
    cur.execute("SELECT SUM(amount) FROM lab_csv")
    print(cur.fetchone()[0])
```

### Resultado

30.50.

## Para recordar

Valida campos obligatorios y claves; no concatenes los valores al SQL.
