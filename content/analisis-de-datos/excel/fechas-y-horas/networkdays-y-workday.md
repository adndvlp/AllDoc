---
titulo: NETWORKDAYS y WORKDAY
orden: 70
busqueda:
  - DIAS.LAB
  - DIA.LAB
  - SLA
plantilla: curso
---

## Explicación

Calculan días laborables o una fecha desplazada por días laborables, excluyendo fines de semana y festivos opcionales.

## Ejemplo [1] · Contar días hábiles

```excel probar
=NETWORKDAYS(DATE(2026,1,5),DATE(2026,1,9))
=WORKDAY(DATE(2026,1,5),5)
```

NETWORKDAYS incluye extremos laborables; WORKDAY desplaza desde el inicio.

### Resultado

5; 12 de enero de 2026.

## Para recordar

NETWORKDAYS incluye extremos laborables; WORKDAY desplaza desde el inicio.
