---
titulo: is_() e is_not()
orden: 20
busqueda:
  - is_() e is_not()
  - Seleccionar pedidos con cupón
plantilla: curso
---

## Explicación

is_(None) genera IS NULL; is_not(None) genera IS NOT NULL. == None y != None también se traducen, pero la forma explícita es clara.

## Ejemplo [1] · Seleccionar pedidos con cupón

```python probar
ver(select(pedidos.c.id).where(pedidos.c.cupon.is_not(None)).order_by(pedidos.c.id))
```

No uses Python is None para construir filtros SQL.

### Resultado · Ver resultado

```text
('id',)
[(102,), (105,)]
```

## Para recordar

No uses Python is None para construir filtros SQL.
