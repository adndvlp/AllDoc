---
titulo: "Testing: unit, integration y data quality"
orden: 60
busqueda:
  - unit test
  - integration test
  - pytest
  - assert
plantilla: curso
---

## Explicación

Las pruebas unitarias verifican reglas aisladas, las de integración conectan componentes y las de calidad verifican datos resultantes.

## Ejemplo [1] · Verificar una métrica conocida

```python
d=spark.table('orders').filter("status='completed'")
assert d.count()==6
assert d.agg(F.sum('amount')).first()[0]==950
```

### Resultado

Las aserciones pasan con el dataset inicial; fallan si cambia una regla o el origen.

## Para recordar

Prueba casos normales, nulos y ausencia de coincidencias.
