---
titulo: List.Generate
orden: 40
busqueda:
  - List.Generate
  - iterar
  - bucle
  - generación
plantilla: curso
---

## Explicación

Genera elementos mientras se cumpla una condición, a partir de un estado inicial y una regla de avance.

## Ejemplo [1] · Generar tres meses

```powerquery
List.Generate(()=>#date(2026,1,1), each _ < #date(2026,4,1), each Date.AddMonths(_,1))
```

Avanza un mes hasta llegar al límite exclusivo.

### Resultado

Fechas 2026-01-01, 2026-02-01 y 2026-03-01.

## Para recordar

La condición debe permitir terminar la generación.
