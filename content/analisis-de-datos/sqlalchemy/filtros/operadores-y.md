---
titulo: Operadores &, | y ~
orden: 40
busqueda:
  - Operadores &, | y ~
  - Excluir pedidos pequeños y cancelados
plantilla: curso
---

## Explicación

& representa AND, | representa OR y ~ negación. No uses and, or ni not de Python sobre expresiones SQL.

## Ejemplo [1] · Excluir pedidos pequeños y cancelados

```python probar
ver(select(pedidos.c.id).where((pedidos.c.monto>=100) & ~(pedidos.c.estado=="cancelled")).order_by(pedidos.c.id))
```

Encierra cada comparación entre paréntesis.

### Resultado · Ver resultado

```text
('id',)
[(101,), (102,), (103,), (105,), (106,)]
```

## Para recordar

Encierra cada comparación entre paréntesis.
