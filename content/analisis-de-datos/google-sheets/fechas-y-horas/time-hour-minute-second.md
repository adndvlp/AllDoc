---
titulo: TIME HOUR MINUTE SECOND
orden: 50
busqueda:
  - TIME HOUR MINUTE SECOND
  - obtener hora y minuto
plantilla: curso
---

## Explicación

TIME construye una hora; las otras funciones extraen sus componentes.

## Ejemplo [1] · Obtener hora y minuto

```excel probar
={HOUR(TIME(14,30,15)),MINUTE(TIME(14,30,15)),SECOND(TIME(14,30,15))}
```

### Resultado

14, 30, 15.

## Para recordar

Una hora es fracción de día.
