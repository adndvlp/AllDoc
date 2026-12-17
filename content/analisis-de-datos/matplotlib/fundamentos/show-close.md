---
titulo: show y close
orden: 60
busqueda:
  - mostrar
  - cerrar figura
  - show
  - close
plantilla: curso
---

## Explicación

`show()` presenta las figuras abiertas; `close()` libera la figura de la gestión de pyplot.

## Ejemplo [1] · Mostrar y cerrar una figura

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
plt.show()
plt.close(fig)
```

`close(fig)` cierra esa figura, no las demás.

### Resultado

Se presenta la gráfica si hay un backend gráfico; al cerrar deja de estar registrada en pyplot.

## Para recordar

En un script guarda antes de un `show()` bloqueante; cierra las figuras que ya no necesitas.
