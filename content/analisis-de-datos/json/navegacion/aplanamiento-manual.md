---
titulo: Aplanamiento manual
orden: 80
busqueda:
  - flatten
  - normalizar JSON
  - tabla
plantilla: curso
---

## Explicación

Aplanar es transformar campos anidados en columnas o generar una fila por elemento de un arreglo interno.

## Ejemplo [1] · Crear una fila por item

```python probar
filas = [{"id": p["id"], **item}
         for p in pedidos for item in p["items"]]
print(filas)
```

Los pedidos sin items no generan filas.

### Resultado

`[{'id': 101, 'sku': 'A1', 'cantidad': 2}, {'id': 101, 'sku': 'B2', 'cantidad': 1}, {'id': 102, 'sku': 'A1', 'cantidad': 1}]`.

## Para recordar

Conserva el id padre para relacionar registros.
