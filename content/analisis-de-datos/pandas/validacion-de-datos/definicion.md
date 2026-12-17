---
titulo: Validación de datos
orden: 10
busqueda:
  - validación de datos
  - qué es validación de datos
  - cómo usar validación de datos en pandas
plantilla: curso
---

## Explicación

Comprueba esquema, unicidad, relaciones y totales antes y después de transformar.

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

Una consulta que ejecuta no necesariamente produce resultados correctos.
