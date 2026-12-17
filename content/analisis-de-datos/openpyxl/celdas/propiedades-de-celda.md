---
titulo: is_date y has_style
orden: 60
busqueda:
  - detectar fecha
  - detectar estilo
plantilla: curso
---

## Explicación

is_date reconoce valores o formatos de fecha; has_style indica si hay estilo no predeterminado.

## Ejemplo [1] · Comprobar fecha y estilo

```python probar
print(ws['F2'].is_date, ws['B2'].has_style)
```

### Resultado

True False.

## Para recordar

El formato también influye en la interpretación de fechas.
