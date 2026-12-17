---
titulo: twinx y twiny
orden: 20
busqueda:
  - twinx
  - twiny
  - eje doble
plantilla: curso
---

## Explicación

`twinx()` comparte x con un y independiente; `twiny()` comparte y con un x independiente.

## Ejemplo [1] · Añadir un eje superior independiente

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3],[10,20,30])
b = ax.twiny()
b.set_xlim(0,100)
b.set_xlabel('Índice alternativo')
```

El eje superior tiene sus propios límites x.

### Resultado

Dos ejes horizontales con un eje y compartido.

## Para recordar

Etiqueta ambas escalas y evita comparar sus alturas directamente.
