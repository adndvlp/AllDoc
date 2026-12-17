---
titulo: Objetos y arreglos
orden: 20
busqueda:
  - object
  - array
  - llaves
  - corchetes
plantilla: curso
---

## Explicación

Un objeto JSON contiene pares clave-valor; un arreglo es una secuencia de valores. Pueden contenerse entre sí.

## Ejemplo [1] · Representar un pedido

```json
{"id": 101, "items": [{"sku": "A1", "cantidad": 2}]}
```

El pedido tiene un arreglo de objetos de producto.

### Resultado

Documento válido con dos claves y un item.

## Para recordar

`{}` representa un objeto y `[]` un arreglo.
