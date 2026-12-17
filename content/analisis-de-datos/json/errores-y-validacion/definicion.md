---
titulo: Errores y validación
orden: 10
busqueda:
  - validar JSON
  - try except
  - calidad
plantilla: curso
---

## Explicación

Un JSON puede ser sintácticamente válido y aun así tener datos incorrectos para el negocio. Separa errores de lectura, de sintaxis y de estructura.

## Ejemplo [1] · Detectar estructura inesperada

```python probar
v = json.loads('{"monto": "80"}')
print(isinstance(v["monto"], (int, float)))
```

El monto es texto, no número.

### Resultado

`False`.

## Para recordar

Parsear correctamente no garantiza datos correctos.
