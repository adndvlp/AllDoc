---
titulo: UPDATE
orden: 50
busqueda:
  - update
  - modificar
  - where
plantilla: curso
---

## Explicación

Cambia registros existentes según una condición.

## Ejemplo [1] · Cambiar el país de un cliente

```python probar
con.execute("UPDATE clientes SET pais = ? WHERE id = ?", ("Mexico", 4))
print(con.execute("SELECT pais FROM clientes WHERE id = 4").fetchone())
```

La condición identifica solo al cliente 4.

### Resultado

`('Mexico',)`.

## Para recordar

Sin WHERE se modifican todas las filas.
