---
titulo: try, except, else y finally
orden: 60
busqueda:
  - try except else finally
  - rollback
plantilla: curso
---

## Explicación

except maneja el fallo; else se ejecuta si no hubo excepción; finally libera recursos.

## Ejemplo [1] · Confirmar solo si no hubo error

```python
cnx = abrir()
try:
    with cnx.cursor() as cur:
        cur.execute("CREATE TEMPORARY TABLE lab_err (id INT PRIMARY KEY)")
        cur.execute("INSERT INTO lab_err VALUES (1)")
except mysql.connector.Error:
    cnx.rollback()
    raise
else:
    cnx.commit()
    print("confirmado")
finally:
    cnx.close()
```

### Resultado

confirmado; se libera la conexión.

## Para recordar

Si una operación de escritura falla, revierte la transacción antes de reutilizarla.
