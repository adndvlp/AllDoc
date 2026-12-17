---
titulo: Schema drift y calidad
orden: 50
busqueda:
  - schema drift
  - calidad
  - validación
plantilla: curso
---

## Explicación

Schema drift es un cambio en campos o tipos respecto al contrato. Las comprobaciones de calidad detectan diferencias antes de cargar datos.

## Ejemplo [1] · Detectar ausencia de una clave

```python probar
expected = {"id", "amount", "status"}
row = {"id": 101, "amount": 800}
print(sorted(expected - row.keys()))
```

Define columnas requeridas y reglas para cambios compatibles.

### Resultado

['status']; registro simulado incompleto.

## Para recordar

Define columnas requeridas y reglas para cambios compatibles.
