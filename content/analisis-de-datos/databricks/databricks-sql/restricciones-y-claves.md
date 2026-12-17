---
titulo: Restricciones y claves
orden: 300
busqueda:
  - PRIMARY KEY
  - FOREIGN KEY
  - CHECK
  - NOT NULL
  - constraint
plantilla: curso
---

## Explicación

Delta aplica restricciones compatibles como NOT NULL y CHECK. Las claves primarias y foráneas informativas de Unity Catalog describen relaciones pero no garantizan su cumplimiento.

## Ejemplo [1] · Rechazar importes negativos

```sql
CREATE OR REPLACE TABLE lab_check (id INT NOT NULL,amount DECIMAL(10,2)) USING DELTA;
ALTER TABLE lab_check ADD CONSTRAINT monto_positivo CHECK (amount>=0);
INSERT INTO lab_check VALUES (1,-5);
```

### Resultado

La inserción se rechaza por violar CHECK.

## Para recordar

Valida unicidad y relaciones con consultas de calidad.

## Nota

El error es intencional; ejecuta las sentencias por separado en una tabla de laboratorio.
