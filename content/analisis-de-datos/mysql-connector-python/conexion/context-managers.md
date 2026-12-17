---
titulo: Context managers
orden: 70
busqueda:
  - with
  - context manager
  - cierre
plantilla: curso
---

## Explicación

with ejecuta el cierre al salir del bloque, incluso ante excepciones.

## Ejemplo [1] · Limitar el alcance de los recursos

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT 1")
    print(cur.fetchall())
```

### Resultado

[(1,)] y cierre automático.

## Para recordar

Usa commit explícito si quieres conservar cambios.
