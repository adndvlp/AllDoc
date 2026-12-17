---
titulo: SCD tipo 2
orden: 50
busqueda:
  - SCD tipo 2
  - registrar cambio de país
plantilla: curso
---

## Explicación

SCD2 conserva versiones de atributos mediante fechas de vigencia y una clave de versión o equivalente.

## Ejemplo [1] · Registrar cambio de país

```sql
CREATE OR REPLACE TABLE DEMO_DIM2(ID NUMBER,COUNTRY VARCHAR,VALID_FROM DATE,VALID_TO DATE);
INSERT INTO DEMO_DIM2 VALUES(1,'Mexico','2026-01-01',NULL);
BEGIN;
UPDATE DEMO_DIM2 SET VALID_TO='2026-03-01' WHERE ID=1 AND VALID_TO IS NULL;
INSERT INTO DEMO_DIM2 VALUES(1,'Canada','2026-03-01',NULL);
COMMIT;
SELECT COUNTRY,VALID_FROM,VALID_TO FROM DEMO_DIM2 ORDER BY VALID_FROM;
```

### Resultado

Mexico desde enero hasta inicio de marzo; Canada desde marzo, sin fecha de cierre.

## Para recordar

Cierra la versión anterior y abre la nueva en una operación coherente; evita intervalos solapados.
