---
titulo: GET
orden: 20
busqueda:
  - get
  - método HTTP
plantilla: curso
---

## Explicación

Recupera la representación de un recurso.

## Ejemplo [1] · Enviar GET

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
print(r.status_code)
```

Consulta la documentación del endpoint antes de elegir el método.

### Resultado

200\.

## Para recordar

Consulta la documentación del endpoint antes de elegir el método.
