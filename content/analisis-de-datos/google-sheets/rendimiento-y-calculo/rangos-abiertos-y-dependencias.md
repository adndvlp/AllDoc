---
titulo: Rangos abiertos y dependencias
orden: 20
busqueda:
  - Rangos abiertos y dependencias
  - reutilizar total
plantilla: curso
---

## Explicación

Referencias de columna completa pueden procesar muchas celdas; cadenas largas introducen dependencias.

## Ejemplo [1] · Reutilizar total

```excel probar
=LET(total,SUM(Ventas!J2:J9),total*0.1+total*0.05)
```

### Resultado

360; el total se define una sola vez.

## Para recordar

Acota rangos cuando su tamaño sea conocido; considera crecimiento futuro.
