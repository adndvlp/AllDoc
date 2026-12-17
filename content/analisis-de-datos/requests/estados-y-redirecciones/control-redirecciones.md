---
titulo: allow_redirects, history e is_redirect
orden: 70
busqueda:
  - history
  - redirect false
  - is_permanent_redirect
plantilla: curso
---

## Explicación

allow_redirects=False devuelve la redirección sin seguirla; history conserva las respuestas previas. is_redirect indica una redirección con Location.

## Ejemplo [1] · Comparar redirección y destino

```python probar
a = requests.get(BASE + "/redirect", allow_redirects=False, timeout=5)
b = requests.get(BASE + "/redirect", timeout=5)
print(a.is_redirect, a.is_permanent_redirect, [x.status_code for x in b.history])
```

El 302 inicial y el 200 final son respuestas distintas.

### Resultado

True False [302].

## Para recordar

El 302 inicial y el 200 final son respuestas distintas.
