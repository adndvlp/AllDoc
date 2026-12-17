---
titulo: with_variant() y tipos por dialecto
orden: 80
busqueda:
  - with_variant() y tipos por dialecto
  - Compilar un tipo distinto en PostgreSQL
plantilla: curso
---

## Explicación

with_variant() selecciona una variante de tipo para un dialecto determinado.

## Ejemplo [1] · Compilar un tipo distinto en PostgreSQL

```python probar
from sqlalchemy.dialects import postgresql
t = String(40).with_variant(sa.Text(),"postgresql")
print(t.compile(dialect=engine.dialect),t.compile(dialect=postgresql.dialect()))
```

Úsalo cuando una definición portable necesita una excepción.

### Resultado · Ver resultado

VARCHAR(40) TEXT

## Para recordar

Úsalo cuando una definición portable necesita una excepción.
