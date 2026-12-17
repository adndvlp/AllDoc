---
titulo: ETL y calidad de datos
orden: 10
busqueda:
  - ETL
  - extract transform load
plantilla: curso
---

## Explicación

ETL extrae, transforma y carga datos. El conector interviene en la lectura y escritura de MySQL.

## Ejemplo [1] · Extraer nombres y normalizarlos

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers ORDER BY customer_id")
    nombres = [r[0].strip().upper() for r in cur.fetchall()]
    print(nombres)
```

### Resultado

['ANA', 'LUIS', 'MARTA', 'DIEGO'].

## Para recordar

Valida antes de cargar y confirma solo cuando la unidad de trabajo esté completa.
