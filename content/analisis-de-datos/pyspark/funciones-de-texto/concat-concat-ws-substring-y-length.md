---
titulo: concat, concat_ws, substring y length
orden: 30
busqueda:
  - concat
  - concat_ws
  - substring y length
  - crear una etiqueta
  - funciones de texto
plantilla: curso
---

## Explicación

`concat` combina valores; `concat_ws` utiliza separador; `substring` extrae texto desde una posición basada en 1; `length` cuenta caracteres.

## Ejemplo [1] · Crear una etiqueta

```python
customers.select(F.concat_ws(" - ", "name", "country").alias("label")).orderBy("label").show(1)
```

### Resultado

Ana - MX.

## Para recordar

concat puede devolver NULL si un argumento es NULL; concat_ws omite cadenas nulas.
