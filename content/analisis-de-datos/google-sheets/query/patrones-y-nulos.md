---
titulo: Patrones y nulos
orden: 90
busqueda:
  - Patrones y nulos
  - encontrar clientes sin país
plantilla: curso
---

## Explicación

WHERE admite contains, starts with, ends with, matches, like e is null.

## Ejemplo [1] · Encontrar clientes sin país

```excel
=QUERY(Clientes!A1:E6,"select B where C is null",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Encabezado nombre y fila Diego.

## Para recordar

Las comparaciones de texto del lenguaje QUERY distinguen mayúsculas.
