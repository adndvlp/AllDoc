---
titulo: Leer y escribir fechas
orden: 20
busqueda:
  - fecha
  - datetime
  - formato fecha
plantilla: curso
---

## Explicación

Asigna date o datetime y utiliza number_format para controlar su presentación.

## Ejemplo [1] · Guardar una fecha con hora

```python probar
ws['H2'] = datetime(2026,8,1,14,30)
ws['H2'].number_format = 'yyyy-mm-dd hh:mm'
print(ws['H2'].value)
```

### Resultado

2026-08-01 14:30:00.

## Para recordar

Al recargar una fecha, puede recibirse datetime a medianoche.
