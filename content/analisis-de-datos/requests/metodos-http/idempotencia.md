---
titulo: Idempotencia
orden: 100
busqueda:
  - idempotencia
  - retry
  - duplicados
plantilla: curso
---

## Explicación

Una operación idempotente tiene el mismo efecto previsto al repetirse. GET, PUT y DELETE son idempotentes por semántica HTTP; POST y PATCH no necesariamente.

## Ejemplo [1] · Preparar una clave de idempotencia

```python probar
p = requests.Request("POST", BASE + "/orders", json={"amount": 500}, headers={"Idempotency-Key": "demo-101"}).prepare()
print(p.headers["Idempotency-Key"])
```

No repitas escrituras sin conocer el contrato de la API.

### Resultado

demo-101; no se envía.

## Para recordar

No repitas escrituras sin conocer el contrato de la API.

## Nota

La clave solo funciona si el servidor implementa esa garantía; la demo no lo hace.
