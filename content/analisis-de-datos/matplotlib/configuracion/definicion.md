---
titulo: Estilos y configuración reutilizable
orden: 10
busqueda:
  - plt.style.use
  - rcParams
  - mplstyle
plantilla: curso
---

## Explicación

Los estilos y parámetros globales permiten aplicar una apariencia coherente a varias figuras sin repetir argumentos.

## Ejemplo [1] · Aplicar un estilo solo dentro de un bloque

```python probar
with plt.style.context('ggplot'):
    fig, ax = plt.subplots()
    ax.plot(meses,ventas)
```

El contexto restaura la configuración al terminar.

### Resultado

Figura con el estilo ggplot; la configuración posterior no se altera.

## Para recordar

Una configuración local evita que un ejemplo afecte a los demás.
