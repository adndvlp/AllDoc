---
titulo: Rendimiento y cálculo
orden: 10
busqueda:
  - Rendimiento y cálculo
  - limitar un rango de cálculo
plantilla: curso
---

## Explicación

El tiempo de recálculo depende de rangos, dependencias, funciones externas y tamaño del archivo.

## Ejemplo [1] · Limitar un rango de cálculo

```excel probar
=SUM(Ventas!J2:J9)
```

### Resultado

2400; evita recorrer una columna completa innecesariamente en este dataset.

## Para recordar

Reduce trabajo repetido y mide el efecto.
