---
titulo: Pruebas de integración
orden: 30
busqueda:
  - integration test
  - assert
  - testing
plantilla: curso
---

## Explicación

Verifican el comportamiento del conector y el SQL contra un MySQL de laboratorio.

## Ejemplo [1] · Comprobar un resultado conocido

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT COUNT(*) FROM orders WHERE status='completed'")
    assert cur.fetchone()[0] == 4
    print("OK")
```

### Resultado

OK.

## Para recordar

Usa datos controlados y no ejecutes pruebas destructivas sobre producción.
