---
titulo: Agentes y tool calling
orden: 60
busqueda:
  - agent
  - tool calling
  - workflow
  - function calling
plantilla: curso
---

## Explicación

Un agente puede invocar herramientas autorizadas para obtener datos o ejecutar acciones, bajo reglas de control. Tool calling estructura las solicitudes a funciones externas.

## Ejemplo [1] · Diseñar una herramienta de consulta de ventas

1. Expón una función de solo lectura con parámetro de estado validado.
2. Permite al agente consultarla para responder sobre pedidos.
3. Rechaza argumentos ajenos a la lista admitida.

### Resultado

Para completed se obtiene 6; una solicitud inválida no ejecuta SQL arbitrario.

## Para recordar

Valida argumentos y permisos antes de ejecutar una acción.
