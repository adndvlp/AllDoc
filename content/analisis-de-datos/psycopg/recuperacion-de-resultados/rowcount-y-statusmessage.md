---
titulo: rowcount y statusmessage
orden: 60
busqueda:
  - rowcount y statusmessage
  - Inspeccionar el resultado de SELECT
  - Recuperación de resultados
plantilla: curso
---

## Explicación

`rowcount` indica cuántas filas conoce el cursor para la operación; `statusmessage` contiene la etiqueta del servidor.

## Ejemplo [1] · Inspeccionar el resultado de SELECT

```python
cur.execute("SELECT id FROM clientes")
print(cur.rowcount, cur.statusmessage)
```

No asumir que rowcount siempre es conocido; para contar datos usar COUNT.

### Resultado

`4 SELECT 4` en cursor ordinario.

## Para recordar

No asumir que rowcount siempre es conocido; para contar datos usar COUNT.

## Nota

Algunos cursores u operaciones pueden devolver `-1` si se desconoce la cantidad.
