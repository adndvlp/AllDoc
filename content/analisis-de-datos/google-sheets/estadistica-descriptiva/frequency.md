---
titulo: FREQUENCY
orden: 70
busqueda:
  - FREQUENCY
  - distribuir importes
plantilla: curso
---

## Explicación

Cuenta observaciones por límites superiores de intervalos y agrega un intervalo final.

## Ejemplo [1] · Distribuir importes

```excel probar
=FREQUENCY(Ventas!J2:J9,{200;400})
```

### Resultado

3,4,1 en columna: hasta 200, entre 200 y 400, más de 400.

## Para recordar

Devuelve una fila más que el número de límites.
