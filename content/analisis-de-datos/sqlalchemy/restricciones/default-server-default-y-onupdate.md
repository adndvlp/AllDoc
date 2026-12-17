---
titulo: default, server_default y onupdate
orden: 50
busqueda:
  - default, server_default y onupdate
  - Insertar usando valores por defecto
plantilla: curso
---

## Explicación

default y onupdate se aplican al emitir DML desde SQLAlchemy; server_default forma parte del DDL. server_onupdate describe valores generados por el servidor.

## Ejemplo [1] · Insertar usando valores por defecto

```python probar
m=MetaData()
t=Table("lotes",m,Column("id",Integer,primary_key=True),Column("estado",String,default="nuevo"),Column("origen",String,server_default="web"))
m.create_all(engine)
with engine.begin() as conn:
    conn.execute(insert(t).values(id=1))
ver(select(t))
```

El default no reemplaza un NULL enviado explícitamente.

### Resultado · Ver resultado

```text
('id', 'estado', 'origen')
[(1, 'nuevo', 'web')]
```

## Para recordar

El default no reemplaza un NULL enviado explícitamente.
