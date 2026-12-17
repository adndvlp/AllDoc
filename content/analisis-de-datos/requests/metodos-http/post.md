---
titulo: POST
orden: 30
busqueda:
  - post
  - método HTTP
plantilla: curso
---

## Explicación

Envía datos para crear un recurso o ejecutar una operación.

## Ejemplo [1] · Enviar POST

```python probar
r = requests.post(BASE + "/orders/101", json={'amount': 500}, timeout=5)
print(r.status_code)
```

Consulta la documentación del endpoint antes de elegir el método.

### Resultado

201\. La API demo no modifica registros.

## Para recordar

Consulta la documentación del endpoint antes de elegir el método.
