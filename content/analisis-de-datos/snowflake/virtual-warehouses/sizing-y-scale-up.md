---
titulo: Sizing y scale up
orden: 20
busqueda:
  - Sizing y scale up
  - cambiar tamaño en laboratorio
plantilla: curso
---

## Explicación

Aumentar el tamaño asigna más recursos a cada clúster para cargas que lo necesitan.

## Ejemplo [1] · Cambiar tamaño en laboratorio

```sql
ALTER WAREHOUSE ALLDOC_WH SET WAREHOUSE_SIZE='SMALL';
ALTER WAREHOUSE ALLDOC_WH SET WAREHOUSE_SIZE='XSMALL';
```

### Resultado

El tamaño cambia a SMALL y vuelve a XSMALL.

## Para recordar

Un tamaño mayor no garantiza aceleración proporcional.

## Nota

Requiere MODIFY y puede aumentar créditos mientras está activo.
