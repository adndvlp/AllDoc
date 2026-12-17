---
titulo: JSON y XML
orden: 50
busqueda:
  - JSON
  - XML
  - Json.Document
  - Xml.Tables
plantilla: curso
---

## Explicación

Los conectores de documentos estructurados conservan listas, registros o tablas que se pueden expandir.

## Ejemplo [1] · Leer un documento JSON pequeño

```powerquery
Json.Document("[{""id"":1},{""id"":2}]")
```

Las comillas dobles internas se escapan duplicándolas en M.

### Resultado

Lista de 2 registros: [id=1] y [id=2].

## Para recordar

Una estructura anidada puede necesitar más de una expansión.
