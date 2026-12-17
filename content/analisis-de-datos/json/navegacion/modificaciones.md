---
titulo: Agregar, actualizar y eliminar
orden: 70
busqueda:
  - editar dict
  - append
  - pop
plantilla: curso
---

## Explicación

Los objetos Python deserializados son modificables: asignación para agregar o actualizar, `pop` para retirar claves y `append` para añadir elementos.

## Ejemplo [1] · Actualizar una copia

```python probar
datos = json.loads(texto)
datos[0]["estado"] = "refunded"
datos[0]["moneda"] = "MXN"
datos[0].pop("pagado")
datos.append({"id": 104})
print(datos[0]["estado"], datos[0]["moneda"], len(datos))
```

Se actualiza la lista en memoria.

### Resultado

`refunded MXN 4`.

## Para recordar

Modificar el objeto no cambia el archivo hasta escribirlo.
