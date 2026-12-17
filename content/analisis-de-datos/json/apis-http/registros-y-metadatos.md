---
titulo: Extraer registros y metadatos
orden: 40
busqueda:
  - data
  - results
  - metadata
  - nested API
plantilla: curso
---

## Explicación

Una API puede devolver un objeto envolvente con registros en una clave y metadatos como total o página en otras.

## Ejemplo [1] · Separar datos y total

```python probar
respuesta = json.loads('{"data":[{"id":101}],"meta":{"total":3}}')
print(respuesta["data"], respuesta["meta"]["total"])
```

`data` contiene la página, no todos los registros necesariamente.

### Resultado

`[{'id': 101}] 3`.

## Para recordar

Inspecciona el contrato antes de asumir que la raíz es una lista.
