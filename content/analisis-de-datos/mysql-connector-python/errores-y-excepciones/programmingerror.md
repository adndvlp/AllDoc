---
titulo: ProgrammingError
orden: 30
busqueda:
  - ProgrammingError
  - SQL syntax
plantilla: curso
---

## Explicación

Agrupa errores de programación SQL, como sintaxis inválida o referencias inexistentes.

## Ejemplo [1] · Capturar una instrucción inválida

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    try:
        cur.execute("SELEC 1")
    except mysql.connector.ProgrammingError as exc:
        print(exc.errno)
```

### Resultado

1064\.

## Para recordar

Corrige el SQL; reintentar sin modificarlo no ayuda.
