---
titulo: Funciones personalizadas
orden: 50
busqueda:
  - Funciones personalizadas
  - crear función de margen
plantilla: curso
---

## Explicación

Una función JavaScript puede invocarse desde una celda y devolver un valor o matriz.

## Ejemplo [1] · Crear función de margen

```javascript
function MARGEN_NETO(ingresos, costos) { return ingresos === 0 ? '' : (ingresos-costos)/ingresos; }
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Guarda el script y usa =MARGEN_NETO(2000,1140) en Practica; devuelve 0.43.

## Para recordar

No debe editar arbitrariamente otras celdas; pasa rangos como argumentos para recalcular.
