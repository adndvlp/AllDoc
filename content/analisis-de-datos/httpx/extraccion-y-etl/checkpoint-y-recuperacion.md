---
titulo: Checkpoint y recuperación
orden: 40
busqueda:
  - checkpoint
  - reanudar
  - cursor
  - recuperación
plantilla: curso
---

## Explicación

Persiste el cursor o marcador después de guardar cada lote correctamente. Una carga idempotente permite reanudar sin duplicar registros.

## Ejemplo [1] · Guardar un marcador de progreso

```python probar
with TemporaryDirectory() as tmp:
    p = Path(tmp) / "checkpoint.json"
    with demo() as c:
        d = c.get("/pedidos").raise_for_status().json()
        (Path(tmp) / "lote.json").write_text(json.dumps(d["items"]))
        p.write_text(json.dumps({"cursor": d["next_cursor"]}))
        cursor = json.loads(p.read_text())["cursor"]
        print(c.get("/pedidos", params={"cursor": cursor}).json()["items"][0]["id"])
```

No avances el checkpoint antes de confirmar la escritura del lote.

### Resultado

`3`; ejemplo local de reanudación, no una transacción atómica entre archivos.

## Para recordar

No avances el checkpoint antes de confirmar la escritura del lote.
