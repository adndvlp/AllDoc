---
titulo: Estadística descriptiva para visualizar
orden: 10
busqueda:
  - Estadística descriptiva para visualizar
  - Consultar un resumen
plantilla: curso
---

## Explicación

La estadística descriptiva resume el centro, dispersión y forma de los datos; Seaborn visualiza estas características.

## Ejemplo [1] · Consultar un resumen

```python probar
print(ventas["ingresos"].describe())
```

Pandas calcula conteo, media, desviación, extremos y cuartiles.

### Resultado

Conteo 16, media 130, mínimo 80 y máximo 180.

## Para recordar

No interpretes una media sin conocer la distribución y el tamaño de la muestra.
