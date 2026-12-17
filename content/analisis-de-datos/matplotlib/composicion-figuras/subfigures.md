---
titulo: subfigures
orden: 70
busqueda:
  - subfigures
  - subfigura
  - composición anidada
plantilla: curso
---

## Explicación

`subfigures()` divide una figura en subfiguras que pueden tener paneles y títulos propios.

## Ejemplo [1] · Separar dos bloques de un informe

```python probar
fig = plt.figure(layout='constrained')
a,b = fig.subfigures(1,2)
a.suptitle('Comercial')
a.subplots().plot(meses,ventas)
b.suptitle('Pedidos')
b.subplots().hist(importes)
```

Cada subfigura tiene su título y su panel.

### Resultado

Dos bloques titulados Comercial y Pedidos.

## Para recordar

Una subfigura comparte el lienzo principal pero organiza sus elementos internos.
