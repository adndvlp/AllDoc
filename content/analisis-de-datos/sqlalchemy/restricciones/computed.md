---
titulo: Computed()
orden: 70
busqueda:
  - Computed()
  - Calcular un importe en la base
plantilla: curso
---

## Explicación

Declara una columna generada por la base a partir de una expresión.

## Ejemplo [1] · Calcular un importe en la base

```python probar
m=MetaData()
t=Table("lineas_demo",m,Column("cantidad",Integer),Column("precio",Integer),Column("total",Integer,sa.Computed("cantidad * precio")))
m.create_all(engine)
with engine.begin() as conn:
    conn.execute(insert(t).values(cantidad=3,precio=20))
valor(select(t.c.total))
```

No envíes un valor propio para una columna generada.

### Resultado · Ver resultado

60

## Para recordar

No envíes un valor propio para una columna generada.

## Nota

Requiere SQLite 3.31+ para columnas generadas; verifica la sintaxis en otros motores.
