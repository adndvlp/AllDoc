---
titulo: Fundamentos de Matplotlib
orden: 10
busqueda:
  - matplotlib
  - pyplot
  - plt
  - primera gráfica
plantilla: curso
---

## Explicación

Matplotlib convierte datos numéricos, categóricos o temporales en figuras. `pyplot` es su interfaz de uso habitual.

## Ejemplo [1] · Mostrar la evolución de ventas

```python probar
plt.plot(meses, ventas)
plt.show()
```

Cada posición de `meses` se relaciona con el valor de `ventas` del mismo índice. En AllDoc la gráfica aparece en Resultado y se puede descargar en PNG.

### Resultado

Una línea con seis puntos, de enero (120) a junio (210).

## Para recordar

Importa `pyplot` como `plt`; proporciona los datos y muestra la figura.
