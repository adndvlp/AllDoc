---
titulo: interrupt()
orden: 50
busqueda:
  - interrupt
  - cancelar
  - hilos
plantilla: curso
---

## Explicación

Solicita interrumpir operaciones SQL en ejecución desde otro hilo.

## Ejemplo [1] · Interrumpir una consulta activa

```python
import threading
inicio = threading.Event()
fin = threading.Event()

def pausa():
    inicio.set()
    fin.wait(2)
    return 1

def cancelar():
    if inicio.wait(2):
        con.interrupt()
    fin.set()

con.create_function("pausa", 0, pausa)
hilo = threading.Thread(target=cancelar)
hilo.start()
try:
    con.execute("SELECT pausa() FROM pedidos").fetchall()
except sqlite3.OperationalError as exc:
    print(exc.sqlite_errorname)
finally:
    hilo.join()
```

La función de prueba sincroniza la consulta activa con el hilo que solicita la interrupción. Los tiempos máximos de espera evitan que el ejemplo quede bloqueado indefinidamente. Ejecútalo en Python local con soporte de hilos.

### Resultado

`SQLITE_INTERRUPT` cuando se solicita la interrupción durante la consulta.

## Para recordar

No cierres la conexión mientras otro hilo la interrumpe.

## Nota

La cancelación depende del momento en que se solicita; comprueba que la consulta está activa antes de llamar a interrupt().
