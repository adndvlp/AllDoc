---
titulo: bins y binwidth
orden: 20
busqueda:
  - bins y binwidth
  - Usar intervalos de 50
plantilla: curso
---

## Explicación

`bins` establece los intervalos o su número; `binwidth` establece su anchura.

## Ejemplo [1] · Usar intervalos de 50

```python probar
sns.histplot(data=ventas, x="ingresos", binwidth=50, color="steelblue")
```

Cada intervalo tiene una anchura de 50 unidades.

### Resultado

Barras de frecuencia con intervalos uniformes.

## Para recordar

Cambiar el tamaño del intervalo puede cambiar el patrón aparente.
