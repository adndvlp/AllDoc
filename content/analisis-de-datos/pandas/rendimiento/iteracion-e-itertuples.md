---
titulo: Iteración e itertuples
orden: 30
busqueda:
  - iteración e itertuples
  - construir mensajes para dos pedidos
  - pandas rendimiento
plantilla: curso
---

## Explicación

itertuples permite recorrer filas cuando una operación no puede vectorizarse fácilmente.

## Ejemplo [1] · Construir mensajes para dos pedidos

```python probar
[f'{r.pedido_id}: {r.monto}' for r in pedidos.head(2).itertuples(index=False)]
```

Evita modificar filas mientras iteras; itertuples suele ser preferible a iterrows.

### Resultado · Ver resultado en pandas 2.2.3

```text
['101: 100', '102: 200']
```

## Para recordar

Evita modificar filas mientras iteras; itertuples suele ser preferible a iterrows.
