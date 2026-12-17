---
titulo: TooManyRedirects
orden: 70
busqueda:
  - redirect loop
  - max_redirects
plantilla: curso
---

## Explicación

Se lanza cuando una petición supera el máximo de redirecciones.

## Ejemplo [1] · Detener un ciclo de redirecciones

```python probar
with requests.Session() as s:
    s.max_redirects = 2
    try:
        s.get(BASE + "/loop", timeout=5)
    except requests.exceptions.TooManyRedirects:
        print("Ciclo detectado")
```

Configura el límite en Session.max_redirects.

### Resultado

Ciclo detectado.

## Para recordar

Configura el límite en Session.max_redirects.
