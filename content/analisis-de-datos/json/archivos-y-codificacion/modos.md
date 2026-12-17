---
titulo: Modos r, w y a
orden: 20
busqueda:
  - read write append
  - sobrescribir
plantilla: curso
---

## Explicación

`r` lee; `w` crea o reemplaza; `a` añade al final sin borrar.

## Ejemplo [1] · Reemplazar un archivo de práctica

```python probar
p = carpeta / "estado.json"
with open(p, "w", encoding="utf-8") as f:
    json.dump({"estado": "nuevo"}, f)
with open(p, "r", encoding="utf-8") as f:
    print(json.load(f))
```

`w` reemplaza el contenido anterior si existe.

### Resultado

`{'estado': 'nuevo'}`.

## Para recordar

No uses `a` para añadir documentos a un arreglo JSON existente.
