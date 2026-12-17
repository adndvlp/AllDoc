---
titulo: Archivos y codificación
orden: 10
busqueda:
  - open
  - with
  - encoding
  - ruta
plantilla: curso
---

## Explicación

La apertura de archivos y su codificación determinan cómo se lee o escribe el documento; son operaciones de Python, no parámetros de `json.load`.

## Ejemplo [1] · Abrir y cerrar automáticamente

```python probar
with open(ruta, encoding="utf-8") as f:
    datos = json.load(f)
print(f.closed, len(datos))
```

El contexto administra el recurso.

### Resultado

`True 3`.

## Para recordar

Usa `with open(...)` y UTF-8 explícito.
