---
titulo: Condiciones IF e IIF
orden: 20
busqueda:
  - Formula y expresiones
  - Condiciones IF e IIF
  - Clasificar un pedido
plantilla: curso
---

## Explicación

IF THEN ELSEIF ELSE ENDIF permite elegir resultados; IIF expresa una condición y dos alternativas.

## Ejemplo [1] · Clasificar un pedido

1. Formula, campo segment V_String: IF [amount] >= 300 THEN "High" ELSEIF [amount] >= 150 THEN "Medium" ELSE "Low" ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

101 Low, 102 Medium, 103 High.

## Para recordar

Cada rama debe devolver un tipo compatible.
