---
titulo: Mapas y Azure Maps
orden: 40
busqueda:
  - Azure Maps
  - geocoding
  - mapa
plantilla: curso
---

## Explicación

Los visuales geográficos sitúan entidades mediante coordenadas o ubicaciones geocodificadas.

## Ejemplo [1] · Mostrar ventas por ciudad

1. Configura Ciudad como categoría Ciudad y Pais como País o región.
2. Crea Azure Maps con ubicación Ciudad y contexto de país, tamaño Ventas; excluye ciudades vacías.

### Resultado

Se representan Ciudad de Mexico 520, Guadalajara 300 y Madrid 280 si el geocodificador reconoce las etiquetas.

## Para recordar

Añade país o coordenadas para resolver ciudades ambiguas.

## Nota

Azure Maps requiere configuración del tenant, conectividad y disponibilidad regional; revisa privacidad de datos enviados al mapa.
