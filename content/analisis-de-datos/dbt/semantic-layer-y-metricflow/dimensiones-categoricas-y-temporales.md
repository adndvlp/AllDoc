---
titulo: Dimensiones categóricas y temporales
orden: 50
busqueda:
  - Dimensiones categóricas y temporales
  - Desglosar revenue por mes
plantilla: curso
---

## Explicación

Permiten dividir una métrica por atributos o periodos; la granularidad temporal indica el nivel nativo de una fecha.

## Ejemplo [1] · Desglosar revenue por mes

```text
Métrica: revenue
Dimensión temporal: metric_time, granularidad month
```

Permiten dividir una métrica por atributos o periodos.

### Resultado

2026-01:350; 2026-02:150, en una consulta compatible.

## Para recordar

No sumar promedios de grupos sin ponderar.
