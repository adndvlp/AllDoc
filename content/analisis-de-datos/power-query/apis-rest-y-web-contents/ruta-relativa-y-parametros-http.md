---
titulo: Ruta relativa y parámetros HTTP
orden: 20
busqueda:
  - RelativePath
  - Query
  - query string
  - URL dinámica
plantilla: curso
---

## Explicación

Las opciones `RelativePath` y `Query` de Web.Contents separan la URL base de la ruta y los parámetros.

## Ejemplo [1] · Preparar una URL de petición

```powerquery
Uri.BuildQueryString([pagina="2", limite="100"])
```

En una petición real se pueden pasar esos campos mediante Query=[pagina="2", limite="100"] a Web.Contents, junto con RelativePath.

### Resultado

Texto de consulta equivalente a pagina=2&limite=100; el orden de parámetros no cambia su significado.

## Para recordar

Usa parámetros de URL en vez de concatenarlos sin codificación.

## Nota

No se requiere una API para este ejemplo. En una petición real, verifica endpoint, autenticación y límites del proveedor.
