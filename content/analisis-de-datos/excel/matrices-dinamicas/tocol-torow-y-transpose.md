---
titulo: TOCOL, TOROW y TRANSPOSE
orden: 110
busqueda:
  - reshape
  - transponer fórmula
plantilla: curso
---

## Explicación

Convierten una matriz en columna, fila o transponen sus ejes.

## Ejemplo [1] · Aplanar dos filas

```excel probar
=TOCOL(Sales!E2:F3)
=TRANSPOSE(Sales!E2:F3)
```

TOCOL recorre por filas de forma predeterminada.

### Resultado

TOCOL: 2,100,1,300; TRANSPOSE: filas (2,1) y (100,300).

## Para recordar

TOCOL recorre por filas de forma predeterminada.

## Nota

TOCOL y TOROW requieren Microsoft 365 / Excel 2024; TRANSPOSE existe también en versiones antiguas (puede requerir fórmula matricial clásica).
