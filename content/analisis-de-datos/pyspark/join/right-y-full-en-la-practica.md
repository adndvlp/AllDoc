---
titulo: RIGHT y FULL en la práctica
orden: 80
busqueda:
  - RIGHT y FULL en la práctica
  - comparar conjuntos con claves faltantes
  - join
plantilla: curso
---

## Explicación

RIGHT es equivalente a LEFT intercambiando los lados; FULL conserva filas sin coincidencia de ambos lados.

## Ejemplo [1] · Comparar conjuntos con claves faltantes

```python
a=spark.createDataFrame([(1,),(2,)],"id INT")
b=spark.createDataFrame([(2,),(3,)],"id INT")
a.join(b,"id","full").orderBy("id").show()
```

### Resultado

1,2,3; con right serían 2,3 y con left serían 1,2.

## Para recordar

Usa claves de prueba que permitan observar la diferencia.
