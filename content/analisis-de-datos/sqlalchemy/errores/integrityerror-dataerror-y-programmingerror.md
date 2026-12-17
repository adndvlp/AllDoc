---
titulo: IntegrityError, DataError y ProgrammingError
orden: 30
busqueda:
  - IntegrityError, DataError y ProgrammingError
  - Detectar una clave foránea inválida
plantilla: curso
---

## Explicación

IntegrityError indica restricciones; DataError suele indicar valores inválidos y ProgrammingError errores de programación SQL. La clasificación exacta depende del driver.

## Ejemplo [1] · Detectar una clave foránea inválida

```python probar
try:
    with engine.begin() as conn:
        conn.execute(insert(pedidos).values(cliente_id=99,monto=20,fecha=date(2026,3,1),estado="completed"))
except sa.exc.IntegrityError:
    print("cliente inexistente")
```

No supongas que todos los motores clasifican el mismo error igual.

### Resultado · Ver resultado

cliente inexistente

## Para recordar

No supongas que todos los motores clasifican el mismo error igual.
