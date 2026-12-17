---
titulo: Periodos mensuales
orden: 110
busqueda:
  - Periodos mensuales
  - obtener clave de mes
plantilla: curso
---

## Explicación

Normaliza cada fecha al inicio de su mes para agrupar sin mezclar años.

## Ejemplo [1] · Obtener clave de mes

```excel probar
=DATE(YEAR(Ventas!B2),MONTH(Ventas!B2),1)
```

### Resultado

2026-08-01, visualizable como 2026-08.

## Para recordar

Conserva fecha real y aplica formato yyyy-mm.
