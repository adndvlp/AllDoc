---
titulo: Acceso a columnas y filas
orden: 50
busqueda:
  - extraer columna
  - seleccionar fila
  - drill down
plantilla: curso
---

## Explicación

`Tabla[columna]` devuelve una lista y `Tabla{posición}` devuelve un registro de fila.

## Ejemplo [1] · Leer el importe de la primera fila

```powerquery
Pedidos{0}[importe]
```

Primero selecciona la fila y después su campo.

### Resultado

100\.

## Para recordar

Distingue devolver una tabla, una lista y un valor.
