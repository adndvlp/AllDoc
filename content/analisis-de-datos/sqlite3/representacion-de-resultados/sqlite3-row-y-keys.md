---
titulo: sqlite3.Row y keys()
orden: 20
busqueda:
  - Row
  - keys
  - dict
plantilla: curso
---

## Explicación

Row permite acceso por nombre sin distinguir mayúsculas, posición y keys().

## Ejemplo [1] · Convertir una fila a diccionario

```python probar
con.row_factory = sqlite3.Row
fila = con.execute("SELECT id, nombre FROM clientes WHERE id = 1").fetchone()
print(fila.keys(), fila[0], dict(fila))
```

Los alias SQL determinan los nombres.

### Resultado

`['id', 'nombre'] 1 {'id': 1, 'nombre': 'Ana'}`.

## Para recordar

Row no es un dict, pero dict(row) funciona.
