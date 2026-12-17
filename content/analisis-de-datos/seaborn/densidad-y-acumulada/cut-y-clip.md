---
titulo: cut y clip
orden: 30
busqueda:
  - cut y clip
  - Evitar densidades dibujadas bajo cero
plantilla: curso
---

## Explicación

`cut` limita la extensión de la rejilla respecto a los datos; `clip` impone límites de evaluación.

## Ejemplo [1] · Evitar densidades dibujadas bajo cero

```python probar
sns.kdeplot(data=ventas, x="ingresos", cut=0, clip=(0, None), color="steelblue")
```

Restringe el dominio de dibujo a los valores observados y no negativos.

### Resultado

Curva sin prolongación fuera del rango observado.

## Para recordar

Recortar una KDE no corrige automáticamente el sesgo cerca de una frontera.
