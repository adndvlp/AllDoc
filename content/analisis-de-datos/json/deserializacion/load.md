---
titulo: json.load()
orden: 30
busqueda:
  - load
  - abrir archivo JSON
plantilla: curso
---

## Explicación

`json.load(fp)` interpreta un documento completo desde un objeto de archivo legible.

## Ejemplo [1] · Leer pedidos

```python probar
with open(ruta, "r", encoding="utf-8") as f:
    datos = json.load(f)
print(len(datos))
```

`with` cierra el archivo al salir del bloque.

### Resultado

`3`.

## Para recordar

Primero abre el archivo en modo lectura.
