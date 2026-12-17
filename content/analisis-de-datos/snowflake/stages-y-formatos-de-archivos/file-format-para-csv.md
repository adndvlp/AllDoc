---
titulo: FILE FORMAT para CSV
orden: 40
busqueda:
  - FILE FORMAT para CSV
  - definir el formato del csv compartido
plantilla: curso
---

## Explicación

Un file format define cómo interpretar archivos; CSV necesita delimitador, encabezado y reglas para vacíos.

## Ejemplo [1] · Definir el formato del CSV compartido

```sql
CREATE OR REPLACE FILE FORMAT DEMO_CSV TYPE=CSV SKIP_HEADER=1 FIELD_OPTIONALLY_ENCLOSED_BY='"' EMPTY_FIELD_AS_NULL=TRUE;
```

### Resultado

Formato nombrado listo para ventas.csv.

## Para recordar

SKIP_HEADER omite encabezados; EMPTY_FIELD_AS_NULL convierte campos vacíos a NULL.
