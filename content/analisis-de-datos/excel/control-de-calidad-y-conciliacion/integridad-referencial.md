---
titulo: Integridad referencial
orden: 30
busqueda:
  - foreign key
  - orphan
  - missing lookup
plantilla: curso
---

## Explicación

Comprueba que los identificadores de una tabla tengan correspondencia en el catálogo.

## Ejemplo [1] · Comprobar clientes

```excel
=SUMPRODUCT(--(COUNTIF(tCustomers[customer_id],tSales[customer_id])=0))
```

Una búsqueda no encontrada debe investigarse. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

0 pedidos con cliente desconocido.

## Para recordar

Una búsqueda no encontrada debe investigarse.
