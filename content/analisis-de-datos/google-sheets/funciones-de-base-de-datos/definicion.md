---
titulo: Funciones de base de datos
orden: 10
busqueda:
  - Funciones de base de datos
  - sumar pedidos válidos
plantilla: curso
---

## Explicación

Las funciones D* resumen registros de una tabla con encabezados según un rango de criterios.

## Ejemplo [1] · Sumar pedidos válidos

```excel
=DSUM(Ventas!A1:K9,"importe",{"estado";"completed"})
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

2000\.

## Para recordar

El rango de criterios incluye encabezados iguales a los de la tabla.
