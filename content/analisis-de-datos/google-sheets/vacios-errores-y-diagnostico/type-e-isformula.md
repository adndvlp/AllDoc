---
titulo: TYPE e ISFORMULA
orden: 80
busqueda:
  - TYPE e ISFORMULA
  - inspeccionar el importe
plantilla: curso
---

## Explicación

TYPE devuelve un código del tipo de dato; ISFORMULA comprueba si una celda contiene una fórmula.

## Ejemplo [1] · Inspeccionar el importe

```excel probar
={TYPE(Ventas!J2),ISFORMULA(Ventas!J2)}
```

### Resultado

1, TRUE.

## Para recordar

TYPE de número es 1; de texto es 2.
