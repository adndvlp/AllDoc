---
titulo: Rotación de etiquetas
orden: 60
busqueda:
  - Rotación de etiquetas
  - Girar fechas
plantilla: curso
---

## Explicación

`tick_params` o `plt.xticks(rotation=...)` permiten girar etiquetas de los ejes.

## Ejemplo [1] · Girar fechas

```python probar
ax = sns.lineplot(data=diarias)
ax.tick_params(axis="x", labelrotation=45)
plt.tight_layout()
```

Se rotan las marcas de fecha.

### Resultado

Etiquetas temporales inclinadas 45 grados.

## Para recordar

Girar es preferible a dejar textos superpuestos.
