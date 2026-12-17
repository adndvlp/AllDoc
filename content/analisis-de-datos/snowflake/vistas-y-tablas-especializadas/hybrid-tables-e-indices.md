---
titulo: Hybrid Tables e índices
orden: 50
busqueda:
  - Hybrid Tables e índices
  - crear una tabla operativa
plantilla: curso
---

## Explicación

Hybrid Tables están orientadas a cargas operativas de baja latencia y aplican PK/FK/UNIQUE; admiten índices secundarios.

## Ejemplo [1] · Crear una tabla operativa

```sql
CREATE HYBRID TABLE IF NOT EXISTS DEMO_HYBRID(ID NUMBER PRIMARY KEY, LABEL VARCHAR);
SHOW HYBRID TABLES LIKE 'DEMO_HYBRID';
```

### Resultado

Objeto hybrid visible si la cuenta y región lo permiten.

## Para recordar

Las tablas estándar no usan CREATE INDEX convencional; en ellas se optimiza de otra forma.

## Nota

Requiere soporte regional, permisos y recursos; no usar para el laboratorio básico.
