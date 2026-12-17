---
titulo: astype
orden: 40
busqueda:
  - astype
  - convertir unidades estimadas.
plantilla: curso
---

## Explicación

Convierte los elementos a otro dtype y por defecto crea una copia.

## Ejemplo [1] · Convertir unidades estimadas

```python probar
print(np.array([2.9, -2.9]).astype(int))
```

Convertir float a int trunca hacia cero, no redondea.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 2 -2]
```

## Para recordar

Convertir float a int trunca hacia cero, no redondea.
