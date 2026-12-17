---
titulo: Forecast y anomalías
orden: 40
busqueda:
  - forecast
  - anomaly detection
plantilla: curso
---

## Explicación

Los pronósticos extrapolan series temporales; la detección de anomalías señala valores inesperados según patrones.

## Ejemplo [1] · Preparar serie para pronóstico

1. Crea tabla calculada `Serie = ADDCOLUMNS(GENERATESERIES(0,23,1), "Mes", EDATE(DATE(2024,1,1),[Value]), "VentasSimuladas", 100 + 5*[Value] + IF(MOD([Value],6)=0,20,0))`; crea línea temporal continua de Mes y VentasSimuladas.
2. En Analytics prueba Forecast o Anomalies si están habilitados.

### Resultado

Se muestra proyección con intervalo o marcas de anomalía según serie; los valores concretos dependen de configuración y algoritmo.

## Para recordar

Requieren series suficientes y visuales compatibles.

## Nota

No uses los cuatro meses de actividad del dataset compartido para inferir tendencias confiables.
