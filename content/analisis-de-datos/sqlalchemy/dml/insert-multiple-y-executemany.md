---
titulo: INSERT múltiple y executemany
orden: 20
busqueda:
  - INSERT múltiple y executemany
  - Cargar dos productos en bloque
plantilla: curso
---

## Explicación

Una lista de diccionarios en execute() permite ejecutar DML con varios conjuntos de parámetros.

## Ejemplo [1] · Cargar dos productos en bloque

```python probar
with engine.begin() as conn:
    conn.execute(insert(productos),[dict(id=4,nombre="Mesa",categoria="Hogar",precio=400),dict(id=5,nombre="Cable",categoria="Tech",precio=30)])
valor(select(func.count()).select_from(productos))
```

Usa claves compatibles en todos los diccionarios.

### Resultado · Ver resultado

5

## Para recordar

Usa claves compatibles en todos los diccionarios.
