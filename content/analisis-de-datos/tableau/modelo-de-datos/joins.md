---
titulo: Joins
orden: 60
busqueda:
  - inner join
  - left join
  - right join
  - full outer join
plantilla: curso
---

## Explicación

Un join combina columnas de filas compatibles mediante claves y un tipo explícito de unión.

## Ejemplo [1] · Conservar todos los clientes

En una nueva fuente coloca clientes como tabla física izquierda y ventas como derecha, Left Join por ClienteID.

### Resultado

9 filas físicas: 8 líneas de venta y una fila sin venta para C05.

## Para recordar

Un join puede repetir filas o excluir registros.
