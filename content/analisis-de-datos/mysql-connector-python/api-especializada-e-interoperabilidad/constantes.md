---
titulo: Constantes
orden: 20
busqueda:
  - FieldType
  - ClientFlag
  - SQLMode
  - CharacterSet
plantilla: curso
---

## Explicación

FieldType, ClientFlag, SQLMode y CharacterSet permiten identificar tipos y opciones sin números mágicos.

## Ejemplo [1] · Traducir el código de tipo de una columna

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    from mysql.connector.constants import FieldType
    cur.execute("SELECT customer_id FROM customers LIMIT 1")
    print(FieldType.get_info(cur.description[0][1]))
```

### Resultado

LONG para la columna INT.

## Para recordar

Los tipos SQL y códigos del protocolo no son lo mismo que las clases Python.
