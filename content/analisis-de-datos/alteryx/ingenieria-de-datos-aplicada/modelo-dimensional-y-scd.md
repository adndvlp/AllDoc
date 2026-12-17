---
titulo: Modelo dimensional y SCD
orden: 50
busqueda:
  - Ingeniería de datos aplicada
  - Modelo dimensional y SCD
  - Conservar historial de región
plantilla: curso
---

## Explicación

Hechos almacenan eventos; dimensiones describen entidades; SCD gestiona cambios de atributos con o sin historial.

## Ejemplo [1] · Conservar historial de región

1. Text Input dimensión id=1,country=Mexico,from=2026-01-01,to=Null; cambio a Spain efectivo 2026-10-01. Cierra vigencia anterior al 2026-10-01 y añade nueva fila con fecha inicial 2026-10-01.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

2 versiones con intervalos sin solapamiento usando fin exclusivo.

## Para recordar

Tipo 1 sobrescribe; tipo 2 conserva versiones con vigencia.

## Nota

Ejemplo conceptual reproducible con Formula y Union; un destino real requiere estrategia transaccional.
