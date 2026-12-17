---
titulo: MINIFS y MAXIFS
orden: 50
busqueda:
  - MINIFS y MAXIFS
  - obtener extremos de pedidos completados
plantilla: curso
---

## Explicación

Obtienen extremos entre las filas elegibles.

## Ejemplo [1] · Obtener extremos de pedidos completados

```excel probar
={MINIFS(Ventas!J2:J9,Ventas!H2:H9,"completed"),MAXIFS(Ventas!J2:J9,Ventas!H2:H9,"completed")}
```

### Resultado

200, 600.

## Para recordar

Verifica que existan coincidencias antes de interpretar un cero.
