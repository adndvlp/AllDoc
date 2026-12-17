---
titulo: CALCULATETABLE
orden: 30
busqueda:
  - calculatetable
  - tabla filtrada
plantilla: curso
---

## Explicación

Modifica contexto al devolver una tabla, no una cifra.

## Ejemplo [1] · Contar filas de una tabla filtrada

```dax
Completados tabla = COUNTROWS(CALCULATETABLE(Pedidos, Pedidos[Estado] = "completed"))
```

### Resultado

7\.

## Para recordar

Para usar en medida necesita otra operación que devuelva un escalar.
