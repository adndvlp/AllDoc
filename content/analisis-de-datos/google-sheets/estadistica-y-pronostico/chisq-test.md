---
titulo: CHISQ.TEST
orden: 80
busqueda:
  - CHISQ.TEST
  - comparar tabla de frecuencias
plantilla: curso
---

## Explicación

Compara frecuencias observadas con esperadas y devuelve valor p.

## Ejemplo [1] · Comparar tabla de frecuencias

```excel probar
=CHISQ.TEST({20,30;30,20},{25,25;25,25})
```

### Resultado

Aproximadamente 0.0455.

## Para recordar

Usa frecuencias esperadas positivas y grados de libertad apropiados.
