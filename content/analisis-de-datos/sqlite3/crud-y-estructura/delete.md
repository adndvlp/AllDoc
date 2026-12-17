---
titulo: DELETE
orden: 60
busqueda:
  - delete
  - borrar registro
plantilla: curso
---

## Explicación

Elimina filas seleccionadas, sujeto a restricciones y acciones referenciales.

## Ejemplo [1] · Eliminar un contacto sin correo

```python probar
cur = con.execute("DELETE FROM contactos WHERE email IS NULL")
print(cur.rowcount)
```

IS NULL selecciona el dato ausente.

### Resultado

`1`.

## Para recordar

Comprueba el filtro antes de ejecutar.
