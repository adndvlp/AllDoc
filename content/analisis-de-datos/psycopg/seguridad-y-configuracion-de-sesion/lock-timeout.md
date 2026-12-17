---
titulo: lock_timeout
orden: 50
busqueda:
  - lock_timeout
  - Configurar un límite de bloqueo local
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

Limita cuánto espera una instrucción por un bloqueo. Es distinto del tiempo total de ejecución.

## Ejemplo [1] · Configurar un límite de bloqueo local

```python
cur.execute("SET LOCAL lock_timeout='500ms'")
print(cur.execute("SHOW lock_timeout").fetchone())
```

Usarlo cuando esperar indefinidamente por un bloqueo no sea aceptable.

### Resultado

`('500ms',)`.

## Para recordar

Usarlo cuando esperar indefinidamente por un bloqueo no sea aceptable.
