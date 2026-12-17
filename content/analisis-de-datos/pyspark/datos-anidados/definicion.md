---
titulo: Arrays, maps y structs
orden: 10
busqueda:
  - Arrays
  - maps y structs
  - consultar datos anidados
  - datos anidados
plantilla: curso
---

## Explicación

Spark permite columnas anidadas con listas, diccionarios y registros. Las funciones nativas manipulan estas estructuras sin convertirlas a Python.

## Ejemplo [1] · Consultar datos anidados

```python
nested.select("id","person.name").orderBy("id").show()
```

### Resultado

(1,Ana),(2,Luis).

## Para recordar

Conserva la estructura hasta que necesites expandirla.
