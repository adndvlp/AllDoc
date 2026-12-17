---
titulo: where
orden: 20
busqueda:
  - where
  - etiquetar pedidos según importe.
plantilla: curso
---

## Explicación

where(condición, verdadero, falso) elige un valor por elemento.

## Ejemplo [1] · Etiquetar pedidos según importe

```python probar
print(np.where(importes >= 300, 'Alto', 'Normal'))
```

Con un solo argumento where devuelve índices; con tres devuelve valores.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['Normal' 'Normal' 'Normal' 'Alto' 'Alto' 'Normal']
```

## Para recordar

Con un solo argumento where devuelve índices; con tres devuelve valores.
