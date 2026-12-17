---
titulo: Importar datos
orden: 10
busqueda:
  - importar datos
  - qué es importar datos
  - cómo usar importar datos en pandas
plantilla: curso
---

## Explicación

Las funciones read_* crean DataFrames desde archivos, texto o consultas.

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

Leer no modifica el archivo de origen.
