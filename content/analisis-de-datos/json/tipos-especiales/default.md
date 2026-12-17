---
titulo: default
orden: 40
busqueda:
  - default
  - serialización personalizada
plantilla: curso
---

## Explicación

`default` recibe objetos que no puede serializar el codificador estándar y debe devolver un valor compatible o lanzar `TypeError`.

## Ejemplo [1] · Convertir conjuntos

```python probar
def convertir(obj):
    if isinstance(obj, set):
        return sorted(obj)
    raise TypeError("Tipo no soportado")
print(json.dumps({"canales": {"web", "app"}}, default=convertir))
```

El conjunto se representa mediante una lista ordenada.

### Resultado

`{"canales": ["app", "web"]}`.

## Para recordar

No uses `default=str` indiscriminadamente si necesitas preservar tipos.
