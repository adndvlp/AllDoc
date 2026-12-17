---
titulo: literal(), literal_column() y column()
orden: 50
busqueda:
  - literal(), literal_column() y column()
  - Combinar una constante y una expresión
plantilla: curso
---

## Explicación

literal() representa un valor parametrizado; literal_column() representa SQL escrito literalmente; column() crea una referencia de columna sin tabla.

## Ejemplo [1] · Combinar una constante y una expresión

```python probar
ver(select(literal("MX").label("pais"),sa.literal_column("2 + 3").label("total")))
print(select(sa.column("monto")))
```

No pases texto de usuario a literal_column().

### Resultado · Ver resultado

```text
('pais', 'total')
[('MX', 5)]
SELECT monto
```

## Para recordar

No pases texto de usuario a literal_column().
