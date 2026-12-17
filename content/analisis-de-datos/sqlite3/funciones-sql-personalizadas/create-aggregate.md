---
titulo: create_aggregate()
orden: 30
busqueda:
  - create_aggregate
  - step
  - finalize
plantilla: curso
---

## Explicación

Registra una agregación cuya clase implementa step y finalize.

## Ejemplo [1] · Sumar montos que superan 10000

```python probar
class SumaAlta:
    def __init__(self):
        self.total = 0
    def step(self, monto):
        if monto is not None and monto > 10000:
            self.total += monto
    def finalize(self):
        return self.total
con.create_aggregate("suma_alta", 1, SumaAlta)
print(con.execute("SELECT suma_alta(monto) FROM pedidos").fetchone())
```

SQLite crea una instancia por grupo y llama step por fila.

### Resultado

`(27000,)`.

## Para recordar

step acumula filas; finalize devuelve el resultado.
