---
titulo: Aritmética y broadcasting
orden: 20
busqueda:
  - aritmética y broadcasting
  - aplicar un descuento del 10 %
  - pandas funciones numéricas
plantilla: curso
---

## Explicación

Opera entre columnas o aplica un escalar a todos los valores.

## Ejemplo [1] · Aplicar un descuento del 10 %

```python probar
(productos['precio']*0.9).round(2)
```

Una operación vectorizada evita un bucle manual.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     22.5
1     45.0
2    180.0
3    108.0
```

## Para recordar

Una operación vectorizada evita un bucle manual.
