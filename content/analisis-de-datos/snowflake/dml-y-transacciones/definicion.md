---
titulo: DML y transacciones
orden: 10
busqueda:
  - DML y transacciones
  - Definición
  - crear una copia aislada para cambios
plantilla: curso
---

## Explicación

DML modifica filas; INSERT agrega, UPDATE cambia, DELETE elimina y MERGE combina operaciones según coincidencia.

## Ejemplo [1] · Crear una copia aislada para cambios

```sql
CREATE OR REPLACE TABLE DEMO_DML CLONE ORDERS;
SELECT COUNT(*) FROM DEMO_DML;
```

### Resultado

8 filas en una copia independiente a nivel lógico.

## Para recordar

Prueba el filtro con SELECT antes de escribir.
