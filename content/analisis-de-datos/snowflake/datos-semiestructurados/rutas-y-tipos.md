---
titulo: Rutas y tipos
orden: 30
busqueda:
  - Rutas y tipos
  - extraer primer producto
plantilla: curso
---

## Explicación

Los operadores : y [] navegan propiedades y arreglos; los nombres JSON distinguen mayúsculas.

## Ejemplo [1] · Extraer primer producto

```sql
SELECT PAYLOAD:items[0]:sku::VARCHAR AS SKU,PAYLOAD:items[0]:qty::NUMBER AS QTY FROM EVENTS WHERE EVENT_ID=1;
```

### Resultado

A,2.

## Para recordar

Los índices de ARRAY comienzan en cero.
