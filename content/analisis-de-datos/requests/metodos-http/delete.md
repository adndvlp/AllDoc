---
titulo: DELETE
orden: 60
busqueda:
  - delete
  - método HTTP
plantilla: curso
---

## Explicación

Solicita eliminar un recurso.

## Ejemplo [1] · Enviar DELETE

```python probar
r = requests.delete(BASE + "/orders/101", timeout=5)
print(r.status_code)
```

Consulta la documentación del endpoint antes de elegir el método.

### Resultado

200\. La API demo no modifica registros.

## Para recordar

Consulta la documentación del endpoint antes de elegir el método.
