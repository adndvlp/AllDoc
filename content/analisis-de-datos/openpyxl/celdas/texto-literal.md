---
titulo: Texto literal que comienza con =
orden: 70
busqueda:
  - evitar fórmula
  - entrada literal
  - data_type s
plantilla: curso
---

## Explicación

Puedes especificar tipo texto si una cadena no debe convertirse en fórmula.

## Ejemplo [1] · Escribir texto que comienza con igual

```python probar
ws['H2'] = '=entrada'
ws['H2'].data_type = 's'
print(ws['H2'].value, ws['H2'].data_type)
```

### Resultado

=entrada s.

## Para recordar

No conviertas entradas externas en fórmulas involuntariamente.
