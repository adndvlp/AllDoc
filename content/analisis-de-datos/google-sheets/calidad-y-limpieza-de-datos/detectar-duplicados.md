---
titulo: Detectar duplicados
orden: 20
busqueda:
  - Detectar duplicados
  - marcar ids repetidos
plantilla: curso
---

## Explicación

Cuenta apariciones de una clave de negocio para marcar repeticiones.

## Ejemplo [1] · Marcar IDs repetidos

En Practica B1:B4 escribe 101,102,101,103; en C1 escribe =COUNTIF($B$1:$B$4,B1)>1 y copia hasta C4. Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

TRUE,FALSE,TRUE,FALSE.

## Para recordar

La clave debe reflejar la granularidad esperada.
