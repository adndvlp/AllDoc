---
titulo: Elegir Dynamic Tables, Streams o Tasks
orden: 40
busqueda:
  - Elegir Dynamic Tables, Streams o Tasks
  - diseñar un pipeline de reporting
plantilla: curso
---

## Explicación

Dynamic Tables sirven para resultados declarativos; Streams y Tasks permiten controlar cambios, procedimientos, MERGE y efectos laterales.

## Ejemplo [1] · Diseñar un pipeline de reporting

1. Usa una dynamic table para totales de ventas declarativos.
2. Usa stream + task para una dimensión SCD2 que requiere cerrar intervalos y abrir versiones.
3. Comprueba frescura, duplicados y consumo de ambos.

### Resultado

Dos patrones con mecanismos de actualización distintos.

## Para recordar

Elige según control, SQL compatible, latencia y costo.
