---
titulo: create_window_function()
orden: 40
busqueda:
  - create_window_function
  - inverse
  - value
  - ventana
plantilla: curso
---

## Explicación

Registra una función agregada de ventana con step, inverse, value y finalize.

## Ejemplo [1] · Calcular una suma móvil de dos pedidos

```python probar
class SumaMovil:
    def __init__(self):
        self.total = 0
    def step(self, valor):
        self.total += valor
    def inverse(self, valor):
        self.total -= valor
    def value(self):
        return self.total
    def finalize(self):
        return self.total
con.create_window_function("suma_movil", 1, SumaMovil)
print(con.execute("SELECT id, suma_movil(monto) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) FROM pedidos ORDER BY id").fetchall())
```

El marco incluye la fila actual y la anterior.

### Resultado

`[(101, 12000), (102, 20000), (103, 23000), (104, 20000), (105, 13000)]`.

## Para recordar

inverse retira una fila que sale del marco; value devuelve el acumulado actual.

## Nota

Python 3.11+ y SQLite 3.25+. El ejemplo supone montos no nulos.
