---
titulo: COPY INTO y calidad de carga
orden: 10
busqueda:
  - COPY INTO y calidad de carga
  - Definición
  - importar ventas.csv en una tabla aislada
plantilla: curso
---

## Explicación

COPY INTO tabla importa archivos desde un stage; COPY INTO ubicación exporta resultados a archivos.

## Ejemplo [1] · Importar ventas.csv en una tabla aislada

```sql
CREATE OR REPLACE TABLE DEMO_LOAD LIKE ORDERS;
COPY INTO DEMO_LOAD FROM @DEMO_STAGE/ventas.csv FILE_FORMAT=(FORMAT_NAME=DEMO_CSV);
SELECT COUNT(*) FROM DEMO_LOAD;
```

### Resultado

2 filas cargadas.

## Para recordar

Cargar no es lo mismo que consultar directamente un stage.

## Nota

Requiere el archivo y formato de las fichas Stages; no altera ORDERS.
