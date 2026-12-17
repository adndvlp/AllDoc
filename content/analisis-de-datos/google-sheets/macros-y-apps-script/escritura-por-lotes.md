---
titulo: Escritura por lotes
orden: 40
busqueda:
  - Escritura por lotes
  - escribir dos kpis
plantilla: curso
---

## Explicación

setValues escribe una matriz con las mismas dimensiones que el rango; evita llamadas celda por celda.

## Ejemplo [1] · Escribir dos KPIs

```javascript
function escribirKPIs() { const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Practica'); s.getRange('D1:E2').setValues([['Ingresos',2000],['Pedidos',6]]); }
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

D1:E2 contiene Ingresos,2000; Pedidos,6. Autoriza el script si se solicita.

## Para recordar

No sobrescribas datos de origen.
