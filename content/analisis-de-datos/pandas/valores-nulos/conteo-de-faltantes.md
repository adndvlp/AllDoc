---
titulo: Conteo de faltantes
orden: 30
busqueda:
  - conteo de faltantes
  - medir faltantes en clientes
  - pandas valores nulos
plantilla: curso
---

## Explicación

isna().sum() cuenta los nulos porque True se suma como uno.

## Ejemplo [1] · Medir faltantes en clientes

```python probar
clientes.isna().sum()
```

Cuenta por columna antes de limpiar.

### Resultado · Ver resultado en pandas 2.2.3

```text
cliente_id    0
nombre        0
pais          1
alta          0
```

## Para recordar

Cuenta por columna antes de limpiar.
