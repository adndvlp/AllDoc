---
titulo: rc_context y archivos mplstyle
orden: 30
busqueda:
  - rc_context
  - mplstyle
  - tema personalizado
plantilla: curso
---

## Explicación

`rc_context()` limita cambios a un bloque; los archivos `.mplstyle` guardan parámetros de estilo reutilizables.

## Ejemplo [1] · Crear y aplicar un archivo de estilo

```python probar
ruta = salida/'reporte.mplstyle'
ruta.write_text('axes.grid: True\nlines.linewidth: 2.5\n',encoding='utf-8')
with plt.style.context(str(ruta)):
    fig, ax = plt.subplots()
    linea, = ax.plot(meses,ventas)
    print(linea.get_linewidth())
```

El archivo define dos propiedades reutilizables.

### Resultado

Archivo de estilo, gráfica con cuadrícula y salida `2.5`.

## Para recordar

Una línea del archivo de estilo tiene la forma `clave: valor`.
