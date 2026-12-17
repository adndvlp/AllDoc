---
titulo: Terminación y deduplicación
orden: 60
busqueda:
  - stop condition
  - duplicados
  - ciclos
plantilla: curso
---

## Explicación

La extracción debe detectar el final y limitar ciclos; deduplicar por ID evita repetir registros, pero no recupera los omitidos.

## Ejemplo [1] · Eliminar un registro repetido

```python probar
r = requests.get(BASE + "/orders", params={"limit": 10}, timeout=5)
r.raise_for_status()
rows = r.json()["data"]
unique = {x["id"]: x for x in rows + rows[:1]}
print(len(unique))
```

Un límite alcanzado sin terminar debe informarse como fallo o extracción parcial.

### Resultado

4 registros únicos de 5 entradas.

## Para recordar

Un límite alcanzado sin terminar debe informarse como fallo o extracción parcial.
