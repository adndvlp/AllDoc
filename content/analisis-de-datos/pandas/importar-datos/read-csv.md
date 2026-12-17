---
titulo: read_csv
orden: 20
busqueda:
  - read_csv
  - leer csv desde texto
  - pandas importar datos
plantilla: curso
---

## Explicación

Lee datos delimitados; sep define el separador y encoding la codificación.

## Ejemplo [1] · Leer CSV desde texto

```python probar
pd.read_csv(StringIO('id,monto\n1,100\n2,200'))
```

Revisa encabezados, delimitador y tipos.

### Resultado · Ver resultado en pandas 2.2.3

```text
   id  monto
0   1    100
1   2    200
```

## Para recordar

Revisa encabezados, delimitador y tipos.
