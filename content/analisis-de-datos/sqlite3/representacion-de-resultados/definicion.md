---
titulo: Representación de resultados
orden: 10
busqueda:
  - row_factory
  - tupla
  - diccionario
plantilla: curso
---

## Explicación

Una row factory transforma cada fila recuperada; por defecto es una tupla.

## Ejemplo [1] · Leer una columna por nombre

```python probar
con.row_factory = sqlite3.Row
fila = con.execute("SELECT id, nombre FROM clientes WHERE id = 1").fetchone()
print(fila["nombre"])
```

Row permite acceso por nombre y posición.

### Resultado

`Ana`.

## Para recordar

Configura la factory antes de crear el cursor.
