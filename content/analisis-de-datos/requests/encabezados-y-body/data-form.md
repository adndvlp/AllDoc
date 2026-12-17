---
titulo: "data: formulario"
orden: 60
busqueda:
  - data
  - formulario
  - urlencoded
plantilla: curso
---

## Explicación

data con diccionario se codifica como formulario URL-encoded.

## Ejemplo [1] · Enviar un formulario

```python probar
r = requests.post(BASE + "/echo", data={"country": "MX", "amount": 500}, timeout=5)
print(r.json()["body"])
```

No es lo mismo que JSON.

### Resultado

country=MX&amount=500.

## Para recordar

No es lo mismo que JSON.
