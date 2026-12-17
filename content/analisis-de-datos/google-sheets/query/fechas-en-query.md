---
titulo: Fechas en QUERY
orden: 40
busqueda:
  - Fechas en QUERY
  - listar pedidos de septiembre
plantilla: curso
---

## Explicación

Los literales de fecha se escriben date 'yyyy-mm-dd'.

## Ejemplo [1] · Listar pedidos de septiembre

```excel
=QUERY(Ventas!A1:K9,"select A where B >= date '2026-09-01' order by A",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Encabezado id y filas 105,106,107,108.

## Para recordar

La columna fuente debe contener fechas reales.
