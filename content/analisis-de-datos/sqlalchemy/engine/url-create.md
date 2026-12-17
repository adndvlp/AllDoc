---
titulo: URL.create()
orden: 30
busqueda:
  - URL.create()
  - Construir una URL PostgreSQL sin abrir conexión
plantilla: curso
---

## Explicación

Construye la URL con argumentos separados, sin escapar manualmente contraseñas con símbolos.

## Ejemplo [1] · Construir una URL PostgreSQL sin abrir conexión

```python probar
u = sa.URL.create("postgresql+psycopg", username="analista", password="ejemplo@local", host="localhost", port=5432, database="ventas")
print(u.render_as_string(hide_password=True))
```

No imprimas contraseñas ni las subas al repositorio.

### Resultado · Ver resultado

postgresql+psycopg://analista:***@localhost:5432/ventas

## Para recordar

No imprimas contraseñas ni las subas al repositorio.
