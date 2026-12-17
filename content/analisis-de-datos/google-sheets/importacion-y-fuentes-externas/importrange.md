---
titulo: IMPORTRANGE
orden: 30
busqueda:
  - IMPORTRANGE
  - traer dos registros
plantilla: curso
---

## Explicación

Trae un rango de otro archivo de Sheets autorizado.

## Ejemplo [1] · Traer dos registros

Crea otro archivo con una hoja Datos que tenga A1:B3: id,importe; 101,200; 102,300. En Practica escribe =IMPORTRANGE("ID_O_URL_REAL","Datos!A1:B3") sustituyendo el ID o URL y permite acceso. Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Encabezados y dos registros del archivo remoto cuando se conceda acceso.

## Para recordar

La primera conexión exige permitir acceso; evita cadenas de importaciones.
