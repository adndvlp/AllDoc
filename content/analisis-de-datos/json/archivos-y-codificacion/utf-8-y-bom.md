---
titulo: UTF-8 y BOM
orden: 30
busqueda:
  - encoding
  - BOM
  - utf-8-sig
  - caracteres especiales
plantilla: curso
---

## Explicación

UTF-8 es la codificación habitual de intercambio. Un BOM es una marca inicial que puede causar rechazo si queda dentro del texto leído.

## Ejemplo [1] · Leer archivo con BOM conocido

```python probar
p = carpeta / "bom.json"
p.write_bytes(b"\xef\xbb\xbf" + '{"ciudad":"México"}'.encode("utf-8"))
with open(p, encoding="utf-8-sig") as f:
    print(json.load(f)["ciudad"])
```

Se retira la marca inicial antes de parsear.

### Resultado

`México`.

## Para recordar

`utf-8-sig` elimina un BOM UTF-8 al decodificar.
