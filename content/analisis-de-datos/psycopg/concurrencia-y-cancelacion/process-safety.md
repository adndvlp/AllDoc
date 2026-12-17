---
titulo: Process safety
orden: 30
busqueda:
  - Process safety
  - Abrir una conexión dentro de un proceso
  - Concurrencia y cancelación
plantilla: curso
---

## Explicación

Una conexión no se comparte de forma segura entre procesos creados por fork. Cada proceso debe abrir sus propias conexiones.

## Ejemplo [1] · Abrir una conexión dentro de un proceso

```python
# Ejecutar como archivo .py, no como fragmento dentro de un notebook.
import multiprocessing as mp
def hijo():
    with psycopg.connect(DSN) as c:
        print(c.execute("SELECT 1").fetchone())
if __name__ == "__main__":
    p = mp.Process(target=hijo)
    p.start()
    p.join()
    print(p.exitcode)
```

Crear el pool o la conexión después de iniciar el proceso hijo.

### Resultado

`(1,)` y `0` si el hijo conecta correctamente.

## Para recordar

Crear el pool o la conexión después de iniciar el proceso hijo.

## Nota

En el archivo incluye los imports y la definición de DSN a nivel de módulo, pero no la preparación destructiva del dataset.
