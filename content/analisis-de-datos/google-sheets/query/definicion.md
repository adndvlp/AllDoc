---
titulo: QUERY
orden: 10
busqueda:
  - QUERY
  - seleccionar ids e importes
plantilla: curso
---

## Explicación

QUERY consulta una tabla mediante el lenguaje de Google Visualization.

## Ejemplo [1] · Seleccionar IDs e importes

```excel
=QUERY(Ventas!A1:K9,"select A,J",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Encabezados id, importe; 8 filas con IDs 101–108 y sus importes.

## Para recordar

El rango sustituye FROM; el último argumento indica filas de encabezado.
