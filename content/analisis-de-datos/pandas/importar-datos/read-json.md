---
titulo: read_json
orden: 50
busqueda:
  - read_json
  - leer registros json
  - pandas importar datos
plantilla: curso
---

## Explicación

Lee JSON; orient='records' interpreta una lista de objetos como filas.

## Ejemplo [1] · Leer registros JSON

```python probar
pd.read_json(StringIO('[{"id":1,"monto":100},{"id":2,"monto":200}]'), orient='records')
```

La orientación debe coincidir con la estructura.

### Resultado · Ver resultado en pandas 2.2.3

```text
   id  monto
0   1    100
1   2    200
```

## Para recordar

La orientación debe coincidir con la estructura.
