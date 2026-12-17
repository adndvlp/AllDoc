---
titulo: AUTO CDC y snapshots
orden: 50
busqueda:
  - AUTO CDC
  - APPLY CHANGES
  - SCD2
  - snapshots
plantilla: curso
---

## Explicación

AUTO CDC aplica cambios ordenados por clave y secuencia; puede mantener SCD1 o SCD2. AUTO CDC FROM SNAPSHOT compara snapshots en la API compatible.

## Ejemplo [1] · Actualizar una dimensión con eventos fuera de orden

1. Configura una streaming table destino y un origen con customer_id, país, secuencia y operación.
2. Define un flujo AUTO CDC con KEYS(customer_id) y SEQUENCE BY secuencia; usa SCD Type 2 si necesitas historial.
3. Envía secuencias 2 y 1 para el mismo cliente.

### Resultado

El historial se construye según la secuencia de negocio, no según el orden de llegada.

## Para recordar

No ordenes cambios por hora de llegada si existe una secuencia fiable de origen.

## Nota

Requiere Lakeflow compatible con AUTO CDC; consulta la referencia SQL/Python para la configuración concreta.
