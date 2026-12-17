---
titulo: Conversión y retención
orden: 90
busqueda:
  - conversion
  - retention
  - cohort
plantilla: curso
---

## Explicación

Conversión mide una transición entre etapas; retención mide la continuidad de una cohorte entre periodos.

## Ejemplo [1] · Retención de enero a febrero

En Scratch A2:A3 registra C1,C2 (clientes con pedidos completados en enero); B2:B4 registra C3,C2,C1 (febrero); en C2 usa =COUNTIF($B$2:$B$4,A2)>0 y copia a C3; en D2 usa =COUNTIF(C2:C3,TRUE)/COUNTA(A2:A3). Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

2 de 2 clientes de enero repiten: 100%.

## Para recordar

Usa la misma población y una definición de actividad consistente.
