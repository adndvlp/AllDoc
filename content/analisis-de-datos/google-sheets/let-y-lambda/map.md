---
titulo: MAP
orden: 40
busqueda:
  - MAP
  - calcular iva de tres montos
plantilla: curso
---

## Explicación

Aplica una LAMBDA a cada valor o combinación de valores de arrays alineados.

## Ejemplo [1] · Calcular IVA de tres montos

```excel probar
=MAP({100;200;300},LAMBDA(x,x*0.16))
```

### Resultado

16,32,48 en columna.

## Para recordar

Cada llamada devuelve un resultado escalar.
