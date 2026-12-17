---
titulo: Binarios, codificación y hashing
orden: 40
busqueda:
  - Binarios
  - codificación y hashing
  - codificar un texto
  - json y otros tipos
plantilla: curso
---

## Explicación

encode/decode convierten texto y bytes; base64/unbase64 representan bytes como texto; hash, xxhash64, md5 y sha2 generan huellas.

## Ejemplo [1] · Codificar un texto

```python
spark.range(1).select(F.base64(F.encode(F.lit("MX"),"UTF-8")).alias("encoded")).show()
```

### Resultado

TVg=.

## Para recordar

Una huella no garantiza unicidad ni anonimización de datos personales.
