---
titulo: Serialización
orden: 10
busqueda:
  - serializar
  - encoder
  - exportar
plantilla: curso
---

## Explicación

Serializar convierte objetos Python compatibles en texto JSON, para almacenarlos o intercambiarlos.

## Ejemplo [1] · Convertir un registro

```python probar
s = json.dumps({"id": 101, "pagado": True})
print(s)
```

El booleano se escribe con sintaxis JSON.

### Resultado

`{"id": 101, "pagado": true}`.

## Para recordar

`dumps` devuelve texto; `dump` escribe en un archivo.
