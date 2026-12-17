---
titulo: execution_options()
orden: 60
busqueda:
  - execution_options()
  - Consultar una opción personalizada
plantilla: curso
---

## Explicación

Configura opciones de ejecución, como streaming o aislamiento, en el nivel que corresponda.

## Ejemplo [1] · Consultar una opción personalizada

```python probar
with engine.connect() as conn:
    conn.execution_options(reporte="ventas")
    print(conn.get_execution_options()["reporte"])
```

Las opciones de ejecución no cambian necesariamente el SQL.

### Resultado · Ver resultado

ventas

## Para recordar

Las opciones de ejecución no cambian necesariamente el SQL.
