---
titulo: INSERT INTO
orden: 30
busqueda:
  - insert
  - insertar fila
plantilla: curso
---

## Explicación

Inserta registros nuevos, preferiblemente con una lista explícita de columnas.

## Ejemplo [1] · Agregar un cliente

```python probar
con.execute("INSERT INTO clientes(id, nombre, pais) VALUES (?, ?, ?)", (5, "Elena", "Spain"))
print(con.execute("SELECT nombre FROM clientes WHERE id = 5").fetchone())
```

Con el modo de la demo el cambio se confirma al terminar la sentencia.

### Resultado

`('Elena',)`.

## Para recordar

Vincula datos Python con placeholders.
