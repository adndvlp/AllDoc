---
titulo: Wide-form
orden: 30
busqueda:
  - Wide-form
  - Mostrar series por canal
plantilla: curso
---

## Explicación

En formato ancho, las series pueden ocupar columnas distintas.

## Ejemplo [1] · Mostrar series por canal

```python probar
sns.lineplot(data=diarias)
```

El índice contiene fechas y cada columna un canal.

### Resultado

Dos líneas de ingresos diarios totales.

## Para recordar

Sin `x` e `y`, varias funciones interpretan `data` como formato ancho.
