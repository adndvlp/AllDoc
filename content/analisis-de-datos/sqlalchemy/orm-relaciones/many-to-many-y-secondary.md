---
titulo: Many-to-many y secondary
orden: 40
busqueda:
  - Many-to-many y secondary
  - Identificar la tabla puente en el dataset
plantilla: curso
---

## Explicación

Una tabla de asociación contiene las claves de ambos lados. relationship(secondary=...) permite navegar sin mapearla como entidad.

## Ejemplo [1] · Identificar la tabla puente en el dataset

```python probar
print([fk.target_fullname for fk in detalles.c.pedido_id.foreign_keys])
print([fk.target_fullname for fk in detalles.c.producto_id.foreign_keys])
```

Si la asociación tiene datos propios, considera un modelo de asociación.

### Resultado · Ver resultado

```text
['pedidos.id']
['productos.id']
```

## Para recordar

Si la asociación tiene datos propios, considera un modelo de asociación.

## Nota

detalles es una asociación con cantidad y precio. Un modelo de asociación es más apropiado que secondary para modificar esos atributos.
