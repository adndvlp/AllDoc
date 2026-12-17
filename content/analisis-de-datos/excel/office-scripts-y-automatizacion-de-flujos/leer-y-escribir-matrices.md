---
titulo: Leer y escribir matrices
orden: 20
busqueda:
  - ExcelScript
  - getValues
  - setValues
plantilla: curso
---

## Explicación

getValues y setValues transfieren rangos completos de datos.

## Ejemplo [1] · Copiar clientes

```typescript
function main(workbook: ExcelScript.Workbook) {
  const data = workbook.getWorksheet("Customers").getRange("A2:B6").getValues();
  workbook.getWorksheet("Scratch").getRange("A2:B6").setValues(data);
}
```

Las matrices deben coincidir con las dimensiones del rango. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Cinco filas de identificadores y nombres, de C1/Ana a C5/Eva.

## Para recordar

Las matrices deben coincidir con las dimensiones del rango.
