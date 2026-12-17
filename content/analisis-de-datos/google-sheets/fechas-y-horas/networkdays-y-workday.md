---
titulo: NETWORKDAYS y WORKDAY
orden: 90
busqueda:
  - NETWORKDAYS y WORKDAY
  - medir días hábiles de una semana
plantilla: curso
---

## Explicación

Calculan días hábiles o desplazan una fecha por días laborales; permiten festivos.

## Ejemplo [1] · Medir días hábiles de una semana

```excel probar
=NETWORKDAYS(DATE(2026,9,1),DATE(2026,9,4))
```

### Resultado

4, sin festivos adicionales.

## Para recordar

NETWORKDAYS cuenta extremos hábiles; WORKDAY parte del día siguiente al inicio para desplazamiento positivo.
