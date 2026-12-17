---
titulo: Reference y Duplicate
orden: 20
busqueda:
  - referencia
  - duplicar
plantilla: curso
---

## Explicación

Reference parte del resultado de otra consulta; Duplicate copia sus pasos existentes.

## Ejemplo [1] · Comparar dependencia

1. Crea referencia R y duplicado D de Sucios.
2. En Sucios filtra Id=1.
3. Inspecciona R y D antes de deshacer el cambio.

### Resultado

R tiene una fila; D mantiene cinco.

## Para recordar

Cambios en la consulta base afectan referencias, no copias independientes de sus pasos.
