---
titulo: Hilos, procesos y sesiones
orden: 60
busqueda:
  - Hilos, procesos y sesiones
  - Crear dos sesiones independientes
plantilla: curso
---

## Explicación

Engine y pool pueden reutilizarse en un proceso; Connection y Session no se comparten simultáneamente. Tras fork, evita reutilizar conexiones heredadas.

## Ejemplo [1] · Crear dos sesiones independientes

```python probar
with Session(engine) as a, Session(engine) as b:
    print(a is b) 
```

Una sesión por hilo o tarea; motor por proceso o dispose(close=False) en hijo.

### Resultado · Ver resultado

False

## Para recordar

Una sesión por hilo o tarea; motor por proceso o dispose(close=False) en hijo.

## Nota

No ejecutes transacciones concurrentes sobre el mismo SQLite en memoria de este ejemplo.
