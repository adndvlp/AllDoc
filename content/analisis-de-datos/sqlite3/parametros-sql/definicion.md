---
titulo: Parámetros SQL
orden: 10
busqueda:
  - binding
  - parámetros
  - SQL injection
plantilla: curso
---

## Explicación

Los parámetros vinculan valores de Python a una sentencia SQL sin construir el texto SQL con esos valores.

## Ejemplo [1] · Filtrar por nombre

```python probar
nombre = "Ana"
print(con.execute("SELECT id FROM clientes WHERE nombre = ?", (nombre,)).fetchone())
```

La coma forma una tupla de un elemento.

### Resultado

`(1,)`.

## Para recordar

Separa instrucciones de valores.
