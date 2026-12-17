---
titulo: Session.params y métodos
orden: 40
busqueda:
  - session params
  - session.post
plantilla: curso
---

## Explicación

Session permite configurar parámetros predeterminados y usar get, post, put y demás métodos.

## Ejemplo [1] · Reutilizar el tamaño de página

```python probar
with requests.Session() as s:
    s.params = {"limit": 1}
    print(len(s.get(BASE + "/orders", timeout=5).json()["data"]))
```

No existe un timeout predeterminado configurable simplemente asignando s.timeout.

### Resultado

1\.

## Para recordar

No existe un timeout predeterminado configurable simplemente asignando s.timeout.
