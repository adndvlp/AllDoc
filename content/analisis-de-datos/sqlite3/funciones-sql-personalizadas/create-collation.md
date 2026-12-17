---
titulo: create_collation()
orden: 50
busqueda:
  - create_collation
  - ordenar texto
  - comparación
plantilla: curso
---

## Explicación

Registra una comparación de texto personalizada para COLLATE.

## Ejemplo [1] · Ordenar nombres en sentido inverso

```python probar
def inversa(a, b):
    return (b > a) - (b < a)
con.create_collation("INVERSA", inversa)
print(con.execute("SELECT nombre FROM clientes ORDER BY nombre COLLATE INVERSA").fetchall())
```

La comparación invierte el orden lexicográfico; None desregistra la collation.

### Resultado

`[('Marta',), ('Luis',), ('Diego',), ('Ana',)]`.

## Para recordar

Devuelve negativo, cero o positivo según el orden.
