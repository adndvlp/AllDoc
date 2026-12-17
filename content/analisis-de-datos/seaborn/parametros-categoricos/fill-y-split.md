---
titulo: fill y split
orden: 40
busqueda:
  - fill y split
  - Comparar canales dentro del mismo violín
plantilla: curso
---

## Explicación

`fill` controla el relleno de figuras compatibles; `split` divide el violín por hue.

## Ejemplo [1] · Comparar canales dentro del mismo violín

```python probar
sns.violinplot(data=ventas, x="region", y="ingresos", hue="canal", split=True, fill=False, cut=0)
```

Se contraponen las dos densidades por región.

### Resultado

Dos violines divididos, dibujados con contornos.

## Para recordar

En un violín dividido, cada lado puede representar un grupo distinto.
