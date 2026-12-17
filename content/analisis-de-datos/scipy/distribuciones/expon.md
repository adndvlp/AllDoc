---
titulo: Exponencial
orden: 60
busqueda:
  - expon
  - espera
  - scale
  - tasa
plantilla: curso
---

## Explicación

Modela tiempos entre eventos de un proceso de Poisson homogéneo.

## Ejemplo [1] · Probabilidad de esperar más de diez minutos

```python probar
print(round(stats.expon.sf(10, scale=5), 4))
```

La espera media es cinco minutos.

### Resultado

```text
0.1353
```

## Para recordar

scale = 1/tasa.
