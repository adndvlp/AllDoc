---
titulo: Cargas incrementales y watermark
orden: 30
busqueda:
  - Cargas incrementales y watermark
  - Extraer pedidos posteriores a una marca compuesta
plantilla: curso
---

## Explicación

Una marca de avance identifica datos nuevos o modificados. Una fecha con empates necesita un segundo criterio estable.

## Ejemplo [1] · Extraer pedidos posteriores a una marca compuesta

```python probar
f=date(2026,2,3); i=102
s=select(pedidos.c.id).where(or_(pedidos.c.fecha>f,and_(pedidos.c.fecha==f,pedidos.c.id>i))).order_by(pedidos.c.fecha,pedidos.c.id)
ver(s)
```

No avances la marca hasta confirmar la carga. Usa upsert si deben procesarse filas repetidas.

### Resultado · Ver resultado

```text
('id',)
[(103,), (104,), (105,), (106,), (107,)]
```

## Para recordar

No avances la marca hasta confirmar la carga. Usa upsert si deben procesarse filas repetidas.
