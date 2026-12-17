---
titulo: Criterios con operadores y comodines
orden: 70
busqueda:
  - Criterios con operadores y comodines
  - contar importes de al menos 300
plantilla: curso
---

## Explicación

Los criterios pueden combinar operadores, referencias, * para varios caracteres y ? para uno.

## Ejemplo [1] · Contar importes de al menos 300

```excel probar
=COUNTIF(Ventas!J2:J9,">="&300)
```

### Resultado

5\.

## Para recordar

Concatena el operador con la celda o valor.
