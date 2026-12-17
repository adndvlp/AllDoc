---
titulo: Modelado analítico
orden: 10
busqueda:
  - Modelado analítico
  - Identificar granularidad
plantilla: curso
---

## Explicación

Modelar datos es organizar hechos y atributos para contestar preguntas de negocio sin ambigüedades.

## Ejemplo [1] · Identificar granularidad

```text
fct_orders: un pedido completado
dim_customers: un cliente
customer_revenue: un cliente
```

Modelar datos es organizar hechos y atributos para contestar preguntas de negocio sin ambigüedades.

### Resultado

Cuatro, cuatro y cuatro filas respectivamente; no mezclar granos sin decidir agregación.

## Para recordar

Declarar qué representa cada fila antes de elegir joins o métricas.
