---
titulo: Combinar archivos de una carpeta
orden: 10
busqueda:
  - From Folder
  - Combine Files
  - importar carpeta
plantilla: curso
---

## Explicación

El conector de carpeta devuelve metadatos y contenido binario de archivos; Combine Files aplica una transformación común y anexa las salidas.

## Ejemplo [1] · Combinar dos archivos mensuales

1. Crea una carpeta de prueba solo con ene.csv y feb.csv; ambos tienen encabezado id,importe, seguido de 101,100 y 104,150 respectivamente
2. Inicio > Obtener datos > Carpeta, selecciona la ruta
3. Pulsa Combinar y transformar datos; revisa el delimitador y tipos

La transformación del archivo de ejemplo se aplica a los dos archivos.

### Resultado

2 filas con id e importe: (101,100),(104,150); puede incluirse el nombre de archivo.

## Para recordar

Los archivos deben compartir una estructura compatible o necesitar una normalización explícita.

## Nota

Requiere acceso al sistema de archivos y conector disponible.
