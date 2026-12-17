---
titulo: CREATE PROCEDURE, CALL y condition handlers
orden: 30
busqueda:
  - CREATE PROCEDURE
  - CALL
  - handlers
  - exceptions
plantilla: curso
---

## Explicación

Los procedimientos encapsulan lógica SQL invocable con CALL; los condition handlers gestionan excepciones dentro de bloques compatibles.

## Ejemplo [1] · Definir un procedimiento de conteo

1. En un esquema de laboratorio con soporte de procedimientos, crea un procedimiento que ejecute `SELECT COUNT(*) FROM orders`.
2. Invócalo con CALL usando el nombre registrado.
3. Configura un handler solo para errores que tengan una recuperación definida.

### Resultado

El procedimiento devuelve el conteo 8 según su implementación y cliente.

## Para recordar

No ocultes errores que deberían detener un proceso.

## Nota

Consulta sintaxis y privilegios actuales de CREATE PROCEDURE; no está disponible en todos los Runtime.
