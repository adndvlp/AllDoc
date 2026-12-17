---
titulo: State stores y estado personalizado
orden: 50
busqueda:
  - State stores y estado personalizado
  - diseñar un contador persistente por clave
  - estado y operacion streaming
plantilla: curso
---

## Explicación

State stores mantienen datos por clave. `StatefulProcessor` con `transformWithStateInPandas()` implementa lógica de estado personalizada con ciclo de vida, temporizadores y estado tipado.

## Ejemplo [1] · Diseñar un contador persistente por clave

1. definir una clase StatefulProcessor con init, handleInputRows y close
2. registrar un ValueState por cliente
3. sumar filas recibidas y emitir el total
4. llamar grouped.transformWithStateInPandas con esquema de salida, modo de salida y modo de tiempo
5. iniciar con checkpoint exclusivo.

### Resultado

Si el cliente 1 recibe dos eventos en el primer lote y uno en el siguiente, el contador persistente debe avanzar de 2 a 3, incluso tras una recuperación compatible.

## Para recordar

En Spark 4.x, usa la API de estado compatible con tu versión; requiere pandas/PyArrow para la variante pandas.

## Nota

Ejemplo conceptual: la implementación completa y la firma están en la referencia oficial de transformWithStateInPandas; no es un snippet ejecutable por sí solo.
