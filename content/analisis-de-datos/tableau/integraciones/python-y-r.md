---
titulo: Python y R
orden: 20
busqueda:
  - tabpy
  - rserve
  - script_real
plantilla: curso
---

## Explicación

Las extensiones analíticas permiten enviar datos agregados a servicios externos como TabPy o Rserve mediante funciones SCRIPT_* compatibles.

## Ejemplo [1] · Probar servicio

1. Con TabPy ya configurado en un entorno de prueba, crea SCRIPT_REAL('return _arg1', SUM([Ventas]))
2. usa vista regional con Compute Using adecuado.

### Resultado

700 y 1050 si el servicio devuelve la entrada sin cambios.

## Para recordar

Requiere servicio autorizado y una salida compatible con las marcas.

## Nota

No envíes datos privados a un servicio externo no autorizado.
