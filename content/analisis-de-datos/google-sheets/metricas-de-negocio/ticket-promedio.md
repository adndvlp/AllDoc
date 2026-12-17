---
titulo: Ticket promedio
orden: 40
busqueda:
  - Ticket promedio
  - calcular ticket de completados
plantilla: curso
---

## Explicación

Divide ingresos entre cantidad de pedidos elegibles.

## Ejemplo [1] · Calcular ticket de completados

```excel probar
=SUMIF(Ventas!H2:H9,"completed",Ventas!J2:J9)/COUNTIF(Ventas!H2:H9,"completed")
```

### Resultado

333.3333 MXN aproximadamente.

## Para recordar

No divide entre unidades ni clientes.
