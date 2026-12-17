---
titulo: pathlib y os
orden: 20
busqueda:
  - Path
  - glob
  - os
  - carpetas
  - rutas
plantilla: curso
---

## Explicación

Path facilita construir rutas, localizar archivos y crear carpetas de salida; os ofrece utilidades equivalentes.

## Ejemplo [1] · Crear una carpeta de salida

```python probar
import os
salida = Path('salidas')
salida.mkdir(exist_ok=True)
wb.save(salida/'ventas.xlsx')
print(os.path.isfile(salida/'ventas.xlsx'))
```

### Resultado

True.

## Para recordar

Usa rutas explícitas y separa archivos de entrada y salida.
