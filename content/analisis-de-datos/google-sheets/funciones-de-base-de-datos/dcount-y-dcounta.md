---
titulo: DCOUNT y DCOUNTA
orden: 30
busqueda:
  - DCOUNT y DCOUNTA
  - contar ids completados
plantilla: curso
---

## Explicación

Cuentan valores numéricos o no vacíos en un campo de registros filtrados.

## Ejemplo [1] · Contar IDs completados

```excel
=DCOUNT(Ventas!A1:K9,"id",{"estado";"completed"})
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

6\.

## Para recordar

El campo contado debe corresponder al dato esperado.
