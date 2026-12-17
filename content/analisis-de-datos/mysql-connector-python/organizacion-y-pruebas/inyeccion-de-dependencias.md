---
titulo: Inyección de dependencias
orden: 20
busqueda:
  - dependency injection
  - repository
  - factory
plantilla: curso
---

## Explicación

Recibe una conexión o una fábrica como argumento en lugar de acoplar la función a una configuración global.

## Ejemplo [1] · Consultar con una conexión proporcionada

```python
def contar(cnx):
    with cnx.cursor() as cur:
        cur.execute("SELECT COUNT(*) FROM orders")
        return cur.fetchone()[0]
with abrir() as cnx:
    print(contar(cnx))
```

### Resultado

5\.

## Para recordar

El código que recibe una conexión no debe cerrarla si no es su propietario.
