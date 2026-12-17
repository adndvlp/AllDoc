---
titulo: Marcas de texto
orden: 70
busqueda:
  - Marcas de texto
  - Etiquetar ingresos diarios
plantilla: curso
---

## Explicación

`Text` utiliza la propiedad `text` para colocar etiquetas en coordenadas de datos.

## Ejemplo [1] · Etiquetar ingresos diarios

```python probar
d = diarias.reset_index()
so.Plot(d, x="fecha", y="Online", text="Online").add(so.Dot()).add(so.Text(color="black")).show()
```

El texto representa el valor de cada punto.

### Resultado

Cuatro puntos con etiquetas numéricas.

## Para recordar

Text no calcula ni formatea automáticamente un total de negocio.
