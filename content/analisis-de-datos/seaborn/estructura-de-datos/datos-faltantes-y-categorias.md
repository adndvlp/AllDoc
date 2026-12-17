---
titulo: Datos faltantes y categorías
orden: 70
busqueda:
  - Datos faltantes y categorías
  - Excluir ingresos desconocidos
plantilla: curso
---

## Explicación

Conviene revisar nulos, tipos y categorías antes de graficar; las funciones pueden omitir observaciones incompletas.

## Ejemplo [1] · Excluir ingresos desconocidos

```python probar
limpio = ventas.assign(ingresos=ventas["ingresos"].mask(ventas.index == 0)).dropna(subset=["ingresos"])
print(len(limpio))
```

Se simula un ingreso faltante sin modificar el dataset original.

### Resultado

15 filas en lugar de 16.

## Para recordar

Un nulo no equivale a cero; el orden de categorías puede ser de negocio.
