---
titulo: literal_binds y depuración
orden: 30
busqueda:
  - literal_binds y depuración
  - Inspeccionar una consulta con constante
plantilla: curso
---

## Explicación

literal_binds intenta incrustar algunos valores en el SQL compilado para inspección.

## Ejemplo [1] · Inspeccionar una consulta con constante

```python probar
s=select(pedidos.c.id).where(pedidos.c.id==101)
print(s.compile(dialect=engine.dialect,compile_kwargs={"literal_binds":True}))
```

No lo uses como mecanismo de ejecución ni con datos no confiables.

### Resultado · Ver resultado

```text
SELECT pedidos.id 
FROM pedidos 
WHERE pedidos.id = 101
```

## Para recordar

No lo uses como mecanismo de ejecución ni con datos no confiables.
