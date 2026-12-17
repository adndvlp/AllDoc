---
titulo: Parámetros y seguridad
orden: 10
busqueda:
  - Definición
  - Filtrar con parámetro nombrado
plantilla: curso
---

## Explicación

Los parámetros separan el SQL de los valores y permiten que el driver los trate como datos.

## Ejemplo [1] · Filtrar con parámetro nombrado

```python probar
ver(text("SELECT nombre FROM clientes WHERE pais = :pais ORDER BY id"), {"pais":"MX"})
```

No concatenes entradas del usuario dentro de SQL.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Luis',)]
```

## Para recordar

No concatenes entradas del usuario dentro de SQL.
