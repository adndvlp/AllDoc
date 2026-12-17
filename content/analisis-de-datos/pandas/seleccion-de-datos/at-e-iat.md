---
titulo: at e iat
orden: 50
busqueda:
  - at e iat
  - consultar un monto puntual
  - pandas selección de datos
plantilla: curso
---

## Explicación

at accede a una celda por etiqueta e iat por posición.

## Ejemplo [1] · Consultar un monto puntual

```python probar
pedidos.at[0,'monto'], pedidos.iat[0,3]
```

Para valores escalares, no para rangos.

### Resultado · Ver resultado en pandas 2.2.3

```text
(100, 100)
```

## Para recordar

Para valores escalares, no para rangos.
