---
titulo: One-to-many y many-to-one
orden: 20
busqueda:
  - One-to-many y many-to-one
  - Ir de pedido a cliente
plantilla: curso
---

## Explicación

Una colección Mapped[list[Pedido]] representa el lado uno a muchos; una referencia Mapped[Cliente] representa el lado muchos a uno.

## Ejemplo [1] · Ir de pedido a cliente

```python probar
with Session(engine) as s:
    p=s.get(Pedido,103)
    print(p.cliente.nombre)
```

La FK suele vivir en el lado muchos.

### Resultado · Ver resultado

Luis

## Para recordar

La FK suele vivir en el lado muchos.

## Nota

Requiere la preparación ORM de Datos compartidos.
