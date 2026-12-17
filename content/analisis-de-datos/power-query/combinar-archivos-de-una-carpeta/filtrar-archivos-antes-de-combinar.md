---
titulo: Filtrar archivos antes de combinar
orden: 20
busqueda:
  - Folder.Files
  - Extension
  - archivos ocultos
plantilla: curso
---

## Explicación

Se pueden filtrar extensión, nombre, ruta y atributos antes de leer el contenido.

## Ejemplo [1] · Seleccionar solo CSV de prueba

1. En la carpeta del ejemplo anterior añade notas.txt con cualquier texto
2. Elige Carpeta > Transformar datos
3. Filtra Extension a .csv antes de combinar Content

El archivo ajeno queda fuera de la transformación.

### Resultado

Dos archivos elegibles: ene.csv y feb.csv; notas.txt no se procesa.

## Para recordar

Folder.Files incluye subcarpetas; Folder.Contents no recorre automáticamente todos sus descendientes.
