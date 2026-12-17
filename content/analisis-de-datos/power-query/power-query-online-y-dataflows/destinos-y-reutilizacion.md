---
titulo: Destinos y reutilización
orden: 20
busqueda:
  - destino dataflow
  - lakehouse
  - reutilizar ETL
plantilla: curso
---

## Explicación

Un dataflow permite preparar tablas para consumo posterior, con destinos y conectores específicos de cada generación.

## Ejemplo [1] · Consumir una salida preparada

1. Publica el flujo de prueba del ejemplo anterior
2. En un consumidor autorizado conecta a la salida mediante el conector o destino correspondiente
3. Selecciona la tabla preparada

El consumidor utiliza datos ya transformados.

### Resultado

2 filas (1,100),(2,200) si el flujo se ejecutó correctamente.

## Para recordar

Verifica dónde quedan los datos y qué consumidor tiene acceso.

## Nota

Dataflow Gen1, Gen2 y Power Platform no tienen los mismos destinos ni requisitos.
