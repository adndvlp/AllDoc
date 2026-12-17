---
titulo: equals
orden: 70
busqueda:
  - equals
  - comprobar que una copia no cambió
  - pandas validación de datos
plantilla: curso
---

## Explicación

Comprueba si dos objetos tienen los mismos elementos y forma; los nulos coincidentes cuentan como iguales.

## Ejemplo [1] · Comprobar que una copia no cambió

```python probar
pedidos.equals(pedidos.copy())
```

No equivale a comparar celda por celda con ==.

### Resultado · Ver resultado en pandas 2.2.3

```text
True
```

## Para recordar

No equivale a comparar celda por celda con ==.
