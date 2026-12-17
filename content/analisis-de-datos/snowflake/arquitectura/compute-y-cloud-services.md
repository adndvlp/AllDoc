---
titulo: Compute y Cloud Services
orden: 30
busqueda:
  - Compute y Cloud Services
  - identificar el recurso de una sesión
plantilla: curso
---

## Explicación

Compute aporta CPU y memoria para procesar; Cloud Services coordina autenticación, catálogo, optimización y otros servicios.

## Ejemplo [1] · Identificar el recurso de una sesión

```sql
SELECT CURRENT_WAREHOUSE(), CURRENT_ACCOUNT();
```

### Resultado

ALLDOC_WH y el identificador de tu cuenta.

## Para recordar

Dos warehouses pueden leer las mismas tablas sin compartir sus recursos de cómputo.
