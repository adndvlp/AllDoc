---
titulo: IMPORTDATA
orden: 40
busqueda:
  - IMPORTDATA
  - leer csv publicado
plantilla: curso
---

## Explicación

Lee datos CSV o TSV de una URL accesible por Sheets.

## Ejemplo [1] · Leer CSV publicado

```excel
=IMPORTDATA("https://example.com/datos.csv")
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Si sustituyes la URL ilustrativa por una URL pública que sirva id,importe seguido de 101,200, aparecerán esas dos filas. La URL de ejemplo no es una fuente de datos real.

## Para recordar

No funciona con archivos locales ni con cualquier autenticación privada.
