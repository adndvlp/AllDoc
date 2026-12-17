---
titulo: between
orden: 60
busqueda:
  - between
  - filtrar montos entre 100 y 200
  - pandas filtros
plantilla: curso
---

## Explicación

Comprueba si un valor está entre dos límites, incluidos por defecto.

## Ejemplo [1] · Filtrar montos entre 100 y 200

```python probar
pedidos.loc[pedidos['monto'].between(100,200), 'monto'].tolist()
```

inclusive='both' incluye ambos extremos.

### Resultado · Ver resultado en pandas 2.2.3

```text
[100, 200, 150, 200, 150]
```

## Para recordar

inclusive='both' incluye ambos extremos.
