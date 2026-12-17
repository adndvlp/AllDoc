---
titulo: equals y compare
orden: 50
busqueda:
  - equals y compare
  - localizar cambio de precio
  - pandas validación de datos
plantilla: curso
---

## Explicación

equals comprueba igualdad de objetos; compare muestra diferencias entre objetos con las mismas etiquetas.

## Ejemplo [1] · Localizar cambio de precio

```python probar
a = productos[['precio']].copy()
b = a.copy()
b.loc[0,'precio'] = 30
a.compare(b)
```

equals considera faltantes en la misma posición iguales.

### Resultado · Ver resultado en pandas 2.2.3

```text
  precio      
    self other
0   25.0  30.0
```

## Para recordar

equals considera faltantes en la misma posición iguales.
