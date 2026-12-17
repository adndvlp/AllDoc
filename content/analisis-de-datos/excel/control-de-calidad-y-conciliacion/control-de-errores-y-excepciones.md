---
titulo: Control de errores y excepciones
orden: 60
busqueda:
  - exception report
  - validar fórmulas
plantilla: curso
---

## Explicación

Separa filas problemáticas para revisión antes de corregirlas.

## Ejemplo [1] · Encontrar clientes sin compras

```excel
=FILTER(tCustomers[name],COUNTIF(tSales[customer_id],tCustomers[customer_id])=0,"Ninguno")
```

No reemplaces todos los errores por cero automáticamente. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Eva.

## Para recordar

No reemplaces todos los errores por cero automáticamente.

## Nota

FILTER requiere Excel moderno; alternativa: columna COUNTIF en Customers y filtro de ceros.
