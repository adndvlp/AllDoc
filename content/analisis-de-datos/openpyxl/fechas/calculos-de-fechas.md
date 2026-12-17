---
titulo: Parsear y calcular diferencias
orden: 30
busqueda:
  - strptime
  - diferencia días
  - fecha de corte
plantilla: curso
---

## Explicación

Convierte texto a fecha y usa timedelta para calcular intervalos.

## Ejemplo [1] · Medir días hasta el corte

```python probar
corte = datetime.strptime('2026-08-10','%Y-%m-%d').date()
print((corte-ws['F2'].value).days)
```

### Resultado

9\.

## Para recordar

Normaliza los tipos antes de restarlos.
