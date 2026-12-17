---
titulo: boxenplot
orden: 70
busqueda:
  - boxenplot
  - Explorar una distribución amplia
plantilla: curso
---

## Explicación

Representa varios cuantiles mediante cajas anidadas para describir mejor las colas.

## Ejemplo [1] · Explorar una distribución amplia

```python probar
sns.boxenplot(data=simulacion, x="canal", y="ingresos")
```

Cada grupo contiene suficientes registros simulados para observar cuantiles adicionales.

### Resultado

Dos conjuntos de cajas anidadas.

## Para recordar

Es más informativo con conjuntos grandes que con muestras pequeñas.
