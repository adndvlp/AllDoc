---
titulo: set_title y suptitle
orden: 20
busqueda:
  - set_title
  - suptitle
  - título general
plantilla: curso
---

## Explicación

`set_title()` titula un panel; `suptitle()` titula la figura completa.

## Ejemplo [1] · Titular un reporte y su panel

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.set_title('Evolución mensual')
fig.suptitle('Reporte comercial')
```

Cada título pertenece a un objeto distinto.

### Resultado

Dos títulos visibles, uno general y uno del panel.

## Para recordar

Usa `fig.suptitle` para un encabezado común a varios paneles.
