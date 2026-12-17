---
titulo: SQL scripting, variables y control de flujo
orden: 20
busqueda:
  - BEGIN END
  - DECLARE
  - SET VAR
  - IF
  - WHILE
  - FOR
  - LOOP
plantilla: curso
---

## Explicación

SQL scripting agrupa sentencias en bloques y permite variables, condiciones y bucles. Sirve para lógica secuencial sin salir de SQL.

## Ejemplo [1] · Calcular un indicador mediante variable local

```sql
BEGIN
  DECLARE n INT DEFAULT 0;
  SET n = (SELECT COUNT(*) FROM orders);
  IF n > 0 THEN
    SELECT n AS pedidos;
  END IF;
END;
```

### Resultado

Una fila pedidos=8.

## Para recordar

Un bloque procedural no implica por sí mismo atomicidad de todas las operaciones.

## Nota

Ejecuta el bloque completo en entorno compatible con SQL scripting; los condition handlers y algunas características requieren versiones más recientes.
