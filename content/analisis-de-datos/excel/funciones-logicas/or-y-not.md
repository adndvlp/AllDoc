---
titulo: OR y NOT
orden: 40
busqueda:
  - O
  - NO
  - negar
plantilla: curso
---

## Explicación

OR exige al menos una condición verdadera; NOT invierte un valor lógico.

## Ejemplo [1] · Detectar pedido abierto

```excel probar
=OR(Sales!G8="pending",Sales!G8="cancelled")
=NOT(Sales!G8="completed")
```

OR acepta cualquiera; NOT niega.

### Resultado

TRUE y TRUE.

## Para recordar

OR acepta cualquiera; NOT niega.
