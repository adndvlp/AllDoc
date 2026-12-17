---
titulo: Relaciones del modelo frente a Merge
orden: 30
busqueda:
  - relaciones Power BI
  - Merge vs relationship
plantilla: curso
---

## Explicación

Merge materializa campos en una consulta; una relación del modelo conecta tablas cargadas para el análisis.

## Ejemplo [1] · Crear una relación de clientes a pedidos

1. Carga Pedidos y Clientes sin expandirlos
2. En la vista Modelo de Power BI Desktop relaciona Clientes[cliente] con Pedidos[cliente]
3. Comprueba cardinalidad 1 a muchos y dirección de filtro adecuada

El modelo conserva dos tablas y una relación, no una nueva tabla combinada.

### Resultado

Clientes mantiene 4 filas y Pedidos 7; una relación 1:* conecta ambas claves.

## Para recordar

No aplanes todas las dimensiones sin necesidad; preserva la granularidad de hechos.
