---
titulo: "Geoespacial: GEOMETRY, GEOGRAPHY, ST y H3"
orden: 20
busqueda:
  - geometry
  - geography
  - ST_
  - H3
  - SRID
plantilla: curso
---

## Explicación

GEOMETRY modela coordenadas planas según referencia espacial; GEOGRAPHY representa coordenadas geográficas en entornos compatibles. H3 indexa el espacio en celdas jerárquicas.

## Ejemplo [1] · Obtener el índice H3 de un punto

```sql
SELECT h3_longlatash3(-99.1332,19.4326,8) AS celda;
```

### Resultado

Un entero H3 de resolución 8 para esas coordenadas.

## Para recordar

No interpretes grados como metros.

## Nota

Verifica disponibilidad de H3 y de los tipos GEOMETRY/GEOGRAPHY por separado; longitud va antes de latitud.
