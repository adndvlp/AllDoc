---
titulo: Cohortes y retención
orden: 50
busqueda:
  - Métricas de negocio
  - Cohortes y retención
  - Retención de compradores
plantilla: curso
---

## Explicación

Una cohorte agrupa entidades por fecha de inicio; retención mide cuántas regresan en un periodo posterior.

## Ejemplo [1] · Retención de compradores

1. Filter completed → agrupa por cliente y mes, conserva una fila por combinación; identifica primer mes con Summarize Min y Join; cuenta clientes de agosto que aparecen en septiembre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Cohorte agosto: clientes 1 y 2; ninguno compra en septiembre; retención 0/2=0%.

## Para recordar

Cuenta clientes distintos, no transacciones.
