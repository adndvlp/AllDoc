---
titulo: Negar una condición
orden: 40
busqueda:
  - negar una condición
  - excluir pedidos cancelados
  - pandas filtros
plantilla: curso
---

## Explicación

`~` invierte los booleanos de una máscara.

## Ejemplo [1] · Excluir pedidos cancelados

```python probar
pedidos.loc[~(pedidos['estado'] == 'cancelado'), 'pedido_id'].tolist()
```

No completar una condición no implica que un dato faltante sea un valor conocido.

### Resultado · Ver resultado en pandas 2.2.3

```text
[101, 102, 104, 106, 107]
```

## Para recordar

No completar una condición no implica que un dato faltante sea un valor conocido.
