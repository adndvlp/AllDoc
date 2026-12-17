---
titulo: Identificadores dinámicos
orden: 50
busqueda:
  - tabla dinámica
  - ORDER BY dinámico
  - whitelist
plantilla: curso
---

## Explicación

Los parámetros representan valores, no nombres de tablas, columnas ni palabras clave.

## Ejemplo [1] · Ordenar por una columna permitida

```python probar
campo = "nombre"
permitidos = {"nombre", "id"}
if campo not in permitidos:
    raise ValueError("Columna no permitida")
print(con.execute(f"SELECT nombre FROM clientes ORDER BY {campo}").fetchall())
```

El texto interpolado se limita a opciones controladas.

### Resultado

`[('Ana',), ('Diego',), ('Luis',), ('Marta',)]`.

## Para recordar

Selecciona identificadores de una lista permitida.
