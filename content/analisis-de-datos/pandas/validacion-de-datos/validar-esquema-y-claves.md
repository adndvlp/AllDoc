---
titulo: Validar esquema y claves
orden: 20
busqueda:
  - validar esquema y claves
  - validar la clave de pedidos
  - pandas validación de datos
plantilla: curso
---

## Explicación

Comprueba tipos, columnas obligatorias, nulos y unicidad del identificador.

## Ejemplo [1] · Validar la clave de pedidos

```python probar
pedidos['pedido_id'].is_unique, pedidos['pedido_id'].notna().all(), pd.api.types.is_numeric_dtype(pedidos['monto'])
```

is_unique comprueba etiquetas o valores únicos.

### Resultado · Ver resultado en pandas 2.2.3

```text
(True, True, True)
```

## Para recordar

is_unique comprueba etiquetas o valores únicos.
