---
titulo: Office Scripts y automatización de flujos
orden: 10
busqueda:
  - office scripts
  - typescript
  - automate
plantilla: curso
---

## Explicación

Office Scripts automatiza operaciones de Excel mediante TypeScript y puede integrarse en flujos de Power Automate.

## Ejemplo [1] · Escribir etiqueta

```typescript
function main(workbook: ExcelScript.Workbook) {
  workbook.getWorksheet("Scratch").getRange("A1").setValue("Ventas");
}
```

No es VBA: su API y entorno son distintos. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

Scratch!A1 contiene Ventas.

## Para recordar

No es VBA: su API y entorno son distintos.

## Nota

Requiere una cuenta, plataforma y configuración de Microsoft 365 que admitan Office Scripts. Abre Automatizar > Nuevo script en un libro de prueba.
