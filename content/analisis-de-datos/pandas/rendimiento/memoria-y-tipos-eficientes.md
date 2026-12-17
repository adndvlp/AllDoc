---
titulo: Memoria y tipos eficientes
orden: 40
busqueda:
  - memoria y tipos eficientes
  - medir memoria de una categoría repetida
  - pandas rendimiento
plantilla: curso
---

## Explicación

memory_usage(deep=True) estima memoria de columnas; tipos pequeños y category pueden reducirla.

## Ejemplo [1] · Medir memoria de una categoría repetida

```python probar
s = pd.Series(['web','tienda']*500)
int(s.memory_usage(deep=True)), int(s.astype('category').memory_usage(deep=True))
```

Comprueba rango y precisión antes de reducir un tipo.

### Resultado · Ver resultado en pandas 2.2.3

```text
(53632, 1347)
```

## Para recordar

Comprueba rango y precisión antes de reducir un tipo.

## Nota

Los bytes concretos dependen del entorno.
