---
titulo: close() y closing()
orden: 50
busqueda:
  - close
  - cerrar conexión
  - contextlib
plantilla: curso
---

## Explicación

Cierran recursos aunque ocurra una excepción si se usa `closing` como administrador de contexto.

## Ejemplo [1] · Cerrar automáticamente una conexión

```python probar
with closing(abrir_demo()) as db:
    print(db.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

`with con` por sí solo administra transacciones, no cierra la conexión.

### Resultado

`(4,)`; la conexión se cierra al salir.

## Para recordar

Cerrar no equivale a confirmar una transacción.
