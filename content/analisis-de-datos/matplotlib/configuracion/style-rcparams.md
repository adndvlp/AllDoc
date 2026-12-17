---
titulo: plt.style.use y rcParams
orden: 20
busqueda:
  - style.use
  - rcParams
  - configuración global
plantilla: curso
---

## Explicación

`plt.style.use()` carga un conjunto de propiedades; `rcParams` es el diccionario de configuración actual.

## Ejemplo [1] · Definir un grosor por defecto

```python probar
with mpl.rc_context():
    plt.style.use('ggplot')
    mpl.rcParams['lines.linewidth'] = 3
    fig, ax = plt.subplots()
    linea, = ax.plot(meses,ventas)
    print(linea.get_linewidth())
```

La línea hereda la propiedad configurada.

### Resultado

Salida `3.0`.

## Para recordar

Usa `rc_context()` para contener los cambios cuando no quieres efectos globales.
