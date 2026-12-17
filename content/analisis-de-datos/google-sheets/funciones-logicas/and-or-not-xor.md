---
titulo: AND OR NOT XOR
orden: 50
busqueda:
  - AND OR NOT XOR
  - comprobar dos requisitos
plantilla: curso
---

## Explicación

AND requiere todas, OR alguna, NOT invierte, XOR indica paridad impar de condiciones verdaderas.

## Ejemplo [1] · Comprobar dos requisitos

```excel probar
=AND(Ventas!H2="completed",Ventas!J2>=200)
```

### Resultado

TRUE.

## Para recordar

Combina condiciones antes de IF.
