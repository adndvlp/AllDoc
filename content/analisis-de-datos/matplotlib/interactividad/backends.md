---
titulo: Backends e interacción
orden: 20
busqueda:
  - Agg
  - QtAgg
  - TkAgg
  - ipympl
  - ion
  - ioff
plantilla: curso
---

## Explicación

`Agg` renderiza imágenes sin ventana; backends GUI o de notebook permiten interacción según el entorno.

## Ejemplo [1] · Renderizar sin interfaz gráfica

```python probar
# Ejecutar en un proceso nuevo, antes de importar pyplot.
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from pathlib import Path
salida = Path('salidas_matplotlib')
salida.mkdir(exist_ok=True)
fig, ax = plt.subplots()
ax.plot([1,2],[3,4])
fig.savefig(salida/'sin-pantalla.png')
```

Agg permite generar archivos sin abrir una ventana.

### Resultado

Archivo PNG generado sin interfaz gráfica.

## Para recordar

Selecciona el backend antes de importar pyplot cuando sea necesario; no lo cambies en mitad de una sesión sin considerar sus efectos.
