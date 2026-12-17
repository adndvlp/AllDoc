---
titulo: Operadores
orden: 40
busqueda:
  - operadores M
  - igualdad
  - concatenar
plantilla: curso
---

## Explicación

M usa `=`, `<>`, `<`, `>`, `<=`, `>=`, `and`, `or`, `not`, operaciones aritméticas y `&` para concatenar.

## Ejemplo [1] · Comprobar un importe

```powerquery
(150 >= 100) and not (150 = 200)
```

Los paréntesis hacen explícitas las condiciones.

### Resultado

true.

## Para recordar

En M `=` compara; no uses `==`.
