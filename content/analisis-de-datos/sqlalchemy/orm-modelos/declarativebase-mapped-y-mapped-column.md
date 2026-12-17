---
titulo: DeclarativeBase, Mapped y mapped_column()
orden: 20
busqueda:
  - DeclarativeBase, Mapped y mapped_column()
  - Declarar una entidad nueva
plantilla: curso
---

## Explicación

DeclarativeBase crea la base de modelos; Mapped tipa atributos mapeados; mapped_column configura columnas.

## Ejemplo [1] · Declarar una entidad nueva

```python probar
class BaseLocal(DeclarativeBase):
    pass
class Region(BaseLocal):
    __tablename__="regiones"
    id: Mapped[int]=mapped_column(primary_key=True)
    nombre: Mapped[str]=mapped_column(String(50))
BaseLocal.metadata.create_all(engine)
print(inspect(engine).has_table("regiones"))
```

Los atributos anotados no se guardan hasta que existe una operación ORM persistente.

### Resultado · Ver resultado

True

## Para recordar

Los atributos anotados no se guardan hasta que existe una operación ORM persistente.
