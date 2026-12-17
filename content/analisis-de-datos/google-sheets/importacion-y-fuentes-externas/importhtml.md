---
titulo: IMPORTHTML
orden: 50
busqueda:
  - IMPORTHTML
  - extraer primera tabla
plantilla: curso
---

## Explicación

Extrae una tabla o lista HTML por índice.

## Ejemplo [1] · Extraer primera tabla

```excel
=IMPORTHTML("https://example.com/tabla","table",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Con una URL real accesible que contenga una tabla HTML con encabezado Producto y fila Mouse, devuelve ambas filas; la URL es ilustrativa.

## Para recordar

Las páginas renderizadas solo por JavaScript pueden no funcionar.
