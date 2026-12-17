---
titulo: Copias y exportación de bases
orden: 10
busqueda:
  - backup
  - iterdump
  - serialize
plantilla: curso
---

## Explicación

El módulo permite copiar una base completa o exportar su contenido a SQL o bytes.

## Ejemplo [1] · Copiar la demo a otra conexión

```python probar
with closing(sqlite3.connect(":memory:")) as destino:
    con.backup(destino)
    print(destino.execute("SELECT COUNT(*) FROM pedidos").fetchone())
```

backup copia el contenido de la base seleccionada.

### Resultado

`(5,)`.

## Para recordar

Una copia de base no es lo mismo que exportar una consulta.
