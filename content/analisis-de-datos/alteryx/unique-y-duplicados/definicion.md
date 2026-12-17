---
titulo: Unique y duplicados
orden: 10
busqueda:
  - Unique y duplicados
  - qué es
  - cómo usar unique y duplicados
plantilla: curso
---

## Explicación

Unique divide la primera aparición de cada clave (U) y sus repeticiones (D).

## Ejemplo [1] · Identificar emails repetidos

1. Normaliza email con LowerCase(Trim(...)), ordena por lead_id y aplica Unique por email_norm.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

U: 1,4,5; D: 2,3,6.

## Para recordar

Define qué campos constituyen un duplicado y qué fila conservar.
