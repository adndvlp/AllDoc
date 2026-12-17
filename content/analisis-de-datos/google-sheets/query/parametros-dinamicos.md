---
titulo: Parámetros dinámicos
orden: 100
busqueda:
  - Parámetros dinámicos
  - consultar umbral configurable
plantilla: curso
---

## Explicación

Puedes construir el texto de la consulta a partir de celdas; valida entradas de usuario.

## Ejemplo [1] · Consultar umbral configurable

En Practica B1 escribe 400 y en A3 escribe =QUERY(Ventas!A1:K9,"select A,J where J >= "&B1&" order by A",1). Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

103,600; 106,400.

## Para recordar

Mantén separados texto de consulta y valores.
