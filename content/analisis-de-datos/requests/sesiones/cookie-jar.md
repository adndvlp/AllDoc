---
titulo: cookies y RequestsCookieJar
orden: 20
busqueda:
  - cookies
  - cookiejar
plantilla: curso
---

## Explicación

cookies permite enviar cookies; RequestsCookieJar conserva nombre, valor y restricciones de dominio y ruta.

## Ejemplo [1] · Enviar una cookie manualmente

```python probar
jar = requests.cookies.RequestsCookieJar()
jar.set("sid", "demo", domain="127.0.0.1", path="/")
r = requests.get(BASE + "/cookie", cookies=jar, timeout=5)
print(r.json()["cookie"])
```

Una cookie de sesión puede ser una credencial.

### Resultado

sid=demo.

## Para recordar

Una cookie de sesión puede ser una credencial.
