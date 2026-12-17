---
titulo: UNIQUE
orden: 30
busqueda:
  - UNICOS
  - distinct
plantilla: curso
---

## Explicación

Devuelve valores o filas distintos; permite obtener los que aparecen exactamente una vez.

## Ejemplo [1] · Clientes con pedidos

```excel probar
=UNIQUE(tSales[customer_id])
```

No elimina registros de origen.

### Resultado

C1, C2, C3, C4 en cuatro filas.

## Para recordar

No elimina registros de origen.
