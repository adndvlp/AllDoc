---
titulo: Apache Iceberg e interoperabilidad
orden: 10
busqueda:
  - Iceberg
  - Delta
  - Hudi
  - open table format
plantilla: curso
---

## Explicación

Iceberg, Delta e Hudi son formatos de tabla abiertos con mecanismos distintos para gestionar metadatos y cambios. El soporte de lectura/escritura depende del motor.

## Ejemplo [1] · Identificar el formato de una tabla

```sql
DESCRIBE DETAIL orders;
```

### Resultado

format=delta; una tabla Iceberg debe verificarse con los comandos admitidos para ese formato.

## Para recordar

No son tres extensiones de archivo intercambiables.
