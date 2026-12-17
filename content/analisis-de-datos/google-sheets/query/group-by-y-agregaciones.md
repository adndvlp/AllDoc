---
titulo: GROUP BY y agregaciones
orden: 50
busqueda:
  - GROUP BY y agregaciones
  - sumar por estado
plantilla: curso
---

## Explicación

Agrupa filas y calcula sum, avg, count, min o max.

## Ejemplo [1] · Sumar por estado

```excel
=QUERY(Ventas!A1:K9,"select H,sum(J) group by H order by H",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

cancelled,400; completed,2000, además de encabezados.

## Para recordar

Las columnas no agregadas deben agruparse.
