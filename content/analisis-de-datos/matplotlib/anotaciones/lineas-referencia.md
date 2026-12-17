---
titulo: axhline y axvline
orden: 50
busqueda:
  - axhline
  - axvline
  - umbral
  - referencia
plantilla: curso
---

## Explicación

`axhline()` marca un valor y horizontal; `axvline()` marca un valor x vertical.

## Ejemplo [1] · Marcar una meta y un cambio

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas)
ax.axhline(180,color='gray',linestyle='--')
ax.axvline(3,color='gray',linestyle=':')
```

La posición 3 corresponde a abril.

### Resultado

Referencias en y=180 y x=abril.

## Para recordar

Sus extremos por defecto abarcan el panel, no un rango de datos específico.
