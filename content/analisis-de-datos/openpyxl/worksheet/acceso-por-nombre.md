---
titulo: Acceso por nombre
orden: 30
busqueda:
  - seleccionar hoja
  - nombre de pestaña
plantilla: curso
---

## Explicación

wb[nombre] selecciona una hoja concreta por su título.

## Ejemplo [1] · Leer la meta por nombre de hoja

```python probar
hoja = wb['Resumen']
print(hoja['B2'].value)
```

### Resultado

2000\.

## Para recordar

Usa el título exacto.
