---
titulo: len y slicing
orden: 40
busqueda:
  - len y slicing
  - extraer prefijo de productos
  - pandas texto
plantilla: curso
---

## Explicación

str.len cuenta caracteres; str[...] extrae posiciones de cada texto.

## Ejemplo [1] · Extraer prefijo de productos

```python probar
productos['producto'].str[:3].tolist()
```

El corte final se excluye.

### Resultado · Ver resultado en pandas 2.2.3

```text
['Mou', 'Tec', 'Mon', 'Sil']
```

## Para recordar

El corte final se excluye.
