---
titulo: Validación personalizada
orden: 40
busqueda:
  - custom validation
  - id único
plantilla: curso
---

## Explicación

Una fórmula TRUE/FALSE decide si se permite una entrada.

## Ejemplo [1] · Evitar id duplicado

En copia de Sales selecciona A2:A9 con A2 activa; Validación > Personalizada: =COUNTIF($A$2:$A$9,A2)=1; activa Detener e intenta cambiar A3 a 101. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Se rechaza la duplicación introducida manualmente.

## Para recordar

Usa referencias relativas para evaluar cada celda.
