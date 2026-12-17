---
titulo: Columnas
orden: 10
busqueda:
  - elegir columnas
  - seleccionar
  - eliminar
plantilla: curso
---

## Explicación

Las transformaciones de columnas cambian qué campos se conservan y cómo se llaman.

## Ejemplo [1] · Conservar solo identificador e importe

```powerquery
Table.SelectColumns(Pedidos, {"id", "importe"})
```

Inicio > Elegir columnas.

### Resultado

7 filas, únicamente id e importe.

## Para recordar

Seleccionar columnas no es filtrar filas.
