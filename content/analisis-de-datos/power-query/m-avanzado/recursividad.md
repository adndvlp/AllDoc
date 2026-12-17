---
titulo: Recursividad
orden: 50
busqueda:
  - recursion
  - "@"
  - función recursiva
plantilla: curso
---

## Explicación

Una función recursiva se llama a sí misma; `@` permite referenciarse desde su definición.

## Ejemplo [1] · Sumar enteros hasta cuatro

```powerquery
let F = (n as number) as number => if n <= 0 then 0 else n + @F(n-1) in F(4)
```

El caso base detiene las llamadas en cero.

### Resultado

10\.

## Para recordar

Incluye un caso base y evita recursión innecesaria sobre grandes volúmenes.
