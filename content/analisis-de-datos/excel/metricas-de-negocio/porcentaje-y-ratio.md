---
titulo: Porcentaje y ratio
orden: 30
busqueda:
  - percentage
  - ratio
  - tasa cancelación
plantilla: curso
---

## Explicación

Una proporción divide una parte entre un total; el formato porcentaje multiplica visualmente por 100.

## Ejemplo [1] · Tasa de cancelación

```excel probar
=COUNTIF(tSales[status],"cancelled")/COUNT(tSales[order_id])
```

No multipliques por 100 si vas a aplicar formato Porcentaje.

### Resultado

12.5% con formato Porcentaje.

## Para recordar

No multipliques por 100 si vas a aplicar formato Porcentaje.
