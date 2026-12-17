---
titulo: Historial y errores de actualización
orden: 40
busqueda:
  - refresh history
  - troubleshooting
plantilla: curso
---

## Explicación

El historial identifica fallos de autenticación, gateway, esquema, tipos o tiempos de espera.

## Ejemplo [1] · Diagnosticar columna renombrada

1. En copia local de un CSV conectado cambia encabezado Precio a PrecioNuevo; actualiza consulta que esperaba Precio.
2. Revisa error y restaura encabezado.

### Resultado

La consulta dependiente de Precio puede fallar; al restaurar el esquema, vuelve a cargar si no hay otros errores.

## Para recordar

Investiga el mensaje antes de cambiar credenciales o pasos.
