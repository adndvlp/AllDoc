---
titulo: LABEL y FORMAT
orden: 80
busqueda:
  - LABEL y FORMAT
  - nombrar total
plantilla: curso
---

## Explicación

LABEL cambia encabezados y FORMAT cambia representación visual en la salida.

## Ejemplo [1] · Nombrar total

```excel
=QUERY(Ventas!A1:K9,"select sum(J) label sum(J) 'Total' format sum(J) '#,##0.00'",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Encabezado Total; valor 2400 mostrado como 2,400.00.

## Para recordar

Escribe estas cláusulas después de las cláusulas de selección y agrupación.
