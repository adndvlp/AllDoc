---
titulo: Permanent, Temporary y Transient
orden: 30
busqueda:
  - Permanent, Temporary y Transient
  - crear dos tipos de tabla de trabajo
plantilla: curso
---

## Explicación

Las permanentes persisten y tienen protección de recuperación; las temporales viven en la sesión y las transient persisten sin Fail-safe.

## Ejemplo [1] · Crear dos tipos de tabla de trabajo

```sql
CREATE OR REPLACE TEMP TABLE DEMO_TEMP AS SELECT ORDER_ID FROM ORDERS;
CREATE OR REPLACE TRANSIENT TABLE DEMO_TRANSIENT AS SELECT ORDER_ID FROM ORDERS;
```

### Resultado

Ambas contienen 8 filas; la primera desaparece al cerrar la sesión, la segunda no.

## Para recordar

Una temporal puede ocultar una tabla homónima; elige según retención requerida.
