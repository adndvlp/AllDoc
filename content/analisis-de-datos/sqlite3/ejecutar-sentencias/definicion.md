---
titulo: Ejecutar sentencias
orden: 10
busqueda:
  - execute
  - ejecutar consulta
plantilla: curso
---

## Explicación

`execute()` ejecuta una sentencia SQL; devuelve un cursor desde el que leer los resultados.

## Ejemplo [1] · Consultar un cliente

```python probar
cur = con.execute("SELECT nombre FROM clientes WHERE id = 2")
print(cur.fetchone())
```

La conexión ofrece un atajo que crea el cursor automáticamente.

### Resultado

`('Luis',)`.

## Para recordar

SQL va en una cadena de Python.
