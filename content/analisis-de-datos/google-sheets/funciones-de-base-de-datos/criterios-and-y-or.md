---
titulo: Criterios AND y OR
orden: 60
busqueda:
  - Criterios AND y OR
  - sumar pedidos completados web
plantilla: curso
---

## Explicación

En el rango de criterios, una fila combina columnas con AND; varias filas representan OR.

## Ejemplo [1] · Sumar pedidos completados web

```excel
=DSUM(Ventas!A1:K9,"importe",{"estado","canal";"completed","web"})
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

1400\.

## Para recordar

Repite encabezados si necesitas dos condiciones para el mismo campo.
