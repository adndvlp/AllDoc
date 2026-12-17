---
titulo: Variantes de cursores y resultados grandes
orden: 10
busqueda:
  - Definición
  - Comparar cursor normal y nombrado
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

Psycopg ofrece cursores que varían en dónde vinculan parámetros y dónde conservan los resultados.

## Ejemplo [1] · Comparar cursor normal y nombrado

```python
with conn.cursor() as a, conn.cursor(name="demo") as b:
    print(type(a).__name__, type(b).__name__)
```

Elegir según tamaño de consulta, compatibilidad y uso de memoria.

### Resultado

`Cursor ServerCursor`.

## Para recordar

Elegir según tamaño de consulta, compatibilidad y uso de memoria.
