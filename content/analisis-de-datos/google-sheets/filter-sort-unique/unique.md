---
titulo: UNIQUE
orden: 50
busqueda:
  - UNIQUE
  - listar estados únicos
plantilla: curso
---

## Explicación

Elimina filas duplicadas en el resultado; con varios campos considera la fila completa.

## Ejemplo [1] · Listar estados únicos

```excel probar
=UNIQUE(Ventas!H2:H9)
```

### Resultado

completed, cancelled en ese orden.

## Para recordar

No altera el origen; elimina espacios inconsistentes antes si procede.
