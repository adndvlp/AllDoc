---
titulo: Web, JSON y API
orden: 50
busqueda:
  - web connector
  - API REST
  - JSON
  - expand
plantilla: curso
---

## Explicación

El conector Web obtiene recursos HTTP; Power Query puede convertir listas y registros JSON en tablas.

## Ejemplo [1] · Expandir JSON local de prueba

1. Crea una consulta en blanco, Editor avanzado, pega `let Fuente = Json.Document("[{""id"":1,""ventas"":100},{""id"":2,""ventas"":200}]"), Tabla = Table.FromRecords(Fuente) in Tabla`.

### Resultado

Dos filas con id y ventas.

## Para recordar

Primero identifica estructura, autenticación y paginación.

## Nota

Una API real requiere endpoint, credenciales y paginación según su contrato; no incrustes secretos en M.
