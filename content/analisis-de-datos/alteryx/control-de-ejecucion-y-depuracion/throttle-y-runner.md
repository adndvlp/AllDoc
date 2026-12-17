---
titulo: Throttle y Runner
orden: 50
busqueda:
  - Control de ejecución y depuración
  - Throttle y Runner
  - Limitar un lote
plantilla: curso
---

## Explicación

Throttle limita flujo de registros; Runner invoca otro workflow cuando está disponible.

## Ejemplo [1] · Limitar un lote

1. Text Input con 20 filas; Throttle a 5 registros/segundo; Browse.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Las 20 filas pasan con velocidad limitada; tiempo exacto variable.

## Para recordar

Limitar velocidad no asegura éxito de un servicio externo.
