---
titulo: Comparaciones y rangos
orden: 20
busqueda:
  - mayor menor
  - rango
  - fecha entre
plantilla: curso
---

## Explicación

Los operadores numéricos y temporales permiten limitar filas a intervalos.

## Ejemplo [1] · Filtrar importes de 100 a 200 inclusive

```powerquery
Table.SelectRows(Pedidos, each [importe] >= 100 and [importe] <= 200)
```

Ambos extremos están incluidos.

### Resultado

Ids 101,102,104,105.

## Para recordar

Define si los extremos son inclusivos o exclusivos.
