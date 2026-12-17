---
titulo: create_all() y drop_all()
orden: 30
busqueda:
  - create_all() y drop_all()
  - Crear y eliminar una tabla aislada
plantilla: curso
---

## Explicación

create_all() crea tablas ausentes en orden de dependencias; drop_all() elimina las tablas del metadata.

## Ejemplo [1] · Crear y eliminar una tabla aislada

```python probar
m = MetaData()
Table("temporal_demo", m, Column("id", Integer, primary_key=True))
m.create_all(engine)
print(inspect(engine).has_table("temporal_demo"))
m.drop_all(engine)
print(inspect(engine).has_table("temporal_demo"))
```

create_all() no migra estructuras existentes. No elimines tablas de producción.

### Resultado · Ver resultado

```text
True
False
```

## Para recordar

create_all() no migra estructuras existentes. No elimines tablas de producción.
