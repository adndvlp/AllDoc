---
titulo: RANKX y empates
orden: 20
busqueda:
  - rankx
  - dense
  - skip
plantilla: curso
---

## Explicación

RANKX evalúa una expresión para cada fila de una tabla y asigna posición. DENSE no deja huecos; SKIP deja huecos al empatar.

## Ejemplo [1] · Comparar empates de importes

```dax
Rank precio = RANKX(ALL(Pedidos), Pedidos[Precio], Pedidos[Precio], DESC, DENSE)
```

### Resultado

Pedidos 7 y 8: rango 1 (150); precio 100: rango 2. Con SKIP sería rango 3.

## Para recordar

El conjunto evaluado define quién compite.

## Nota

Nueva columna de Pedidos; ejemplo de orden por precio unitario, no importe.
