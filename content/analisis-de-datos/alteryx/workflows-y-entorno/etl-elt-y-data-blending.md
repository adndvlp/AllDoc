---
titulo: ETL, ELT y data blending
orden: 40
busqueda:
  - Workflows y entorno
  - ETL, ELT y data blending
  - Preparar ventas
plantilla: curso
---

## Explicación

ETL transforma antes de cargar al destino; ELT carga primero y transforma allí. Data blending integra fuentes.

## Ejemplo [1] · Preparar ventas

1. Conecta pedidos a Filter para completed y Summarize para sumar amount; después Output Data a un CSV.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

El CSV contiene una fila con 1500 de ventas completadas.

## Para recordar

El lugar del procesamiento distingue ETL de ELT.
