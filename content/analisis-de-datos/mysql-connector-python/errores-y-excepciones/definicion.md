---
titulo: Errores y excepciones
orden: 10
busqueda:
  - Error
  - try except
plantilla: curso
---

## Explicación

mysql.connector.Error es la base de las excepciones del controlador. Captura los errores que sepas gestionar.

## Ejemplo [1] · Capturar un error SQL

```python
try:
    with abrir() as cnx, cnx.cursor() as cur:
        cur.execute("SELECT columna_inexistente FROM customers")
except mysql.connector.Error as exc:
    print(exc.errno)
```

### Resultado

1054\.

## Para recordar

No ocultes excepciones ni continúes como si la operación hubiera funcionado.
