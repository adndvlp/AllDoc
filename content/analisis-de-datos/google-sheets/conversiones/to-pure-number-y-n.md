---
titulo: TO_PURE_NUMBER y N
orden: 40
busqueda:
  - TO_PURE_NUMBER y N
  - convertir booleanos a indicadores
plantilla: curso
---

## Explicación

TO_PURE_NUMBER elimina formato de valores numéricos; N convierte números y booleanos, entre otros tipos, a números.

## Ejemplo [1] · Convertir booleanos a indicadores

```excel probar
={N(TRUE),N(FALSE)}
```

### Resultado

1, 0.

## Para recordar

N de un texto común devuelve 0, no lo interpreta como VALUE.
