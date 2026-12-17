---
titulo: Logical y nullable
orden: 40
busqueda:
  - boolean
  - logical
  - nullable
  - any
plantilla: curso
---

## Explicación

`logical` representa true/false; un tipo `nullable` permite además null.

## Ejemplo [1] · Comprobar un indicador

```powerquery
Value.Is(true, type logical)
```

Value.Is comprueba compatibilidad con un tipo.

### Resultado

true.

## Para recordar

`null` no es false ni cero; `any` no fija un tipo específico.
