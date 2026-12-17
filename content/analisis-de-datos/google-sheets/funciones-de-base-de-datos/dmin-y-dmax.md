---
titulo: DMIN y DMAX
orden: 40
busqueda:
  - DMIN y DMAX
  - buscar máximo completado
plantilla: curso
---

## Explicación

Devuelven extremos de un campo filtrado.

## Ejemplo [1] · Buscar máximo completado

```excel
=DMAX(Ventas!A1:K9,"importe",{"estado";"completed"})
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

600\.

## Para recordar

No identifican automáticamente la fila asociada.
