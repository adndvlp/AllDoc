---
titulo: Anotaciones y referencias
orden: 10
busqueda:
  - annotate
  - text
  - meta
  - línea de referencia
plantilla: curso
---

## Explicación

Las anotaciones, textos y líneas de referencia añaden contexto a puntos, umbrales o periodos.

## Ejemplo [1] · Mostrar una meta comercial

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas,marker='o')
ax.axhline(180,linestyle='--',label='Meta')
ax.legend()
```

La línea horizontal representa una referencia constante.

### Resultado

Una línea de ventas y otra de meta a 180.

## Para recordar

Destaca lo que aporta información, no cada elemento por defecto.
