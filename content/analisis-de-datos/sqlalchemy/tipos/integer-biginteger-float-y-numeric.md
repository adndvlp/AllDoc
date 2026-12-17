---
titulo: Integer, BigInteger, Float y Numeric
orden: 20
busqueda:
  - Integer, BigInteger, Float y Numeric
  - Declarar precisión y escala
plantilla: curso
---

## Explicación

Integer y sus variantes son enteros; Float aproxima; Numeric permite precisión y escala decimal.

## Ejemplo [1] · Declarar precisión y escala

```python probar
t = Numeric(12,2)
print(t.precision,t.scale,t.asdecimal)
```

Para dinero evita Float cuando necesitas exactitud decimal.

### Resultado · Ver resultado

12 2 True

## Para recordar

Para dinero evita Float cuando necesitas exactitud decimal.
