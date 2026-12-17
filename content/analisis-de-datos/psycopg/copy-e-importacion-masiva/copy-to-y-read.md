---
titulo: COPY TO y read
orden: 40
busqueda:
  - COPY TO y read
  - Exportar un CSV a memoria
  - COPY e importación masiva
plantilla: curso
---

## Explicación

`read()` recupera el siguiente bloque del flujo de salida; un bloque vacío indica el final.

## Ejemplo [1] · Exportar un CSV a memoria

```python
with cur.copy("COPY (SELECT id, nombre FROM clientes ORDER BY id) TO STDOUT WITH (FORMAT CSV, HEADER)") as cp:
    contenido = bytearray()
    while bloque := cp.read():
        contenido.extend(bloque)
print(contenido.decode("utf-8"))
```

El bloque puede ser una vista de memoria, no necesariamente bytes.

### Resultado

Encabezado `id,nombre` y cuatro filas: `1,Ana`, `2,Luis`, `3,Marta`, `4,Diego`.

## Para recordar

El bloque puede ser una vista de memoria, no necesariamente bytes.

## Nota

El ejemplo presupone codificación UTF-8 en la sesión.
