---
titulo: Errores y diagnóstico
orden: 10
busqueda:
  - sqlite3.Error
  - try except
plantilla: curso
---

## Explicación

sqlite3 usa excepciones para distinguir errores de datos, SQL y uso de la API.

## Ejemplo [1] · Capturar una consulta inválida

```python probar
try:
    con.execute("SELECT * FROM inexistente")
except sqlite3.Error as exc:
    print(type(exc).__name__)
```

Error es la base de las excepciones del módulo salvo Warning.

### Resultado

`OperationalError`.

## Para recordar

Captura el error más específico posible.
