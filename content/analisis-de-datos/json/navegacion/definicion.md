---
titulo: Navegación y transformación
orden: 10
busqueda:
  - acceder JSON
  - nested JSON
  - extraer campos
plantilla: curso
---

## Explicación

Después de deserializar, trabajas con listas y diccionarios normales de Python.

## Ejemplo [1] · Extraer un nombre

```python probar
datos = json.loads(texto)
print(datos[0]["cliente"]["nombre"])
```

Primero el índice del pedido, después las claves.

### Resultado

`Ana`.

## Para recordar

Primero interpreta el texto; después usa operaciones Python.
