---
titulo: Esquemas distintos
orden: 20
busqueda:
  - append columnas diferentes
  - esquema
plantilla: curso
---

## Explicación

Si una columna falta en una tabla anexada, el resultado la incluye con null en esas filas.

## Ejemplo [1] · Anexar datos con un campo opcional

```powerquery
Table.Combine({#table({"id","importe"},{{1,100}}),#table({"id","canal"},{{2,"Web"}})})
```

La unión contiene los nombres de ambas tablas.

### Resultado

id, importe, canal: (1,100,null),(2,null,Web).

## Para recordar

Los nombres deben coincidir exactamente para alinear campos.
