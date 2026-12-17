---
titulo: APIs REST y Web.Contents
orden: 10
busqueda:
  - API REST
  - HTTP
  - Web.Contents
  - Json.Document
plantilla: curso
---

## Explicación

Una API expone datos a través de una interfaz, a menudo HTTP y JSON. `Web.Contents` obtiene el contenido binario de una petición.

## Ejemplo [1] · Simular la respuesta JSON de una API

```powerquery
let Respuesta = Text.ToBinary("{""datos"":[{""id"":1,""importe"":100}]}"), J = Json.Document(Respuesta) in Table.FromRecords(J[datos])
```

Se usa una respuesta local reproducible en lugar de un servicio externo.

### Resultado

Una fila (1,100). No se realizó una petición HTTP.

## Para recordar

La descarga y el análisis de JSON son pasos distintos.
