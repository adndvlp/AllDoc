---
titulo: Comprensiones
orden: 60
busqueda:
  - list comprehension
  - dict comprehension
  - transformar
plantilla: curso
---

## Explicación

Una comprensión crea una nueva lista o diccionario a partir de una iteración, con un filtro opcional.

## Ejemplo [1] · Extraer montos completados

```python probar
montos = [p["monto"] for p in pedidos if p["pagado"]]
print(montos)
```

La condición conserva solo registros pagados.

### Resultado

`[120.5, 80]`.

## Para recordar

Selecciona los campos que necesita tu análisis.
