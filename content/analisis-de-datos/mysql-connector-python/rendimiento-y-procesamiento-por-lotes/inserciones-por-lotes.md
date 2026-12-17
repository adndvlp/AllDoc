---
titulo: Inserciones por lotes
orden: 30
busqueda:
  - executemany
  - batch
  - packet size
plantilla: curso
---

## Explicación

Divide cargas grandes en grupos de parámetros para reducir viajes sin crear sentencias gigantes.

## Ejemplo [1] · Insertar en lotes de dos

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_batch (id INT PRIMARY KEY)")
    filas = [(i,) for i in range(1,6)]
    for i in range(0,len(filas),2):
        cur.executemany("INSERT INTO lab_batch VALUES (%s)", filas[i:i+2])
    cnx.commit()
    cur.execute("SELECT COUNT(*) FROM lab_batch")
    print(cur.fetchone())
```

### Resultado

(5,).

## Para recordar

Ajusta el tamaño según memoria, max_allowed_packet y duración de la transacción.
