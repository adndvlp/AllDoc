---
titulo: Pruebas y flujos reproducibles
orden: 10
busqueda:
  - testing
  - fixtures
  - base en memoria
plantilla: curso
---

## Explicación

Una base aislada permite probar consultas, escrituras y reglas de integridad sin tocar datos reales.

## Ejemplo [1] · Validar una métrica de ventas

```python probar
total = con.execute("SELECT SUM(monto) FROM pedidos WHERE estado = 'completado'").fetchone()[0]
assert total == 43000
print("Validación correcta")
```

La prueba falla si cambia la lógica o el dataset.

### Resultado

`Validación correcta`.

## Para recordar

Parte de datos conocidos y verifica resultados concretos.
