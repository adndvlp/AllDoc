---
titulo: Validación personalizada
orden: 40
busqueda:
  - Validación personalizada
  - aceptar cantidad positiva
plantilla: curso
---

## Explicación

Una fórmula booleana establece criterios más específicos.

## Ejemplo [1] · Aceptar cantidad positiva

En copia de Ventas E2:E9 aplica validación fórmula personalizada =AND(ISNUMBER(E2),E2>0), rechazar entrada. Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

0 o texto no se aceptan.

## Para recordar

La referencia debe partir de la primera celda del rango.
