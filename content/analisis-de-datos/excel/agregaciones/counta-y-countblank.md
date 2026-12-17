---
titulo: COUNTA y COUNTBLANK
orden: 50
busqueda:
  - CONTARA
  - CONTAR.BLANCO
plantilla: curso
---

## Explicación

COUNTA cuenta celdas no vacías; COUNTBLANK cuenta vacías y resultados de fórmula de texto vacío.

## Ejemplo [1] · Contar países registrados

```excel probar
=COUNTA(Customers!C2:C6)
=COUNTBLANK(Customers!C2:C6)
```

Una fórmula que devuelve "" puede contarse en ambas.

### Resultado

4 y 1.

## Para recordar

Una fórmula que devuelve "" puede contarse en ambas.
