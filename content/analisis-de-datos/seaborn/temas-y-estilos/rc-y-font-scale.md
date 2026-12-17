---
titulo: rc y font_scale
orden: 40
busqueda:
  - rc y font_scale
  - Configurar texto y grosor
plantilla: curso
---

## Explicación

`rc` permite ajustar parámetros concretos de Matplotlib; `font_scale` modifica la escala de texto.

## Ejemplo [1] · Configurar texto y grosor

```python probar
sns.set_theme(font_scale=1.2, rc={"axes.linewidth": 1.2})
sns.lineplot(data=diarias)
```

El tema establece propiedades antes de crear los ejes.

### Resultado

Gráfico con texto ampliado y bordes más gruesos.

## Para recordar

Usa parámetros globales con cuidado si dibujas varios estilos en una sesión.
