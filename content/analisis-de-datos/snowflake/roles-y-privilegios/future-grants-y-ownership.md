---
titulo: Future Grants y OWNERSHIP
orden: 40
busqueda:
  - Future Grants y OWNERSHIP
  - configurar lectura de tablas futuras
plantilla: curso
---

## Explicación

Future Grants aplican permisos a objetos que se creen posteriormente; OWNERSHIP controla el objeto y su transferencia.

## Ejemplo [1] · Configurar lectura de tablas futuras

```sql
GRANT SELECT ON FUTURE TABLES IN SCHEMA ALLDOC_LAB.PRACTICE TO ROLE ALLDOC_READER;
SHOW FUTURE GRANTS IN SCHEMA ALLDOC_LAB.PRACTICE;
```

### Resultado

Concesión futura visible; no altera permisos de tablas actuales.

## Para recordar

GRANT sobre tablas existentes no cubre automáticamente las futuras.

## Nota

Requiere rol y autorización de la ficha anterior; evitar en esquemas con datos sensibles.
