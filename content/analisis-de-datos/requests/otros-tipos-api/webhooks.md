---
titulo: Webhooks
orden: 50
busqueda:
  - webhook
  - eventos
  - callback
plantilla: curso
---

## Explicación

Un webhook envía notificaciones HTTP a un receptor. Requests puede enviar una notificación, pero no es un servidor que escuche webhooks.

## Ejemplo [1] · Enviar un evento a un receptor simulado

```python probar
r = requests.post(BASE + "/echo", json={"event": "order.completed", "id": 101}, timeout=5)
print(r.json()["body"]["event"])
```

El receptor debe validar firmas y protegerse de reenvíos.

### Resultado

order.completed; el receptor demo devuelve el evento, no valida firmas.

## Para recordar

El receptor debe validar firmas y protegerse de reenvíos.
