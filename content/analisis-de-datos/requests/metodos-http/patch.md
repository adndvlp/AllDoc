---
titulo: PATCH
orden: 50
busqueda:
  - patch
  - método HTTP
plantilla: curso
---

## Explicación

Solicita aplicar cambios parciales al recurso.

## Ejemplo [1] · Enviar PATCH

```python probar
r = requests.patch(BASE + "/orders/101", json={'status': 'completed'}, timeout=5)
print(r.status_code)
```

Consulta la documentación del endpoint antes de elegir el método.

### Resultado

200\. La API demo no modifica registros.

## Para recordar

Consulta la documentación del endpoint antes de elegir el método.
