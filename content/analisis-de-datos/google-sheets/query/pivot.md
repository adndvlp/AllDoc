---
titulo: PIVOT
orden: 70
busqueda:
  - PIVOT
  - cruzar estado y canal
plantilla: curso
---

## Explicación

Convierte valores distintos de una columna en columnas agregadas.

## Ejemplo [1] · Cruzar estado y canal

```excel
=QUERY(Ventas!A1:K9,"select I,sum(J) group by I pivot H order by I",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Filas store: 300 cancelado, 600 completado; web: 100 cancelado, 1400 completado.

## Para recordar

Necesita agregación; columnas dependen de categorías presentes.
