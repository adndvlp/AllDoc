---
titulo: Ventana por duración
orden: 30
busqueda:
  - ventana por duración
  - sumar ventas de los últimos dos días
  - pandas ventanas móviles
plantilla: curso
---

## Explicación

rolling con duración utiliza el índice temporal para elegir observaciones.

## Ejemplo [1] · Sumar ventas de los últimos dos días

```python probar
diario.rolling('2D').sum()
```

Dos días no siempre contienen dos registros.

### Resultado · Ver resultado en pandas 2.2.3

```text
2026-02-01    100.0
2026-02-02    300.0
2026-02-03    250.0
2026-02-04    200.0
Freq: D
```

## Para recordar

Dos días no siempre contienen dos registros.
