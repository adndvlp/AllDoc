---
titulo: Valores únicos y calidad
orden: 10
busqueda:
  - Valores únicos y calidad
  - mostrar estados únicos
  - valores unicos y calidad
plantilla: curso
---

## Explicación

`distinct()` elimina filas repetidas completas; `dropDuplicates()` permite indicar las claves para detectar repetición.

## Ejemplo [1] · Mostrar estados únicos

```python
orders.select("status").distinct().orderBy("status").show()
```

### Resultado

cancelled, completed.

## Para recordar

No deduzcas que dos registros son iguales solo por coincidir en un campo.
