---
titulo: Identity, Sequence y autoincrement
orden: 60
busqueda:
  - Identity, Sequence y autoincrement
  - Generar una clave automáticamente
plantilla: curso
---

## Explicación

Configuran generación de claves según el dialecto. Una PK entera en SQLite suele generar el ID si se omite.

## Ejemplo [1] · Generar una clave automáticamente

```python probar
with engine.begin() as conn:
    r=conn.execute(insert(clientes).values(nombre="Sol",alta=date(2026,1,9)))
    print(tuple(r.inserted_primary_key))
```

Identity y Sequence no se comportan igual en todos los motores.

### Resultado · Ver resultado

(6,)

## Para recordar

Identity y Sequence no se comportan igual en todos los motores.
