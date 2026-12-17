---
titulo: Herencia y polimorfismo
orden: 50
busqueda:
  - Herencia y polimorfismo
  - Mapear subtipos en una tabla
plantilla: curso
---

## Explicación

El ORM admite single-table, joined-table y concrete-table inheritance. polymorphic_on selecciona el subtipo al leer.

## Ejemplo [1] · Mapear subtipos en una tabla

```python probar
class B(DeclarativeBase):
    pass
class Persona(B):
    __tablename__="personas"
    id: Mapped[int]=mapped_column(primary_key=True)
    tipo: Mapped[str]=mapped_column()
    __mapper_args__={"polymorphic_on":tipo,"polymorphic_identity":"persona"}
class Analista(Persona):
    __mapper_args__={"polymorphic_identity":"analista"}
B.metadata.create_all(engine)
with Session(engine) as s:
    s.add(Analista(id=1))
    s.commit()
    print(type(s.get(Persona,1)).__name__)
```

Elige estrategia según esquema, integridad y consultas.

### Resultado · Ver resultado

Analista

## Para recordar

Elige estrategia según esquema, integridad y consultas.
