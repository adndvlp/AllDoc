---
titulo: Organización y pruebas
orden: 10
busqueda:
  - connection factory
  - repository
  - modularización
plantilla: curso
---

## Explicación

Separa configuración, acceso a datos y lógica de negocio para reutilizar funciones y facilitar pruebas.

## Ejemplo [1] · Definir una función de lectura reutilizable

```python
def nombre_cliente(key):
    with abrir() as cnx, cnx.cursor() as cur:
        cur.execute("SELECT name FROM customers WHERE customer_id=%s", (key,))
        row = cur.fetchone()
        return None if row is None else row[0]
print(nombre_cliente(1))
```

### Resultado

Ana.

## Para recordar

Una función debe dejar claro quién abre, confirma y cierra la conexión.
