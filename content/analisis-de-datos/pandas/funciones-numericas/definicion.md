---
titulo: Funciones numéricas
orden: 10
busqueda:
  - funciones numéricas
  - qué es funciones numéricas
  - cómo usar funciones numéricas en pandas
plantilla: curso
---

## Explicación

Las operaciones aritméticas y funciones numéricas calculan nuevos valores de forma vectorizada.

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

Define el tratamiento de ceros y nulos antes de dividir.
