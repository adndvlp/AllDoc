---
titulo: CROSS JOIN
orden: 70
busqueda:
  - CROSS JOIN
  - Combinar clientes y productos
plantilla: curso
---

## Explicación

Un producto cartesiano combina todas las filas de dos orígenes. join(..., true()) expresa esa combinación explícitamente.

## Ejemplo [1] · Combinar clientes y productos

```python probar
valor(select(func.count()).select_from(clientes.join(productos,sa.true())))
```

El número de filas puede multiplicarse rápidamente.

### Resultado · Ver resultado

15

## Para recordar

El número de filas puede multiplicarse rápidamente.
