---
titulo: Stages y formatos de archivos
orden: 10
busqueda:
  - Stages y formatos de archivos
  - Definición
  - preparar un stage de laboratorio
plantilla: curso
---

## Explicación

Un stage es una ubicación de archivos para importar, exportar o procesar datos.

## Ejemplo [1] · Preparar un stage de laboratorio

```sql
CREATE STAGE IF NOT EXISTS DEMO_STAGE;
SHOW STAGES LIKE 'DEMO_STAGE';
```

### Resultado

Stage interno nombrado visible en PRACTICE.

## Para recordar

Interno: almacenamiento de Snowflake; externo: bucket o contenedor cloud autorizado.
