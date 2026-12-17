---
titulo: gca y gcf
orden: 20
busqueda:
  - gca
  - gcf
  - estado actual
plantilla: curso
---

## Explicación

`gca()` obtiene los ejes actuales; `gcf()` obtiene la figura actual. Pueden crearlos si no existen.

## Ejemplo [1] · Comprobar referencias activas

```python probar
fig, ax = plt.subplots()
print(plt.gcf() is fig, plt.gca() is ax)
```

La figura recién creada está activa.

### Resultado

Salida `True True`.

## Para recordar

No dependas del estado activo en composiciones complejas.
