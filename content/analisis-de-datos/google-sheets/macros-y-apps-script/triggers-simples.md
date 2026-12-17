---
titulo: Triggers simples
orden: 60
busqueda:
  - Triggers simples
  - registrar edición en una hoja
plantilla: curso
---

## Explicación

Funciones como onOpen y onEdit se ejecutan ante eventos definidos y tienen restricciones de autorización.

## Ejemplo [1] · Registrar edición en una hoja

```javascript
function onEdit(e) { if(e.range.getSheet().getName()==='Practica' && e.range.getA1Notation()==='B1') e.range.getSheet().getRange('C1').setValue('Editado'); }
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Guarda y edita manualmente B1 en Practica; C1 muestra Editado. No ejecutes onEdit manualmente sin evento.

## Para recordar

onEdit responde a edición de usuario, no a cambios por fórmula o API.
