---
titulo: Funciones SQL personalizadas
orden: 10
busqueda:
  - create_function
  - UDF
  - funciones personalizadas
plantilla: curso
---

## Explicación

SQLite puede ejecutar funciones Python registradas en una conexión para calcular valores dentro de SQL.

## Ejemplo [1] · Calcular un impuesto de ejemplo

```python probar
con.create_function("impuesto", 1, lambda monto: monto * 16 // 100)
print(con.execute("SELECT impuesto(monto) FROM pedidos WHERE id = 101").fetchone())
```

El cálculo usa centavos enteros y trunca fracciones de centavo para este ejemplo.

### Resultado

`(1920,)`.

## Para recordar

El registro pertenece a la conexión.
