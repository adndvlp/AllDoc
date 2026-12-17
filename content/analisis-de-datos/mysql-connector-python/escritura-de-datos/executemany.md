---
titulo: executemany()
orden: 50
busqueda:
  - executemany
  - bulk insert
plantilla: curso
---

## Explicación

Ejecuta una operación para una secuencia de parámetros. Puede optimizar INSERT agrupando valores.

## Ejemplo [1] · Insertar tres filas juntas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_write (id INT PRIMARY KEY, name VARCHAR(40))")
    cur.executemany("INSERT INTO lab_write VALUES (%s,%s)", [(1,"Ana"),(2,"Luis"),(3,"Marta")])
    print(cur.rowcount)
```

### Resultado

3\.

## Para recordar

No es para múltiples instrucciones distintas.
