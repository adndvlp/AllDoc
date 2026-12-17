---
titulo: Genie y validación de preguntas
orden: 60
busqueda:
  - Genie
  - natural language
  - space
  - benchmarks
plantilla: curso
---

## Explicación

Genie permite consultar datos mediante lenguaje natural usando activos e instrucciones del espacio. Las respuestas deben validarse contra las definiciones de negocio y SQL.

## Ejemplo [1] · Preguntar por ventas reales

1. Crea un espacio Genie de prueba con orders.
2. Define ventas como SUM(amount) solo para status completed.
3. Pregunta cuánto se vendió y compara la consulta generada con el SQL de referencia.

### Resultado

El resultado de referencia es 950; si difiere, corrige instrucciones o lógica.

## Para recordar

Una respuesta generada no sustituye la comprobación del resultado.
