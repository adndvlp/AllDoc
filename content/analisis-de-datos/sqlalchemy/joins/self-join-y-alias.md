---
titulo: Self join y alias()
orden: 60
busqueda:
  - Self join y alias()
  - Encontrar parejas de clientes del mismo país
plantilla: curso
---

## Explicación

Para cruzar una tabla consigo misma, usa alias distintos.

## Ejemplo [1] · Encontrar parejas de clientes del mismo país

```python probar
a=clientes.alias("a")
b=clientes.alias("b")
ver(select(a.c.nombre.label("uno"),b.c.nombre.label("otro")).select_from(a.join(b,and_(a.c.pais==b.c.pais,a.c.id<b.c.id))).order_by(a.c.id,b.c.id))
```

Distingue cada rol en la condición ON.

### Resultado · Ver resultado

```text
('uno', 'otro')
[('Ana', 'Luis'), ('Marta', 'Eva')]
```

## Para recordar

Distingue cada rol en la condición ON.
