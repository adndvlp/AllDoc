---
titulo: Parámetros nombrados
orden: 40
busqueda:
  - Parámetros nombrados
  - Reutilizar un país
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

`%(nombre)s` permite referirse a los valores de un diccionario y reutilizar una clave.

## Ejemplo [1] · Reutilizar un país

```python
cur.execute("SELECT nombre FROM clientes WHERE pais=%(pais)s ORDER BY id", {"pais": "México"})
print(cur.fetchall())
```

El nombre del marcador coincide con la clave del diccionario.

### Resultado

`[('Ana',), ('Luis',)]`.

## Para recordar

El nombre del marcador coincide con la clave del diccionario.
