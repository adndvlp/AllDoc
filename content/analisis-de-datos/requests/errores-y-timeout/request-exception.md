---
titulo: RequestException y finally
orden: 90
busqueda:
  - try except finally
  - excepción general
plantilla: curso
---

## Explicación

RequestException es la base de las excepciones propias de Requests. Captura primero los tipos específicos. finally se ejecuta al salir del bloque.

## Ejemplo [1] · Manejar un fallo sin perder la causa

```python probar
try:
    r = requests.get(BASE + "/status/500", timeout=5)
    r.raise_for_status()
except requests.exceptions.RequestException as e:
    print(type(e).__name__)
finally:
    print("Fin")
```

No ocultes errores ni devuelvas datos vacíos como si fueran correctos.

### Resultado

HTTPError y Fin, en líneas separadas.

## Para recordar

No ocultes errores ni devuelvas datos vacíos como si fueran correctos.
