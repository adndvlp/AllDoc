---
titulo: Deletion vectors, column mapping y propiedades
orden: 100
busqueda:
  - deletion vectors
  - column mapping
  - table properties
  - protocol
plantilla: curso
---

## Explicación

Deletion vectors representan eliminaciones o actualizaciones sin reescribir inmediatamente todos los archivos afectados. Column mapping desacopla nombres lógicos y físicos; table properties configuran características.

## Ejemplo [1] · Inspeccionar configuración de una tabla

```sql
SHOW TBLPROPERTIES orders;
```

### Resultado

Lista de propiedades presentes; no se presupone que deletion vectors o column mapping estén habilitados.

## Para recordar

Activar características puede elevar requisitos de compatibilidad de clientes.
