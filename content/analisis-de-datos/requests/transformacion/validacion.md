---
titulo: Validación de estructura
orden: 60
busqueda:
  - schema validation
  - contrato
  - campos
plantilla: curso
---

## Explicación

Antes de usar JSON, comprueba tipos y claves obligatorias. Una API puede devolver errores de negocio con HTTP 200.

## Ejemplo [1] · Verificar los registros recibidos

```python probar
r = requests.get(BASE + "/orders", timeout=5)
r.raise_for_status()
rows = r.json()["data"]
if not isinstance(rows, list) or not all(isinstance(x, dict) and {"id", "amount"} <= x.keys() for x in rows):
    raise ValueError("Esquema inesperado")
print(len(rows))
```

Una estructura distinta debe producir un error visible.

### Resultado

2\.

## Para recordar

Una estructura distinta debe producir un error visible.
