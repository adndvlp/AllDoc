---
titulo: isin
orden: 50
busqueda:
  - isin
  - seleccionar pedidos de dos clientes
  - pandas filtros
plantilla: curso
---

## Explicación

Comprueba si cada valor pertenece a una colección.

## Ejemplo [1] · Seleccionar pedidos de dos clientes

```python probar
pedidos.loc[pedidos['cliente_id'].isin([1,3]), 'pedido_id'].tolist()
```

Equivale a IN de SQL para valores no nulos.

### Resultado · Ver resultado en pandas 2.2.3

```text
[101, 103, 104, 106, 107]
```

## Para recordar

Equivale a IN de SQL para valores no nulos.
