---
titulo: VLOOKUP
orden: 20
busqueda:
  - BUSCARV
  - búsqueda vertical
plantilla: curso
---

## Explicación

Busca en la primera columna de un rango y devuelve una columna a su derecha.

## Ejemplo [1] · Buscar nombre de cliente

```excel probar
=VLOOKUP("C3",Customers!A2:C6,2,FALSE)
```

FALSE exige coincidencia exacta.

### Resultado

Marta.

## Para recordar

FALSE exige coincidencia exacta.
