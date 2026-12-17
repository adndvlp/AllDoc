---
titulo: to_numeric
orden: 30
busqueda:
  - to_numeric
  - convertir importes de leads
  - pandas conversión de tipos
plantilla: curso
---

## Explicación

Convierte texto numérico; errors='coerce' convierte valores inválidos en nulos.

## Ejemplo [1] · Convertir importes de leads

```python probar
pd.to_numeric(leads['importe_texto'], errors='coerce')
```

Conserva el original para auditar errores.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    100.0
1    200.0
2      NaN
3      NaN
4     50.0
```

## Para recordar

Conserva el original para auditar errores.
