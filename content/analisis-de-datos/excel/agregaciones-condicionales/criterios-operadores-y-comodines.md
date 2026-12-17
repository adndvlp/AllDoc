---
titulo: Criterios, operadores y comodines
orden: 80
busqueda:
  - ">="
  - "*"
  - "?"
  - tilde
  - criterio variable
plantilla: curso
---

## Explicación

Los criterios pueden contener comparaciones y patrones de texto.

## Ejemplo [1] · Contar importes altos

```excel probar
=COUNTIF(tSales[amount],">="&300)
```

Concatena el operador y la referencia con &; ~ escapa comodines.

### Resultado

4\.

## Ejemplo [2] · Contar correos con ana

```excel probar
=COUNTIF(tLeads[email],"ana*")
```

Concatena el operador y la referencia con &; ~ escapa comodines.

### Resultado

3\.

## Para recordar

Concatena el operador y la referencia con &; ~ escapa comodines.
