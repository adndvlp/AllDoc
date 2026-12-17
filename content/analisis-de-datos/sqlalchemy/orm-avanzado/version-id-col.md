---
titulo: version_id_col
orden: 60
busqueda:
  - version_id_col
  - Incrementar una versión al modificar
plantilla: curso
---

## Explicación

Configura una versión de fila para detectar cambios concurrentes al hacer flush de entidades individuales.

## Ejemplo [1] · Incrementar una versión al modificar

```python probar
class B(DeclarativeBase):
    pass
class Informe(B):
    __tablename__="informes"
    id: Mapped[int]=mapped_column(primary_key=True)
    version: Mapped[int]=mapped_column()
    nombre: Mapped[str]
    __mapper_args__={"version_id_col":version}
B.metadata.create_all(engine)
with Session(engine) as s:
    r=Informe(id=1,nombre="A")
    s.add(r); s.flush(); print(r.version)
    r.nombre="B"; s.flush(); print(r.version)
```

No protege automáticamente UPDATE/DELETE masivos.

### Resultado · Ver resultado

```text
1
2
```

## Para recordar

No protege automáticamente UPDATE/DELETE masivos.
