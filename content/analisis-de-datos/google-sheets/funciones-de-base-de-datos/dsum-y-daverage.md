---
titulo: DSUM y DAVERAGE
orden: 20
busqueda:
  - DSUM y DAVERAGE
  - promediar completados
plantilla: curso
---

## Explicación

Suman o promedian un campo de los registros filtrados.

## Ejemplo [1] · Promediar completados

```excel
=DAVERAGE(Ventas!A1:K9,"importe",{"estado";"completed"})
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

333.3333 aproximadamente.

## Para recordar

Campo puede indicarse por encabezado o índice.
