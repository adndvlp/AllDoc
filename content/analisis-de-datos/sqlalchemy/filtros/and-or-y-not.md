---
titulo: and_(), or_() y not_()
orden: 30
busqueda:
  - and_(), or_() y not_()
  - Filtrar completados y de monto alto
plantilla: curso
---

## Explicación

Combinan condiciones lógicas; varias llamadas where() se combinan con AND.

## Ejemplo [1] · Filtrar completados y de monto alto

```python probar
ver(select(pedidos.c.id).where(and_(pedidos.c.estado=="completed",pedidos.c.monto>=200)).order_by(pedidos.c.id))
```

Usa paréntesis o funciones para definir precedencia.

### Resultado · Ver resultado

```text
('id',)
[(102,), (103,), (105,)]
```

## Para recordar

Usa paréntesis o funciones para definir precedencia.
