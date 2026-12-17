---
titulo: Argumentos opcionales
orden: 40
busqueda:
  - optional
  - argumento por defecto
plantilla: curso
---

## Explicación

Un parámetro declarado `optional` puede omitirse; si falta, su valor es null.

## Ejemplo [1] · Calcular comisión con tasa opcional

```powerquery
let F = (importe as number, optional tasa as nullable number) as number => importe * (tasa ?? 0.05) in {F(100), F(100,0.10)}
```

La tasa omitida usa el 5 %.

### Resultado

{5,10}.

## Para recordar

Define explícitamente el comportamiento para un argumento ausente.
