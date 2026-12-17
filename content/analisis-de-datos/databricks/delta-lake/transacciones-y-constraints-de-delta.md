---
titulo: Transacciones y constraints de Delta
orden: 110
busqueda:
  - atomicity
  - transaction log
  - commit
  - rollback
  - constraints
plantilla: curso
---

## Explicación

Las operaciones DML sobre Delta generan commits; una restricción CHECK o NOT NULL inválida impide confirmar una escritura. Las capacidades de transacción de varias tablas dependen del entorno y requisitos.

## Ejemplo [1] · Comprobar atomicidad de un cambio inválido

1. Crea lab_check con la restricción de la ficha SQL.
2. Intenta insertar una fila con amount=-5.
3. Ejecuta `SELECT COUNT(*) FROM lab_check`.

### Resultado

El conteo permanece en 0 si la tabla estaba vacía; no se confirma la fila inválida.

## Para recordar

No confundas RESTORE con deshacer una transacción aún no confirmada.
