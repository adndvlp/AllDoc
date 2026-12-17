---
titulo: Datos de API y validación
orden: 10
busqueda:
  - JSON
  - XML
  - HTML
  - CSV
  - esquema
plantilla: curso
---

## Explicación

El formato del cuerpo y la estructura de los registros dependen de la API. HTTPX transporta datos; Python y otras bibliotecas los interpretan.

## Ejemplo [1] · Extraer un campo JSON anidado

```python probar
with demo() as c:
    d = c.get("/pedidos").raise_for_status().json()
    print(d["items"][0]["cliente"])
```

Comprueba el contrato y el estado antes de transformar.

### Resultado

`Ana`.

## Para recordar

Comprueba el contrato y el estado antes de transformar.
