---
titulo: SpreadsheetApp y rangos
orden: 30
busqueda:
  - SpreadsheetApp y rangos
  - leer el primer importe
plantilla: curso
---

## Explicación

El servicio permite leer y escribir celdas mediante objetos de archivo, hoja y rango.

## Ejemplo [1] · Leer el primer importe

```javascript
function leerImporte() { const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Ventas'); console.log(s.getRange('J2').getValue()); }
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Al ejecutar leerImporte desde editor asociado al archivo, el registro muestra 200.

## Para recordar

getValues devuelve una matriz bidimensional.
