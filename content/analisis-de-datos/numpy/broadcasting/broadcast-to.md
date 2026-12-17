---
titulo: broadcast_to
orden: 60
busqueda:
  - broadcast_to
  - repetir una previsión de forma lógica.
plantilla: curso
---

## Explicación

Expande lógicamente un array hasta una forma compatible sin copiar sus datos.

## Ejemplo [1] · Repetir una previsión de forma lógica

```python probar
a = np.broadcast_to([100, 200], (3, 2))
print(a)
print(a.flags.writeable)
```

broadcast_to devuelve una vista de solo lectura; copia si necesitas modificarla.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 200]
 [100 200]
 [100 200]]
False
```

## Para recordar

broadcast_to devuelve una vista de solo lectura; copia si necesitas modificarla.
