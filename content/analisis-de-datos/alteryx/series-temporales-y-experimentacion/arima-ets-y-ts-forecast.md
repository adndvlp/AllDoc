---
titulo: ARIMA, ETS y TS Forecast
orden: 20
busqueda:
  - Series temporales y experimentación
  - ARIMA, ETS y TS Forecast
  - Pronosticar próximos meses
plantilla: curso
---

## Explicación

ARIMA modela dependencias temporales; ETS usa suavizamiento de componentes; TS Forecast genera predicciones desde un modelo compatible.

## Ejemplo [1] · Pronosticar próximos meses

1. Entrena ETS o ARIMA con serie_mensual, frecuencia mensual, después TS Forecast con horizonte 3.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Tres periodos futuros enero-marzo 2026 con pronósticos; valores dependen del modelo.

## Para recordar

No confundas ajuste histórico con pronóstico validado.

## Nota

Requiere herramientas Time Series.
