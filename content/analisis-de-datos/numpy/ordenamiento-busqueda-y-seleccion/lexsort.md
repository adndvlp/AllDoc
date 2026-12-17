---
titulo: lexsort
orden: 40
busqueda:
  - lexsort
  - ordenar por cliente y después por importe descendente.
plantilla: curso
---

## Explicación

Ordena por varias claves; la última clave de la tupla tiene prioridad.

## Ejemplo [1] · Ordenar por cliente y después por importe descendente

```python probar
i = np.lexsort((-importes, clientes))
print(np.column_stack((clientes[i], importes[i])))
```

Pasa primero la clave secundaria y al final la principal.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[  1 150]
 [  1 100]
 [  2 300]
 [  2 250]
 [  3 400]
 [  3 200]]
```

## Para recordar

Pasa primero la clave secundaria y al final la principal.
