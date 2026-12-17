---
titulo: Modificar un documento
orden: 40
busqueda:
  - actualizar JSON
  - agregar registro
  - reescribir
plantilla: curso
---

## Explicación

Para modificar un arreglo JSON normal, lee el documento, actualiza el objeto Python y vuelve a serializarlo.

## Ejemplo [1] · Agregar un pedido a una copia

```python probar
p = carpeta / "copia.json"
datos = json.loads(texto)
datos.append({"id": 104})
with open(p, "w", encoding="utf-8") as f:
    json.dump(datos, f)
print(len(json.loads(p.read_text(encoding="utf-8"))))
```

El archivo original no se modifica.

### Resultado

`4`.

## Para recordar

`dump` no inserta dentro de un arreglo existente.
