---
titulo: Multi-Field Formula
orden: 70
busqueda:
  - Cálculos entre filas y ventanas
  - Multi-Field Formula
  - Redondear columnas
plantilla: curso
---

## Explicación

Aplica una expresión a varios campos seleccionados usando [_CurrentField_].

## Ejemplo [1] · Redondear columnas

1. Text Input a=1.234,b=2.345 como Double. Multi-Field Formula selecciona ambos, expresión Round([_CurrentField_],0.01).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

1.23 y 2.35.

## Para recordar

No equivale a Multi-Row Formula: recorre columnas, no filas vecinas.
