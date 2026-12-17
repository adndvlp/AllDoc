---
titulo: json.dump()
orden: 30
busqueda:
  - dump
  - guardar archivo
plantilla: curso
---

## Explicación

`json.dump(obj, fp)` escribe texto JSON en un archivo abierto para escritura y devuelve `None`.

## Ejemplo [1] · Exportar un resumen

```python probar
destino = carpeta / "resumen.json"
with open(destino, "w", encoding="utf-8") as f:
    json.dump(resumen, f)
print(len(json.loads(destino.read_text(encoding="utf-8"))))
```

Se puede leer el archivo que se acaba de escribir.

### Resultado

`3`.

## Para recordar

Usa un archivo de texto, no modo `wb`.
