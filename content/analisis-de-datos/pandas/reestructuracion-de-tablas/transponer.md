---
titulo: Transponer
orden: 80
busqueda:
  - transponer
  - transponer precios
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

T intercambia filas y columnas.

## Ejemplo [1] · Transponer precios

```python probar
productos.set_index('producto')['precio'].head(2).to_frame().T
```

Si se mezclan tipos, pueden cambiar los tipos resultantes.

### Resultado · Ver resultado en pandas 2.2.3

```text
producto  Mouse  Teclado
precio       25       50
```

## Para recordar

Si se mezclan tipos, pueden cambiar los tipos resultantes.
