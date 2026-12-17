---
titulo: NoResultFound y MultipleResultsFound
orden: 50
busqueda:
  - NoResultFound y MultipleResultsFound
  - Comprobar una búsqueda sin resultado
plantilla: curso
---

## Explicación

one() y scalar_one() fallan si no hay exactamente un resultado.

## Ejemplo [1] · Comprobar una búsqueda sin resultado

```python probar
try:
    with engine.connect() as conn:
        conn.execute(select(clientes.c.nombre).where(clientes.c.id==99)).scalar_one()
except sa.exc.NoResultFound:
    print("no encontrado")
```

Utiliza one_or_none() solo cuando cero filas sea válido.

### Resultado · Ver resultado

no encontrado

## Para recordar

Utiliza one_or_none() solo cuando cero filas sea válido.
