---
titulo: Listas y ARRAY
orden: 100
busqueda:
  - Listas y ARRAY
  - Enviar un arreglo de enteros
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

Una lista de valores compatibles se adapta a un arreglo PostgreSQL; un ARRAY recuperado se convierte en lista.

## Ejemplo [1] · Enviar un arreglo de enteros

```python
cur.execute("SELECT %s::integer[]", ([1,2,3],))
print(cur.fetchone())
```

Usa un cast cuando el tipo de los elementos no sea deducible.

### Resultado

`([1, 2, 3],)`.

## Para recordar

Usa un cast cuando el tipo de los elementos no sea deducible.
