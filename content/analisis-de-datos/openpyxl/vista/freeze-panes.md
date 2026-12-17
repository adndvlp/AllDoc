---
titulo: Inmovilizar paneles
orden: 30
busqueda:
  - congelar encabezado
  - freeze_panes
plantilla: curso
---

## Explicación

freeze_panes deja fijas las filas superiores y columnas anteriores a una celda.

## Ejemplo [1] · Fijar la primera fila y columna

```python probar
ws.freeze_panes = 'B2'
print(ws.freeze_panes)
```

### Resultado

B2.

## Para recordar

B2 fija la fila 1 y columna A; None desactiva.
