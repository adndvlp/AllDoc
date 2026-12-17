---
titulo: func.nullif()
orden: 40
busqueda:
  - func.nullif()
  - Evitar división por cero
plantilla: curso
---

## Explicación

Devuelve NULL si ambos valores son iguales; si no, devuelve el primero.

## Ejemplo [1] · Evitar división por cero

```python probar
valor(select(literal(100)/func.nullif(0,0)))
```

Protege denominadores que podrían valer cero.

### Resultado · Ver resultado

None

## Para recordar

Protege denominadores que podrían valer cero.
