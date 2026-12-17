---
titulo: Openflow
orden: 70
busqueda:
  - Openflow
  - validar un flujo de ingesta
plantilla: curso
---

## Explicación

Openflow integra fuentes, conectores y flujos de datos administrados según despliegue y conectores disponibles.

## Ejemplo [1] · Validar un flujo de ingesta

1. Provisiona un runtime Openflow de prueba compatible.
2. Configura un conector autorizado a una fuente sintética y una tabla destino.
3. Inicia el flujo, verifica dos registros conocidos y revisa errores.
4. Detén el flujo y runtime cuando termines.

### Resultado

Los registros de prueba llegan al destino; el estado y retraso se observan en la interfaz.

## Para recordar

La ingesta tiene su propio estado, permisos y manejo de errores, separado de la consulta final.

## Nota

Requiere infraestructura y conectores compatibles.
