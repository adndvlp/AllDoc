---
titulo: fetchone y Optional
orden: 20
busqueda:
  - fetchone y Optional
  - Buscar un cliente posiblemente ausente
  - Tipado estático
plantilla: curso
---

## Explicación

`fetchone()` puede devolver una fila o None. El tipado obliga a considerar que no haya resultados.

## Ejemplo [1] · Buscar un cliente posiblemente ausente

```python
def nombre_por_id(id: int) -> str | None:
    fila = conn.execute("SELECT nombre FROM clientes WHERE id=%s", (id,)).fetchone()
    return None if fila is None else fila[0]
print(nombre_por_id(1), nombre_por_id(999))
```

Comprobar None antes de indexar.

### Resultado

`Ana None`.

## Para recordar

Comprobar None antes de indexar.
