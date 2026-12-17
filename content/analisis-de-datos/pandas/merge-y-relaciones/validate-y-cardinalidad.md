---
titulo: validate y cardinalidad
orden: 60
busqueda:
  - validate y cardinalidad
  - validar muchos pedidos para un cliente
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

validate comprueba si la relación es 1:1, 1:m o m:1.

## Ejemplo [1] · Validar muchos pedidos para un cliente

```python probar
pedidos.merge(clientes,on='cliente_id',validate='many_to_one').shape
```

Una unión m:m puede multiplicar importes sin que sea un error de sintaxis.

### Resultado · Ver resultado en pandas 2.2.3

```text
(7, 9)
```

## Para recordar

Una unión m:m puede multiplicar importes sin que sea un error de sintaxis.
