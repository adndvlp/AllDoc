---
titulo: Paginación
orden: 10
busqueda:
  - pagination
  - next
  - offset
  - cursor
plantilla: curso
---

## Explicación

Una API paginada devuelve solo una parte de los registros por petición. Hay que recorrer las páginas hasta cumplir la condición final.

## Ejemplo [1] · Comparar tamaño y total

```python probar
r = requests.get(BASE + "/orders", timeout=5).json()
print(len(r["data"]), r["total"])
```

No confundas el número de registros recibidos con el total.

### Resultado

2 4.

## Para recordar

No confundas el número de registros recibidos con el total.
