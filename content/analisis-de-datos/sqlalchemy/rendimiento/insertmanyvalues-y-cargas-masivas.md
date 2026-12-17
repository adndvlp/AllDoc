---
titulo: insertmanyvalues y cargas masivas
orden: 30
busqueda:
  - insertmanyvalues y cargas masivas
  - Insertar y devolver varios IDs
plantilla: curso
---

## Explicación

SQLAlchemy puede optimizar múltiples INSERT según dialecto, driver y RETURNING. executemany y batching no son idénticos.

## Ejemplo [1] · Insertar y devolver varios IDs

```python probar
with engine.begin() as c:
    r=c.execute(insert(productos).returning(productos.c.id),[dict(nombre="Mesa",precio=400),dict(nombre="Cable",precio=30)])
    print(sorted(r.scalars().all()))
```

Mide el tamaño de lote; respeta restricciones y transacciones.

### Resultado · Ver resultado

[4, 5]

## Para recordar

Mide el tamaño de lote; respeta restricciones y transacciones.

## Nota

Depende del soporte de RETURNING masivo; si necesitas correlación exacta usa sort_by_parameter_order=True cuando sea compatible.
