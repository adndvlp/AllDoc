---
titulo: Diferencias de fechas y dialectos
orden: 60
busqueda:
  - Diferencias de fechas y dialectos
  - Calcular días desde el alta
plantilla: curso
---

## Explicación

SQLite usa julianday() para diferencias en días; MySQL usa DATEDIFF; PostgreSQL permite restar fechas.

## Ejemplo [1] · Calcular días desde el alta

```python probar
ver(select(pedidos.c.id,(func.julianday(pedidos.c.fecha)-func.julianday(clientes.c.alta)).label("dias")).join(clientes).where(pedidos.c.id==101))
```

No supongas que una función temporal tiene la misma sintaxis en todos los motores.

### Resultado · Ver resultado

```text
('id', 'dias')
[(101, 31.0)]
```

## Para recordar

No supongas que una función temporal tiene la misma sintaxis en todos los motores.
