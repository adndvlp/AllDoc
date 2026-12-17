---
titulo: Comunicar conclusiones
orden: 70
busqueda:
  - Comunicar conclusiones
  - Resumir el canal líder
plantilla: curso
---

## Explicación

Una visualización de negocio debe indicar qué se observó, en qué periodo y con qué limitaciones.

## Ejemplo [1] · Resumir el canal líder

```python probar
totales = ventas.groupby("canal")["ingresos"].sum()
print(totales.idxmax(), totales.max())
```

Se extrae un resultado comprobable del conjunto de datos.

### Resultado

`Online 1120`; lidera en ingresos del periodo observado, sin implicar causalidad.

## Para recordar

Distingue descripción de explicación causal.
