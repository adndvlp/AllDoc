---
titulo: Cambios de esquema y mantenimiento
orden: 10
busqueda:
  - schema drift
  - cambio de esquema
  - error refresh
plantilla: curso
---

## Explicación

Un cambio de esquema ocurre cuando un origen añade, elimina, renombra o cambia el tipo de una columna. Puede romper pasos posteriores.

## Ejemplo [1] · Comprobar columnas requeridas

```powerquery
Table.HasColumns(Pedidos,{"id","importe","estado"})
```

La validación comprueba nombres, no tipos ni valores.

### Resultado

true.

## Para recordar

Distingue campos obligatorios de opcionales.
