---
titulo: align
orden: 50
busqueda:
  - align
  - conservar canales compartidos
  - pandas índices y alineación
plantilla: curso
---

## Explicación

Alinea dos objetos explícitamente antes de operar.

## Ejemplo [1] · Conservar canales compartidos

```python probar
a = pd.Series({'web':100,'tienda':50})
b = pd.Series({'web':30,'app':20})
x, y = a.align(b, join='inner')
x + y
```

join='inner' conserva etiquetas comunes.

### Resultado · Ver resultado en pandas 2.2.3

```text
web    130
```

## Para recordar

join='inner' conserva etiquetas comunes.
