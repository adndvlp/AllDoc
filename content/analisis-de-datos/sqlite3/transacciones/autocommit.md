---
titulo: autocommit
orden: 40
busqueda:
  - autocommit
  - PEP 249
  - modo legado
plantilla: curso
---

## Explicación

Controla el manejo de transacciones: False, True o LEGACY_TRANSACTION_CONTROL.

## Ejemplo [1] · Cambiar de modo

```python probar
con.autocommit = False
print(con.in_transaction)
con.autocommit = True
print(con.in_transaction)
```

Cambiar a True confirma cambios pendientes; commit() y rollback() no tienen efecto en True.

### Resultado

`True`, `False`.

## Para recordar

False requiere commit o rollback; True deja el control al motor; legado conserva las reglas históricas.

## Nota

Python 3.12+. En 3.13–3.14 el valor por defecto es LEGACY_TRANSACTION_CONTROL. Indica el modo explícitamente.
