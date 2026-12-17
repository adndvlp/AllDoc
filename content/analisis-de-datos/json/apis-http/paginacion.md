---
titulo: Paginación
orden: 50
busqueda:
  - pagination
  - next
  - cursor
  - API
plantilla: curso
---

## Explicación

Una API paginada divide registros en respuestas. El indicador de página siguiente puede ser una URL, un número o un cursor.

## Ejemplo [1] · Recorrer páginas simuladas

```python probar
paginas = {
    1: '{"data":[{"id":101},{"id":102}],"next":2}',
    2: '{"data":[{"id":103}],"next":null}'
}
pagina = 1
registros = []
while pagina is not None:
    r = json.loads(paginas[pagina])
    registros.extend(r["data"])
    pagina = r["next"]
print([r["id"] for r in registros])
```

Se simula una API con dos páginas; no se necesita red.

### Resultado

`[101, 102, 103]`.

## Para recordar

Sigue el contrato, controla errores y limita el número de páginas.

## Nota

En una API real, establece timeout, verifica códigos HTTP y evita ciclos de cursores.
