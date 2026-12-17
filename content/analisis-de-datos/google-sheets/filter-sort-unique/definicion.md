---
titulo: FILTER SORT UNIQUE
orden: 10
busqueda:
  - FILTER SORT UNIQUE
  - mostrar importes completados
plantilla: curso
---

## Explicación

Generan tablas derivadas que se actualizan cuando cambia el origen.

## Ejemplo [1] · Mostrar importes completados

```excel probar
=FILTER(Ventas!J2:J9,Ventas!H2:H9="completed")
```

### Resultado

200,300,600,300,400,200 en columna.

## Para recordar

No alteran el rango fuente.
