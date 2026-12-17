---
titulo: round y abs
orden: 30
busqueda:
  - round y abs
  - redondear diferencias de precio
  - pandas funciones numéricas
plantilla: curso
---

## Explicación

round ajusta decimales; abs devuelve magnitudes sin signo.

## Ejemplo [1] · Redondear diferencias de precio

```python probar
(productos['precio']-100).abs().round(2)
```

El redondeo no sustituye un tipo decimal para contabilidad exacta.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     75
1     50
2    100
3     20
```

## Para recordar

El redondeo no sustituye un tipo decimal para contabilidad exacta.
