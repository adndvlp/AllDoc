---
titulo: any() y has()
orden: 60
busqueda:
  - any() y has()
  - Buscar clientes con compras altas
plantilla: curso
---

## Explicación

any() comprueba coincidencias en relaciones de colección; has() en relaciones escalares. Generan EXISTS.

## Ejemplo [1] · Buscar clientes con compras altas

```python probar
with Session(engine) as s:
    stmt=select(Cliente.nombre).where(Cliente.pedidos.any(Pedido.monto>=300)).order_by(Cliente.id)
    print(s.scalars(stmt).all())
```

Son métodos ORM de relaciones, distintos de any_() y all_() SQL.

### Resultado · Ver resultado

['Marta']

## Para recordar

Son métodos ORM de relaciones, distintos de any_() y all_() SQL.

## Nota

Requiere la preparación ORM de Datos compartidos.
