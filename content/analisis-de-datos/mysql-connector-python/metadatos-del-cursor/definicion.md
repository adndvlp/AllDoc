---
titulo: Metadatos del cursor
orden: 10
busqueda:
  - metadata
  - cursor attributes
plantilla: curso
---

## Explicación

El cursor expone información sobre la instrucción y el resultado sin consultar cada fila.

## Ejemplo [1] · Inspeccionar columnas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT customer_id, name FROM customers")
    print(cur.column_names)
```

### Resultado

('customer_id', 'name').

## Para recordar

Consulta los atributos después de execute.
