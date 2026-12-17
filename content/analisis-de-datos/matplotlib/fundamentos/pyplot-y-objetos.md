---
titulo: pyplot y orientación a objetos
orden: 50
busqueda:
  - plt vs ax
  - API orientada a objetos
  - stateful
plantilla: curso
---

## Explicación

`pyplot` actúa sobre la figura y los ejes activos; la interfaz orientada a objetos usa referencias explícitas a `fig` y `ax`.

## Ejemplo [1] · Dibujar con pyplot

```python probar
plt.figure()
plt.plot(meses, ventas)
plt.title('Ventas')
plt.show()
```

`plt.title()` afecta a los ejes activos.

### Resultado

Una figura titulada Ventas.

## Ejemplo [2] · Dibujar con Axes

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.set_title('Ventas')
```

La referencia `ax` indica exactamente dónde se dibuja.

### Resultado

Una figura equivalente a la anterior.

## Para recordar

Usa `ax` cuando necesites controlar varios paneles sin ambigüedad.
