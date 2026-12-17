---
titulo: Pool de conexiones y concurrencia
orden: 10
busqueda:
  - Definición
  - Identificar el pool de SQLite en memoria
plantilla: curso
---

## Explicación

El pool reutiliza conexiones físicas para evitar abrir una por consulta. Un Engine puede compartirse; cada hilo o tarea debe manejar su propia Connection o Session.

## Ejemplo [1] · Identificar el pool de SQLite en memoria

```python probar
print(type(engine.pool).__name__)
```

Devuelve conexiones al pool al terminar.

### Resultado · Ver resultado

SingletonThreadPool

## Para recordar

Devuelve conexiones al pool al terminar.
