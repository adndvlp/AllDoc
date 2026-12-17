---
titulo: Schema drift y data contracts
orden: 40
busqueda:
  - Ingeniería de datos aplicada
  - Schema drift y data contracts
  - Detectar columna perdida
plantilla: curso
---

## Explicación

Schema drift es cambio de estructura; un contrato define campos, tipos y restricciones esperados.

## Ejemplo [1] · Detectar columna perdida

1. Field Info de pedidos y Field Info de una copia sin status; Join por nombre de campo, inspecciona L del esquema esperado.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

status aparece como campo faltante.

## Para recordar

Detecta y reporta incompatibilidades antes de cargar.
