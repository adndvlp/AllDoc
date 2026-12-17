---
titulo: request()
orden: 90
busqueda:
  - requests.request
  - método dinámico
plantilla: curso
---

## Explicación

Permite elegir el método mediante una cadena.

## Ejemplo [1] · Ejecutar GET dinámicamente

```python probar
r = requests.request("GET", BASE + "/orders/101", timeout=5)
print(r.status_code)
```

Útil si el método se determina por configuración.

### Resultado

200\.

## Para recordar

Útil si el método se determina por configuración.
