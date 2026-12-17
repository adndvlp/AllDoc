---
titulo: LATERAL y FLATTEN
orden: 50
busqueda:
  - LATERAL y FLATTEN
  - expandir productos de eventos
plantilla: curso
---

## Explicación

FLATTEN convierte un arreglo u objeto en filas; LATERAL permite usar columnas de la fila izquierda como entrada.

## Ejemplo [1] · Expandir productos de eventos

```sql
SELECT e.EVENT_ID,f.VALUE:sku::VARCHAR AS SKU,f.VALUE:qty::NUMBER AS QTY FROM EVENTS e,LATERAL FLATTEN(INPUT=>e.PAYLOAD:items) f ORDER BY e.EVENT_ID,f.INDEX;
```

### Resultado

1:A,2 y 1:B,1; el evento 2 no produce filas.

## Para recordar

OUTER=>TRUE conserva una fila para expansiones vacías.
