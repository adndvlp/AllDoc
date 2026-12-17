---
titulo: Crecimiento mensual e interanual
orden: 60
busqueda:
  - mom
  - yoy
  - growth
  - variación porcentual
plantilla: curso
---

## Explicación

Compara una métrica con un periodo de referencia y divide su diferencia por ese periodo.

## Ejemplo [1] · Crecimiento interanual

```dax
Crecimiento YoY = DIVIDE([Ventas] - [Ventas año anterior], [Ventas año anterior])
```

### Resultado

Febrero 2026: 200%; enero 2026: 100%.

## Para recordar

Sin base comparable devuelve blanco con DIVIDE.

## Nota

Requiere la medida Ventas año anterior del grupo.
