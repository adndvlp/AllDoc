---
titulo: Comillas y porcentaje literal
orden: 60
busqueda:
  - Comillas y porcentaje literal
  - Calcular un resto
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

No se ponen comillas alrededor de un marcador. Con parámetros, un `%` literal en la consulta debe escribirse `%%`.

## Ejemplo [1] · Calcular un resto

```python
cur.execute("SELECT %s %% 3", (10,))
print(cur.fetchone())
```

Las comillas de valores son responsabilidad del controlador.

### Resultado

`(1,)`.

## Para recordar

Las comillas de valores son responsabilidad del controlador.
