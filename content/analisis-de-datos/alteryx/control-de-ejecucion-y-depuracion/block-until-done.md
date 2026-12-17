---
titulo: Block Until Done
orden: 20
busqueda:
  - Control de ejecución y depuración
  - Block Until Done
  - Escribir y luego leer
plantilla: curso
---

## Explicación

Entrega datos por sus anchors numerados en secuencia para controlar etapas posteriores dentro de sus límites.

## Ejemplo [1] · Escribir y luego leer

1. Conecta un flujo pequeño a Block Until Done; salida 1 a Output Data de prueba y salida 2 a una etapa que depende de esa escritura; valida en mensajes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

La primera salida se procesa antes de la segunda según el comportamiento documentado del motor.

## Para recordar

No es un orquestador universal de ramas independientes.

## Nota

Consulta restricciones con AMP y herramientas downstream.
