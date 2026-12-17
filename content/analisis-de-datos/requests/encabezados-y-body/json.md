---
titulo: json
orden: 50
busqueda:
  - json payload
  - post dict
plantilla: curso
---

## Explicación

Serializa automáticamente objetos Python a JSON y establece Content-Type si no se fijó.

## Ejemplo [1] · Enviar importe y estado

```python probar
r = requests.post(BASE + "/orders", json={"amount": 500, "status": "completed"}, timeout=5)
print(r.json()["body"]["amount"])
```

Usa json= para objetos JSON, no data= con un diccionario.

### Resultado

500\.

## Para recordar

Usa json= para objetos JSON, no data= con un diccionario.
