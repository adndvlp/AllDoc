---
titulo: Error estándar
orden: 60
busqueda:
  - sem
  - standard
  - error
plantilla: curso
---

## Explicación

Estima la variabilidad de la media muestral entre muestras independientes.

## Ejemplo [1] · Estimar incertidumbre de la media

```python probar
print(round(stats.sem(ventas), 3))
```

No es la dispersión de los pedidos individuales.

### Resultado

```text
20.976
```

## Para recordar

SEM = desviación muestral / raíz de n.
