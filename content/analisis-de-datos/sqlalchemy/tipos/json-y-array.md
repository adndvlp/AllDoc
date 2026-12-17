---
titulo: JSON y ARRAY
orden: 60
busqueda:
  - JSON y ARRAY
  - Guardar y leer JSON
plantilla: curso
---

## Explicación

JSON representa datos estructurados; ARRAY tiene soporte principalmente en PostgreSQL dentro de los dialectos incluidos.

## Ejemplo [1] · Guardar y leer JSON

```python probar
m=MetaData()
t=Table("eventos",m,Column("id",Integer,primary_key=True),Column("datos",sa.JSON))
m.create_all(engine)
with engine.begin() as conn:
    conn.execute(insert(t).values(id=1,datos={"canal":"web"}))
valor(select(t.c.datos["canal"].as_string()))
```

No asumas que SQLite o MySQL soportan ARRAY de Core.

### Resultado · Ver resultado

web

## Para recordar

No asumas que SQLite o MySQL soportan ARRAY de Core.
