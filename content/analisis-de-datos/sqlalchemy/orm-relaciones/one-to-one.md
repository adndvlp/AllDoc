---
titulo: One-to-one
orden: 30
busqueda:
  - One-to-one
  - Comprobar la cardinalidad mapeada
plantilla: curso
---

## Explicación

Una relación escalar en ambos lados expresa uno a uno en ORM; una restricción UNIQUE en la FK garantiza la unicidad en la base.

## Ejemplo [1] · Comprobar la cardinalidad mapeada

```python probar
print(inspect(Pedido).relationships.cliente.uselist)
print(inspect(Cliente).relationships.pedidos.uselist)
```

uselist=False por sí solo no impone unicidad en SQL.

### Resultado · Ver resultado

```text
False
True
```

## Para recordar

uselist=False por sí solo no impone unicidad en SQL.

## Nota

Requiere la preparación ORM de Datos compartidos. Para uno a uno, declara la FK unique=True y ambos atributos como escalares; la colección del ejemplo compartido es uno a muchos.
