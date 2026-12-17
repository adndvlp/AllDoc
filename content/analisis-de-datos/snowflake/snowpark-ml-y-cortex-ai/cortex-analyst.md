---
titulo: Cortex Analyst
orden: 40
busqueda:
  - Cortex Analyst
  - consultar ventas de febrero
plantilla: curso
---

## Explicación

Cortex Analyst traduce preguntas de negocio a SQL usando definiciones semánticas y metadatos.

## Ejemplo [1] · Consultar ventas de febrero

1. Configura una semantic view de ventas validada.
2. En la interfaz de pruebas de Analyst pregunta «¿Cuánto vendimos en febrero de 2026 en pedidos completados?».
3. Inspecciona y ejecuta el SQL generado si es autorizado.
4. Compara con la consulta mensual de Fechas.

### Resultado

El resultado correcto es 600; cualquier resultado distinto requiere investigar la definición o SQL generado.

## Para recordar

Valida SQL y métricas; no confíes en una respuesta solo por estar redactada con seguridad.

## Nota

Requiere Cortex Analyst y modelo/vista semántica configurados.
