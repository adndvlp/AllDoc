---
titulo: Validación y registros rechazados
orden: 40
busqueda:
  - Calidad de datos y pruebas
  - Validación y registros rechazados
  - Validar montos
plantilla: curso
---

## Explicación

Filter separa filas válidas e inválidas usando reglas explícitas.

## Ejemplo [1] · Validar montos

1. Text Input amount=100,-10,Null. Filter NOT IsNull([amount]) AND [amount]>=0.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

T:100; F:-10 y Null.

## Para recordar

Conserva motivos de rechazo para corregir el origen.
