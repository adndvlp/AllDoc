---
titulo: Deserialización
orden: 10
busqueda:
  - decodificar
  - parsear
  - leer JSON
plantilla: curso
---

## Explicación

Deserializar convierte un documento JSON en valores Python para poder consultarlos o modificarlos.

## Ejemplo [1] · Obtener registros

```python probar
datos = json.loads(texto)
print(len(datos), datos[0]["id"])
```

El arreglo pasa a ser una lista.

### Resultado

`3 101`.

## Para recordar

`loads` recibe contenido; `load` recibe un archivo abierto.
