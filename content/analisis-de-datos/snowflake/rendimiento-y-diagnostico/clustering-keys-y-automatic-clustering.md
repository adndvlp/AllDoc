---
titulo: Clustering Keys y Automatic Clustering
orden: 40
busqueda:
  - Clustering Keys y Automatic Clustering
  - estimar organización física
plantilla: curso
---

## Explicación

Una clave de clustering ayuda a mantener proximidad física de datos con valores relacionados; el mantenimiento automático puede reorganizarlos.

## Ejemplo [1] · Estimar organización física

```sql
SELECT SYSTEM$CLUSTERING_INFORMATION('ORDERS','(ORDER_DATE)');
```

### Resultado

JSON de información de clustering; la tabla pequeña no justifica activar clustering.

## Para recordar

Úsala solo cuando el beneficio de pruning justifique costo en tablas grandes.
