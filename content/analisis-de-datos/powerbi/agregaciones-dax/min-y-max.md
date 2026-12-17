---
titulo: MIN y MAX
orden: 30
busqueda:
  - mínimo
  - máximo
  - MIN
  - MAX
plantilla: curso
---

## Explicación

Devuelven el extremo inferior o superior de una columna en el contexto actual.

## Ejemplo [1] · Obtener extremos de precio

```dax
Precio mínimo = MIN(Pedidos[Precio])
Precio máximo = MAX(Pedidos[Precio])
```

### Resultado

50 y 150 sin filtros.

## Para recordar

Los extremos también responden a filtros.
