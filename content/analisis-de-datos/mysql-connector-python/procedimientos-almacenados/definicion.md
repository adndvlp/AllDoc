---
titulo: Procedimientos almacenados
orden: 10
busqueda:
  - stored procedure
  - callproc
plantilla: curso
---

## Explicación

Un procedimiento se define en MySQL y se ejecuta con CALL o callproc.

## Ejemplo [1] · Preparar un procedimiento de laboratorio

```sql
CREATE PROCEDURE lab_double(IN x INT, OUT y INT) SET y = x * 2;
```

### Resultado

Se crea lab_double en la base activa.

## Para recordar

Requiere permisos CREATE ROUTINE y EXECUTE según la acción.

## Nota

Ejecuta en Workbench una sola vez después de USE alldoc_connector_lab; los ejemplos siguientes dependen de él. Elimínalo con DROP PROCEDURE lab_double al terminar.
