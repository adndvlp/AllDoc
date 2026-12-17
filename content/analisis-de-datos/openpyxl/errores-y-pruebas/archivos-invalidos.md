---
titulo: Archivo inexistente o inválido
orden: 30
busqueda:
  - archivo dañado
  - error de carga
  - BadZipFile
plantilla: curso
---

## Explicación

FileNotFoundError, InvalidFileException y BadZipFile distinguen problemas de ruta, formato o contenido ZIP.

## Ejemplo [1] · Detectar un archivo dañado

```python probar
from zipfile import BadZipFile
from openpyxl.utils.exceptions import InvalidFileException
Path('danado.xlsx').write_text('no es un libro')
try:
    load_workbook('danado.xlsx')
except (FileNotFoundError,InvalidFileException,BadZipFile) as e:
    print(type(e).__name__)
```

### Resultado

BadZipFile.

## Para recordar

Un xlsx es un paquete ZIP; una extensión correcta no garantiza contenido válido.
