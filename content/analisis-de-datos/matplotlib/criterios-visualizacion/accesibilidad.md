---
titulo: Accesibilidad y contraste
orden: 30
busqueda:
  - daltonismo
  - accesibilidad
  - contraste
  - paletas
plantilla: curso
---

## Explicación

Las series deben distinguirse por más de un atributo visual; usa contraste, patrones, marcadores y etiquetas.

## Ejemplo [1] · Distinguir dos series sin depender del color

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas,color='black',marker='o',label='Real')
ax.plot(meses,metas,color='gray',linestyle='--',marker='s',label='Meta')
ax.legend()
```

Las series tienen trazos y marcadores diferentes.

### Resultado

Dos líneas distinguibles incluso en escala de grises.

## Para recordar

No dependas exclusivamente del color para comunicar diferencias.
