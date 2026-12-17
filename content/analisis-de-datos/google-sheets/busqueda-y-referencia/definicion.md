---
titulo: Búsqueda y referencia
orden: 10
busqueda:
  - Búsqueda y referencia
  - buscar nombre por id
plantilla: curso
---

## Explicación

Recupera información de otra tabla usando una clave, como un JOIN de consulta.

## Ejemplo [1] · Buscar nombre por ID

```excel probar
=XLOOKUP(2,Clientes!A2:A6,Clientes!B2:B6,"No existe")
```

### Resultado

Luis.

## Para recordar

Verifica unicidad y tipo de clave.
