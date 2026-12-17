---
titulo: Concatenación agregada
orden: 80
busqueda:
  - Concatenación agregada
  - Unir los nombres de países de clientes
plantilla: curso
---

## Explicación

aggregate_strings() genera una función de concatenación según el dialecto, como group_concat o string_agg.

## Ejemplo [1] · Unir los nombres de países de clientes

```python probar
valor(select(func.aggregate_strings(clientes.c.nombre,", ")).where(clientes.c.pais=="MX"))
```

No supongas orden de concatenación si no se define.

### Resultado · Ver resultado

Ana, Luis

## Para recordar

No supongas orden de concatenación si no se define.

## Nota

El orden interno no está garantizado por esta consulta; se muestra un resultado posible.
