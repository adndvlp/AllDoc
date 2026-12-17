---
titulo: Integridad referencial
orden: 30
busqueda:
  - integridad referencial
  - detectar pedidos sin cliente válido
  - pandas validación de datos
plantilla: curso
---

## Explicación

Comprueba que cada clave foránea pertenece al conjunto de claves de su entidad.

## Ejemplo [1] · Detectar pedidos sin cliente válido

```python probar
pedidos.loc[~pedidos['cliente_id'].isin(clientes['cliente_id']), 'pedido_id'].tolist()
```

Una clave sin referencia puede desaparecer en un inner merge.

### Resultado · Ver resultado en pandas 2.2.3

```text
[]
```

## Para recordar

Una clave sin referencia puede desaparecer en un inner merge.
