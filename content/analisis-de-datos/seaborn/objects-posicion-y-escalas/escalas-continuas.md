---
titulo: Escalas continuas
orden: 80
busqueda:
  - Escalas continuas
  - Usar escala logarítmica declarativa
plantilla: curso
---

## Explicación

`Continuous` permite especificar transformaciones y rangos para escalas numéricas.

## Ejemplo [1] · Usar escala logarítmica declarativa

```python probar
so.Plot(ventas, x="inversion", y="ingresos").add(so.Dot()).scale(y=so.Continuous(trans="log")).show()
```

Se cambia la escala Y, no los ingresos originales.

### Resultado

Puntos con eje Y logarítmico.

## Para recordar

Una escala logarítmica requiere valores positivos.
