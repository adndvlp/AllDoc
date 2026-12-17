---
titulo: Storage
orden: 20
busqueda:
  - Storage
  - comprobar tamaño registrado
plantilla: curso
---

## Explicación

El almacenamiento conserva los datos de las tablas estándar en un formato columnar administrado por Snowflake.

## Ejemplo [1] · Comprobar tamaño registrado

```sql
SHOW TABLES LIKE 'ORDERS';
```

### Resultado

Fila de ORDERS con metadatos como rows y bytes; los valores de almacenamiento dependen del servicio.

## Para recordar

No tienes que administrar archivos de tabla ni discos del warehouse.
