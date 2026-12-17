---
titulo: Códigos de estado y redirecciones
orden: 10
busqueda:
  - HTTP status
  - 2xx 4xx 5xx
plantilla: curso
---

## Explicación

Los códigos HTTP clasifican resultados: 1xx informativos, 2xx éxito, 3xx redirección, 4xx error de cliente y 5xx error de servidor.

## Ejemplo [1] · Clasificar un resultado

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
print(r.status_code // 100)
```

El significado específico depende del código y de la API.

### Resultado

2\.

## Para recordar

El significado específico depende del código y de la API.
