---
titulo: TypeDecorator y UserDefinedType
orden: 70
busqueda:
  - TypeDecorator y UserDefinedType
  - Normalizar texto al guardar
plantilla: curso
---

## Explicación

TypeDecorator amplía conversiones bind/result de un tipo existente; UserDefinedType describe un tipo SQL propio.

## Ejemplo [1] · Normalizar texto al guardar

```python probar
class Mayus(sa.TypeDecorator):
    impl=String
    cache_ok=True
    def process_bind_param(self,value,dialect):
        return value.upper() if value is not None else None
m=MetaData()
t=Table("codigos",m,Column("codigo",Mayus(10)))
m.create_all(engine)
with engine.begin() as c:
    c.execute(insert(t).values(codigo="mx"))
valor(select(t.c.codigo))
```

cache_ok debe reflejar si la configuración es segura para la caché SQL.

### Resultado · Ver resultado

MX

## Para recordar

cache_ok debe reflejar si la configuración es segura para la caché SQL.
