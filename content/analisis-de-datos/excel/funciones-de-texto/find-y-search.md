---
titulo: FIND y SEARCH
orden: 70
busqueda:
  - ENCONTRAR
  - HALLAR
plantilla: curso
---

## Explicación

Devuelven la posición de una subcadena; FIND distingue mayúsculas y SEARCH no.

## Ejemplo [1] · Localizar arroba

```excel probar
=FIND("@",Leads!B2)
=SEARCH("ANA",Leads!B2)
```

Ambas producen error si no encuentran el texto.

### Resultado

4 y 1.

## Para recordar

Ambas producen error si no encuentran el texto.
