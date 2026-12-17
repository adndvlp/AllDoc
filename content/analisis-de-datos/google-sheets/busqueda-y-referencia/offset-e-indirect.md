---
titulo: OFFSET e INDIRECT
orden: 100
busqueda:
  - OFFSET e INDIRECT
  - leer un importe dinámicamente
plantilla: curso
---

## Explicación

OFFSET desplaza una referencia; INDIRECT interpreta texto como dirección.

## Ejemplo [1] · Leer un importe dinámicamente

```excel probar
={OFFSET(Ventas!J2,1,0),INDIRECT("Ventas!J3")}
```

### Resultado

300, 300.

## Para recordar

Las referencias dinámicas pueden complicar mantenimiento.
