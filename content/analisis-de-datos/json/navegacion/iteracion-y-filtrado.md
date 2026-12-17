---
titulo: Iteración y filtrado
orden: 50
busqueda:
  - for
  - if
  - filtrar registros
plantilla: curso
---

## Explicación

Un `for` recorre registros; una condición `if` permite conservar únicamente los que cumplen una regla.

## Ejemplo [1] · Sumar pedidos completados

```python probar
total = 0
for p in pedidos:
    if p["estado"] == "completed":
        total += p["monto"]
print(total)
```

Se excluye el pedido cancelado.

### Resultado

`200.5`.

## Para recordar

Filtra después de convertir el documento.
