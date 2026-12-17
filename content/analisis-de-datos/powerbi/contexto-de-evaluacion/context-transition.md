---
titulo: Context transition
orden: 40
busqueda:
  - context transition
  - calculate
  - contexto de transición
plantilla: curso
---

## Explicación

CALCULATE sin filtros convierte el contexto de fila activo en contexto de filtro; una llamada a una medida dentro de un contexto de fila realiza transición automáticamente.

## Ejemplo [1] · Comparar dos columnas de Clientes

```dax
Sin transición = SUM(Pedidos[Cantidad])
Con transición = CALCULATE(SUM(Pedidos[Cantidad]))
```

### Resultado

Sin transición: 12 en cada cliente. Con transición: Ana 6, Luis 3, Marta 3, Diego BLANK.

## Para recordar

Una agregación directa en columna no se limita por sí sola a la fila.

## Nota

Crea cada columna por separado; es un ejemplo didáctico, no sustituye una medida dinámica.
