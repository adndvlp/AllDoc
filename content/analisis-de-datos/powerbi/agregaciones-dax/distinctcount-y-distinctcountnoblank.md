---
titulo: DISTINCTCOUNT y DISTINCTCOUNTNOBLANK
orden: 50
busqueda:
  - distinctcount
  - clientes únicos
plantilla: curso
---

## Explicación

DISTINCTCOUNT cuenta valores diferentes incluyendo BLANK; DISTINCTCOUNTNOBLANK excluye el blanco.

## Ejemplo [1] · Contar compradores

```dax
Compradores = DISTINCTCOUNT(Pedidos[ClienteID])
Países conocidos = DISTINCTCOUNTNOBLANK(Clientes[Pais])
```

### Resultado

3 compradores; 2 países conocidos.

## Para recordar

No confundas pedidos con compradores distintos.
