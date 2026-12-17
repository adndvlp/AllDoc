---
titulo: Tags, clasificación y lineage
orden: 40
busqueda:
  - Tags, clasificación y lineage
  - etiquetar una columna de correo
plantilla: curso
---

## Explicación

Los tags etiquetan objetos; la clasificación identifica datos sensibles y lineage rastrea dependencias y flujos.

## Ejemplo [1] · Etiquetar una columna de correo

```sql
CREATE TAG IF NOT EXISTS DEMO_SENSITIVITY;
CREATE OR REPLACE TABLE DEMO_TAGGED CLONE LEADS;
ALTER TABLE DEMO_TAGGED MODIFY COLUMN EMAIL SET TAG DEMO_SENSITIVITY='PII';
SELECT SYSTEM$GET_TAG('DEMO_SENSITIVITY','DEMO_TAGGED.EMAIL','COLUMN');
```

### Resultado

PII, si el rol puede consultar el tag.

## Para recordar

Un tag por sí solo no enmascara; necesita una política/configuración asociada.

## Nota

La clasificación automática y lineage dependen de edición y permisos.
