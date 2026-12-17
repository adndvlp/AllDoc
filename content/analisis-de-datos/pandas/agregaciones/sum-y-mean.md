---
titulo: sum y mean
orden: 30
busqueda:
  - sum y mean
  - calcular venta total y ticket medio
  - pandas agregaciones
plantilla: curso
---

## Explicación

sum suma; mean calcula la media aritmética de los valores presentes.

## Ejemplo [1] · Calcular venta total y ticket medio

```python probar
pedidos['monto'].agg(['sum','mean']).round(2)
```

Por defecto omiten faltantes; sum(min_count=1) evita sumar un grupo vacío a cero.

### Resultado · Ver resultado en pandas 2.2.3

```text
sum     1150.00
mean     164.29
```

## Para recordar

Por defecto omiten faltantes; sum(min_count=1) evita sumar un grupo vacío a cero.
