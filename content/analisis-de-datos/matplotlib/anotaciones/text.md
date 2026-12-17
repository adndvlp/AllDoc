---
titulo: text
orden: 20
busqueda:
  - text
  - etiqueta manual
  - coordenadas
plantilla: curso
---

## Explicación

`text()` coloca texto en una posición de datos por defecto.

## Ejemplo [1] · Etiquetar el último mes

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas)
ax.text(5,210,'210',ha='right',va='bottom')
```

La posición categórica 5 corresponde a junio.

### Resultado

Texto 210 junto al punto de junio.

## Para recordar

La posición se interpreta en coordenadas de los datos salvo que se indique otra transformación.
