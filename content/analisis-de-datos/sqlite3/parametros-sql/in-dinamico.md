---
titulo: IN dinámico
orden: 40
busqueda:
  - IN
  - lista de parámetros
  - placeholders dinámicos
plantilla: curso
---

## Explicación

Para una lista variable se genera un placeholder por elemento y se vinculan los valores por separado.

## Ejemplo [1] · Buscar varios pedidos

```python probar
ids = [101, 105]
if ids:
    marcas = ", ".join("?" for _ in ids)
    filas = con.execute(f"SELECT id FROM pedidos WHERE id IN ({marcas}) ORDER BY id", ids).fetchall()
else:
    filas = []
print(filas)
```

Se trata la lista vacía explícitamente para mantener la intención.

### Resultado

`[(101,), (105,)]`.

## Para recordar

Construye la cantidad de ?, no los valores SQL.
