---
titulo: Acceso por clave e índice
orden: 20
busqueda:
  - índice
  - clave
  - nested
plantilla: curso
---

## Explicación

Los diccionarios se consultan por clave y las listas por índice entero desde cero.

## Ejemplo [1] · Extraer un SKU

```python probar
print(pedidos[0]["items"][1]["sku"])
```

Se toma el segundo item del primer pedido.

### Resultado

`B2`.

## Para recordar

Sigue la estructura nivel por nivel.
