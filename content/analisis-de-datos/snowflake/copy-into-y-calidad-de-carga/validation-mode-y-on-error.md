---
titulo: VALIDATION_MODE y ON_ERROR
orden: 30
busqueda:
  - VALIDATION_MODE y ON_ERROR
  - validar el archivo compartido
plantilla: curso
---

## Explicación

VALIDATION_MODE comprueba archivos sin cargar; ON_ERROR decide qué hacer ante errores durante la carga.

## Ejemplo [1] · Validar el archivo compartido

```sql
CREATE OR REPLACE TABLE DEMO_VALIDATE LIKE ORDERS;
COPY INTO DEMO_VALIDATE FROM @DEMO_STAGE/ventas.csv FILE_FORMAT=(FORMAT_NAME=DEMO_CSV) VALIDATION_MODE=RETURN_ALL_ERRORS;
SELECT COUNT(*) FROM DEMO_VALIDATE;
```

### Resultado

No se esperan errores y conteo 0: no se insertaron filas.

## Para recordar

CONTINUE puede dejar una carga parcial; revisa filas rechazadas y reconcilia conteos.

## Nota

La validación no admite todas las modalidades de COPY con transformación.
