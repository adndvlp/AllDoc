---
titulo: PRAGMA foreign_key_list
orden: 40
busqueda:
  - foreign_key_list
  - FK
plantilla: curso
---

## Explicación

Devuelve relaciones declaradas para una tabla.

## Ejemplo [1] · Inspeccionar relación de pedidos

```python probar
for fila in con.execute("PRAGMA foreign_key_list(pedidos)"):
    print(fila[2:5])
```

Las posiciones 2 a 4 identifican tabla destino, columna origen y columna destino.

### Resultado

`('clientes', 'cliente_id', 'id')`.

## Para recordar

Distingue declaración de activación.
