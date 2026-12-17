---
titulo: Valores repetidos y None
orden: 30
busqueda:
  - params lista
  - None
  - multivalor
plantilla: curso
---

## Explicación

Una lista genera un parámetro repetido por cada elemento. Los valores None en un diccionario params se omiten.

## Ejemplo [1] · Enviar filtros repetidos

```python probar
r = requests.get(BASE + "/echo", params={"status": ["completed", "cancelled"], "unused": None}, timeout=5)
print(r.json()["query"])
```

None no se envía como texto null.

### Resultado

{'status': ['completed', 'cancelled']}.

## Para recordar

None no se envía como texto null.
