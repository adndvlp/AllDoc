---
titulo: Watermarks y checkpoints
orden: 30
busqueda:
  - checkpoint
  - watermark
  - updated_at
plantilla: curso
---

## Explicación

Un watermark identifica el último punto confirmado; un checkpoint permite reanudar la extracción tras un fallo.

## Ejemplo [1] · Calcular el siguiente watermark

```python probar
r = requests.get(BASE + "/orders", params={"limit": 10}, timeout=5)
r.raise_for_status()
rows = r.json()["data"]
watermark = max((x["updated_at"], x["id"]) for x in rows)
print(watermark)
```

Avanza el punto solo después de persistir datos; contempla empates y retrasos.

### Resultado

('2026-08-04', 104); todavía no se guarda el checkpoint.

## Para recordar

Avanza el punto solo después de persistir datos; contempla empates y retrasos.
