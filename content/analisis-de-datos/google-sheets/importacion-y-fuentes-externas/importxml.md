---
titulo: IMPORTXML
orden: 60
busqueda:
  - IMPORTXML
  - extraer encabezados
plantilla: curso
---

## Explicación

Extrae contenido HTML/XML mediante XPath.

## Ejemplo [1] · Extraer encabezados

```excel
=IMPORTXML("https://example.com/","//h1")
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Si la página de ejemplo está accesible y conserva su encabezado habitual, devuelve Example Domain; el resultado externo puede cambiar.

## Para recordar

Depende de estructura y acceso al documento.
