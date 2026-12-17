---
titulo: DATE y TIMESTAMP
orden: 40
busqueda:
  - DATE y TIMESTAMP
  - convertir una marca temporal
plantilla: curso
---

## Explicación

DATE representa un día; TIMESTAMP_NTZ no guarda zona, LTZ usa zona de sesión al mostrar y TZ conserva un offset.

## Ejemplo [1] · Convertir una marca temporal

```sql
SELECT TO_DATE('2026-02-03','YYYY-MM-DD'), TO_TIMESTAMP_NTZ('2026-02-03 10:30:00');
```

### Resultado

2026-02-03 y 2026-02-03 10:30:00 sin zona.

## Para recordar

TZ conserva el offset, no el nombre de la zona con sus reglas futuras.
