---
titulo: executemany
orden: 70
busqueda:
  - executemany
  - Insertar dos clientes
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

Ejecuta la misma sentencia para varios conjuntos de parámetros sin construir SQL manualmente para cada fila.

## Ejemplo [1] · Insertar dos clientes

```python
cur.executemany("INSERT INTO clientes VALUES (%s,%s,%s)", [(9,"Eva",None),(10,"Leo","España")])
print(cur.rowcount)
```

El segundo argumento es una secuencia de tuplas o diccionarios.

### Resultado

`2`; los cambios quedan pendientes de confirmación.

## Para recordar

El segundo argumento es una secuencia de tuplas o diccionarios.
