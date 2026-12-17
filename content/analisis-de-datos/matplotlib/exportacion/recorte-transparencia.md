---
titulo: bbox_inches y transparent
orden: 30
busqueda:
  - bbox_inches
  - tight
  - transparent
  - fondo
plantilla: curso
---

## Explicación

`bbox_inches='tight'` ajusta el área exportada a las decoraciones; `transparent=True` hace transparentes los fondos de figura y ejes durante la exportación.

## Ejemplo [1] · Guardar con fondo transparente y recorte

```python probar
fig, ax = plt.subplots()
ax.bar(regiones,ventas_region)
fig.savefig(salida/'regiones.png',bbox_inches='tight',transparent=True)
```

El fondo no se pinta como opaco.

### Resultado

PNG con canal alfa y área ajustada al contenido.

## Para recordar

El recorte puede cambiar las dimensiones finales del archivo.
