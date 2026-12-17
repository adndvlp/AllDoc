---
titulo: Conciliación y outliers
orden: 60
busqueda:
  - Calidad de datos y pruebas
  - Conciliación y outliers
  - Validar totales de líneas
plantilla: curso
---

## Explicación

Conciliar compara totales o claves entre fuentes; un outlier es una observación fuera de un criterio definido.

## Ejemplo [1] · Validar totales de líneas

1. Formula revenue en items; Summarize por order_id; Join con pedidos y Filter total_lineas distinto de amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

0 diferencias con los datos compartidos.

## Para recordar

No borres un outlier sin una regla de negocio.
