---
titulo: iter_cols()
orden: 40
busqueda:
  - recorrer columnas
  - iter_cols
plantilla: curso
---

## Explicación

Recorre un rectángulo por columnas en modo normal.

## Ejemplo [1] · Leer unidades y precios por columna

```python probar
for col in ws.iter_cols(min_row=2,max_row=3,min_col=4,max_col=5,values_only=True):
    print(col)
```

### Resultado

```text
 (2, 5); (800, 20).
```

## Para recordar

El resultado externo agrupa por columna.
