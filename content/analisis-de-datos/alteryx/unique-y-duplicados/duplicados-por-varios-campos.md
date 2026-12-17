---
titulo: Duplicados por varios campos
orden: 20
busqueda:
  - Unique y duplicados
  - Duplicados por varios campos
  - Deduplicar por canal
plantilla: curso
---

## Explicación

La clave puede ser una combinación de columnas.

## Ejemplo [1] · Deduplicar por canal

1. En leads normalizados ordena lead_id y aplica Unique por email_norm y source.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

U: 1,3,4,5,6; D: 2.

## Para recordar

Dos registros con el mismo email pueden ser eventos distintos si cambia source.
