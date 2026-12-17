---
titulo: Jerarquía visual y contexto
orden: 50
busqueda:
  - storytelling
  - títulos
  - unidades
  - anotación
  - KPI
plantilla: curso
---

## Explicación

Un gráfico de negocio comunica una idea principal, identifica unidades y destaca referencias pertinentes.

## Ejemplo [1] · Mostrar el mes de mayor venta frente a la meta

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas,marker='o',label='Real')
ax.plot(meses,metas,linestyle='--',label='Meta')
ax.annotate('Máximo: 210',xy=(5,210),xytext=(2.5,225),arrowprops={'arrowstyle':'->'})
ax.set_title('Ventas mensuales y meta')
ax.set_ylabel('Miles de MXN')
ax.legend()
```

Título, unidades y anotación explican la comparación.

### Resultado

Dos series y una anotación que identifica junio como máximo.

## Para recordar

Elimina adornos que no ayuden a responder la pregunta.
