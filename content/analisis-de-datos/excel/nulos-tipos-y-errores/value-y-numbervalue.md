---
titulo: VALUE y NUMBERVALUE
orden: 70
busqueda:
  - VALOR
  - VALOR.NUMERO
  - texto a número
plantilla: curso
---

## Explicación

Convierten texto numérico en número; NUMBERVALUE permite indicar los separadores explícitamente.

## Ejemplo [1] · Convertir importe

```excel probar
=NUMBERVALUE("1.200,50",",",".")
```

No conviertas identificadores que necesitan ceros iniciales.

### Resultado

1200.5.

## Para recordar

No conviertas identificadores que necesitan ceros iniciales.
