---
titulo: Ejes secundarios
orden: 10
busqueda:
  - twinx
  - twiny
  - secondary_axis
  - doble eje
plantilla: curso
---

## Explicación

Un panel puede incluir un eje adicional para otra variable o para una conversión de unidades.

## Ejemplo [1] · Mostrar ventas y conversión

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas,color='tab:blue')
b = ax.twinx()
b.plot(meses,conversion,color='tab:orange')
ax.set_ylabel('Ventas')
b.set_ylabel('Conversión')
```

Ambas series comparten x, pero tienen escalas y independientes.

### Resultado

Un eje izquierdo de ventas y otro derecho de conversión.

## Para recordar

No interpretes el cruce de líneas con unidades distintas como igualdad numérica.
