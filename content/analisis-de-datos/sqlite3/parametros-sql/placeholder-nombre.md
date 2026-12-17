---
titulo: Placeholder :nombre
orden: 30
busqueda:
  - named placeholders
  - dict
plantilla: curso
---

## Explicación

Los parámetros nombrados toman valores de un diccionario cuyas claves no llevan dos puntos.

## Ejemplo [1] · Buscar por país

```python probar
filas = con.execute("SELECT nombre FROM clientes WHERE pais = :pais ORDER BY id", {"pais": "Mexico"}).fetchall()
print(filas)
```

Permite repetir un nombre de parámetro sin repetir su valor.

### Resultado

`[('Ana',), ('Luis',)]`.

## Para recordar

:nombre en SQL; nombre como clave del diccionario.
