---
titulo: bindparam()
orden: 20
busqueda:
  - bindparam()
  - Consultar un umbral variable
plantilla: curso
---

## Explicación

Crea un parámetro reutilizable en una expresión de Core o textual.

## Ejemplo [1] · Consultar un umbral variable

```python probar
stmt = select(pedidos.c.id).where(pedidos.c.monto >= bindparam("minimo")).order_by(pedidos.c.id)
ver(stmt, {"minimo":200})
```

El nombre de bindparam coincide con la clave del diccionario.

### Resultado · Ver resultado

```text
('id',)
[(102,), (103,), (105,)]
```

## Para recordar

El nombre de bindparam coincide con la clave del diccionario.
