---
titulo: proxies y variables del entorno
orden: 40
busqueda:
  - proxy
  - HTTP_PROXY
  - NO_PROXY
plantilla: curso
---

## Explicación

proxies permite configurar intermediarios por esquema. HTTP_PROXY, HTTPS_PROXY, ALL_PROXY y NO_PROXY pueden influir en la selección.

## Ejemplo [1] · Preparar una configuración de proxy

```python probar
proxies = {"https": "http://127.0.0.1:3128"}
with requests.Session() as s:
    s.proxies.update(proxies)
    print(s.proxies["https"])
```

No envíes secretos a proxies no confiables.

### Resultado

http://127.0.0.1:3128; no se realiza una petición.

## Para recordar

No envíes secretos a proxies no confiables.

## Nota

Para usarlo debe existir un proxy autorizado en esa dirección. Las variables de entorno pueden prevalecer sobre Session.proxies.
