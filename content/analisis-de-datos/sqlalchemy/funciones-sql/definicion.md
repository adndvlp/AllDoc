---
titulo: Funciones SQL y operaciones
orden: 10
busqueda:
  - Definición
  - Redondear el promedio
plantilla: curso
---

## Explicación

func construye llamadas a funciones de la base. SQLAlchemy genera la expresión, pero el motor decide si admite la función.

## Ejemplo [1] · Redondear el promedio

```python probar
valor(select(func.round(func.avg(pedidos.c.monto),2)))
```

func no ejecuta funciones Python sobre filas.

### Resultado · Ver resultado

147.14

## Para recordar

func no ejecuta funciones Python sobre filas.
