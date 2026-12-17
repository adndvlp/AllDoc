---
titulo: Lazy evaluation
orden: 30
busqueda:
  - Lazy evaluation
  - separar transformación y acción
  - arquitectura y ejecucion
plantilla: curso
---

## Explicación

Una transformación describe trabajo; una acción solicita un resultado y desencadena su ejecución cuando es necesario.

## Ejemplo [1] · Separar transformación y acción

```python
q = orders.filter(F.col("amount") > 300)
q.show()
```

### Resultado

Tres pedidos: 101, 103 y 106; el primero en sentido de ID no está garantizado sin ordenar.

## Para recordar

`filter` prepara; `show` ejecuta.
