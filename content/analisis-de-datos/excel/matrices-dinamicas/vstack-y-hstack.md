---
titulo: VSTACK y HSTACK
orden: 100
busqueda:
  - apilarv
  - apilarh
  - unir matrices
plantilla: curso
---

## Explicación

Apilan matrices vertical u horizontalmente.

## Ejemplo [1] · Combinar listas

```excel probar
=VSTACK(Customers!B2:B3,Customers!B4:B5)
```

Las dimensiones incompatibles pueden rellenarse con #N/A.

### Resultado

Ana, Luis, Marta, Leo.

## Ejemplo [2] · Unir id y nombre

```excel probar
=HSTACK(Customers!A2:A3,Customers!B2:B3)
```

Las dimensiones incompatibles pueden rellenarse con #N/A.

### Resultado

Dos filas: C1,Ana y C2,Luis.

## Para recordar

Las dimensiones incompatibles pueden rellenarse con #N/A.

## Nota

Microsoft 365 / Excel 2024.
