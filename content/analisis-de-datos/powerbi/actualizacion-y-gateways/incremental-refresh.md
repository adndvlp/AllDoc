---
titulo: Incremental Refresh
orden: 50
busqueda:
  - incremental refresh
  - partitions
  - rangestart rangeend
plantilla: curso
---

## Explicación

Divide la actualización por ventanas de tiempo usando parámetros RangeStart y RangeEnd; conserva histórico y actualiza periodos recientes según política.

## Ejemplo [1] · Configurar política temporal

1. Usa tabla de prueba con FechaHora DateTime y origen plegable.
2. Crea parámetros DateTime RangeStart/RangeEnd; filtra rango semiabierto.
3. Configura política y publica en entorno compatible.

### Resultado

Después de actualización inicial en Service se crean particiones conforme a política; no es una ejecución comprobada aquí.

## Para recordar

Filtra >= RangeStart y < RangeEnd para evitar solapamientos.
