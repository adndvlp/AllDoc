---
titulo: Event hooks
orden: 40
busqueda:
  - hooks
  - response hook
plantilla: curso
---

## Explicación

Un hook response ejecuta una función al recibir la respuesta. Puede inspeccionarla o transformarla.

## Ejemplo [1] · Registrar códigos recibidos

```python probar
def report(r, *args, **kwargs):
    print(r.status_code)
with requests.Session() as s:
    s.hooks["response"].append(report)
    s.get(BASE + "/orders/101", timeout=5)
```

Evita registrar cuerpos o encabezados sensibles.

### Resultado

200\.

## Para recordar

Evita registrar cuerpos o encabezados sensibles.
