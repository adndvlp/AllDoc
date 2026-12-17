---
titulo: SELECT y columnas
orden: 20
busqueda:
  - SELECT y columnas
  - elegir columnas de un array
plantilla: curso
---

## Explicación

Selecciona columnas por identificador, no necesariamente por encabezado visible.

## Ejemplo [1] · Elegir columnas de un array

```excel
=QUERY({Ventas!A2:A9,Ventas!J2:J9},"select Col2,Col1 limit 2",0)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Filas: 200,101; 300,102.

## Para recordar

En rango directo usa A, B, etc.; en arrays construidos normalmente Col1, Col2.
