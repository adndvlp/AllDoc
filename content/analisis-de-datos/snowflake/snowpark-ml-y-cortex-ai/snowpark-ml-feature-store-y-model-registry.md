---
titulo: Snowpark ML, Feature Store y Model Registry
orden: 20
busqueda:
  - Snowpark ML, Feature Store y Model Registry
  - planificar predicción de demanda
plantilla: curso
---

## Explicación

Snowpark ML permite desarrollar modelos; Feature Store organiza variables reutilizables y Model Registry registra versiones y metadatos de modelos.

## Ejemplo [1] · Planificar predicción de demanda

1. Prepara históricos de ventas suficientemente amplios, con corte temporal.
2. Crea features de ventas pasadas sin usar información futura.
3. Entrena y evalúa con un estimador compatible de snowflake-ml-python.
4. Registra modelo y métricas; comprueba inferencia sobre un lote de prueba.

### Resultado

Versión del modelo y predicciones evaluables; el pequeño dataset compartido no alcanza para entrenar un modelo útil.

## Para recordar

Separa entrenamiento y evaluación, evita fuga de información y registra versiones de datos/modelo.

## Nota

Requiere paquete snowflake-ml-python, datos adecuados y recursos/permisos.
