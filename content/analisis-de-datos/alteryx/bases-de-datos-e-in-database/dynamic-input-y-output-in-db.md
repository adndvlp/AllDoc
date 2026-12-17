---
titulo: Dynamic Input y Output In-DB
orden: 70
busqueda:
  - Bases de datos e In-Database
  - Dynamic Input y Output In-DB
  - Inspeccionar SQL generado
plantilla: curso
---

## Explicación

Dynamic Input In-DB crea flujo a partir de información de conexión/consulta; Dynamic Output In-DB devuelve datos de conexión o SQL asociado.

## Ejemplo [1] · Inspeccionar SQL generado

1. Connect In-DB pedidos → Filter In-DB completed → Dynamic Output In-DB, elige campo de consulta SQL.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Se devuelve texto de la consulta construida, que incorpora el filtro.

## Para recordar

Dynamic Output In-DB no es un escritor de tablas.

## Nota

No expongas cadenas de conexión sensibles.
