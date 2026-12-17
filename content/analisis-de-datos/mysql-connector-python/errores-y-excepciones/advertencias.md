---
titulo: Advertencias
orden: 70
busqueda:
  - warnings
  - get_warnings
  - raise_on_warnings
  - Warning
plantilla: curso
---

## Explicación

Las advertencias de MySQL pueden recuperarse configurando get_warnings; raise_on_warnings permite tratarlas como excepciones.

## Ejemplo [1] · Consultar una advertencia de conversión

```python
with abrir(get_warnings=True) as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT CAST('abc' AS UNSIGNED)")
    print(cur.fetchall())
    print(cur.warnings)
```

### Resultado

[(0,)] y una advertencia de conversión (puede emitirse también un aviso Python).

## Para recordar

Desde 9.3 usa la propiedad warnings en lugar de fetchwarnings().
