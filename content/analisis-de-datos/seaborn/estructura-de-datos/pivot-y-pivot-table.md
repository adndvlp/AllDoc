---
titulo: pivot y pivot_table
orden: 50
busqueda:
  - pivot y pivot_table
  - Crear una matriz de ventas
plantilla: curso
---

## Explicación

`pivot()` reorganiza valores con claves únicas; `pivot_table()` puede agregar combinaciones repetidas.

## Ejemplo [1] · Crear una matriz de ventas

```python probar
tabla = ventas.pivot_table(index="region", columns="canal", values="ingresos", aggfunc="sum")
print(tabla)
```

Agrupa los ingresos por región y canal.

### Resultado

Norte: Online 520, Tienda 440; Sur: Online 600, Tienda 520.

## Para recordar

Si una combinación se repite, usa `pivot_table` con una agregación explícita.
