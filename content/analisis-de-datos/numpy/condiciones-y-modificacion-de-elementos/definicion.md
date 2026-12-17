---
titulo: Condiciones y modificación de elementos
orden: 10
busqueda:
  - Condiciones y modificación de elementos
  - etiquetar pedidos según importe
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Las condiciones vectorizadas construyen valores distintos según reglas de negocio. La asignación indexada cambia elementos existentes.

## Ejemplo [1] · Etiquetar pedidos según importe

```python probar
print(np.where(importes >= 300, 'Alto', 'Normal'))
```

Usa where o select para devolver valores; asignación con máscara para modificar.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['Normal' 'Normal' 'Normal' 'Alto' 'Alto' 'Normal']
```

## Para recordar

Usa where o select para devolver valores; asignación con máscara para modificar.
