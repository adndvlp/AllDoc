---
titulo: LLMs, prompting e inferencia
orden: 20
busqueda:
  - LLM
  - prompt
  - temperature
  - max tokens
plantilla: curso
---

## Explicación

Un LLM genera texto condicionado por un prompt. Los parámetros de inferencia afectan comportamiento, longitud y costos.

## Ejemplo [1] · Solicitar un resumen controlado

1. Usa un endpoint de modelo autorizado en la interfaz de prueba.
2. Envía: «Resume en una oración: completed=6, cancelled=2».
3. Comprueba que mantenga ambos conteos.

### Resultado

Texto de salida variable; el criterio de éxito es preservar 6 completados y 2 cancelados.

## Para recordar

No incluyas secretos ni datos no autorizados en prompts.
