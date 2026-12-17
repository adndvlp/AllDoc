---
titulo: Limit y offset
orden: 30
busqueda:
  - limit offset
  - desplazamiento
plantilla: curso
---

## Explicación

limit controla el tamaño y offset cuántos registros saltar. El servidor debe ofrecer un orden estable.

## Ejemplo [1] · Avanzar por desplazamiento

```python probar
rows = []
for offset in range(0, 20, 2):
    r = requests.get(BASE + "/orders", params={"limit": 2, "offset": offset}, timeout=5)
    r.raise_for_status()
    payload = r.json()
    rows.extend(payload["data"])
    if not payload["next"]:
        break
else:
    raise RuntimeError("Límite de páginas")
print(len(rows))
```

Las inserciones concurrentes pueden provocar omisiones o duplicados.

### Resultado

4\.

## Para recordar

Las inserciones concurrentes pueden provocar omisiones o duplicados.
