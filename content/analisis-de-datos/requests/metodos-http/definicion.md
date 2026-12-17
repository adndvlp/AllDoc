---
titulo: Métodos HTTP
orden: 10
busqueda:
  - get post put patch delete
plantilla: curso
---

## Explicación

Los métodos expresan la intención de la petición. GET consulta y POST suele enviar datos para crear o procesar.

## Ejemplo [1] · Consultar un registro

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
print(r.json()["id"])
```

La API decide qué métodos acepta.

### Resultado

101\.

## Para recordar

La API decide qué métodos acepta.
