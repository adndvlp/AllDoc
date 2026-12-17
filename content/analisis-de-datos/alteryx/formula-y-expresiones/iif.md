---
titulo: IIF
orden: 80
busqueda:
  - Formula y expresiones
  - IIF
  - Crear bandera numérica
plantilla: curso
---

## Explicación

IIF recibe condición, valor si es verdadera y valor si es falsa.

## Ejemplo [1] · Crear bandera numérica

1. En pedidos, Formula crea flag Int32: IIF([status]="completed",1,0).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

101:1; 104:0; suma de las banderas=6.

## Para recordar

Úsala para alternativas sencillas.
