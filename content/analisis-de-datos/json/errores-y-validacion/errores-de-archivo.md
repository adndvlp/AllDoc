---
titulo: FileNotFoundError y UnicodeDecodeError
orden: 40
busqueda:
  - archivo no existe
  - bytes inválidos
  - encoding
plantilla: curso
---

## Explicación

Un archivo inexistente o bytes incompatibles con la codificación pueden impedir la lectura antes de interpretar JSON.

## Ejemplo [1] · Capturar errores de lectura

```python probar
try:
    with open(carpeta / "no_existe.json", encoding="utf-8") as f:
        json.load(f)
except FileNotFoundError:
    print("Archivo ausente")
try:
    json.loads(b'"\xff"')
except UnicodeDecodeError:
    print("Codificación inválida")
```

El primer archivo no debe existir; los bytes del segundo caso son inválidos en UTF-8.

### Resultado

`Archivo ausente` y `Codificación inválida`, en líneas separadas.

## Para recordar

Distingue un problema de archivo de uno de sintaxis.
