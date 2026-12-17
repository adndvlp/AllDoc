---
titulo: PUT
orden: 40
busqueda:
  - put
  - método HTTP
plantilla: curso
---

## Explicación

Solicita reemplazar el estado del recurso según el contrato de la API.

## Ejemplo [1] · Enviar PUT

```python probar
r = requests.put(BASE + "/orders/101", json={'amount': 500, 'status': 'completed'}, timeout=5)
print(r.status_code)
```

Consulta la documentación del endpoint antes de elegir el método.

### Resultado

200\. La API demo no modifica registros.

## Para recordar

Consulta la documentación del endpoint antes de elegir el método.
