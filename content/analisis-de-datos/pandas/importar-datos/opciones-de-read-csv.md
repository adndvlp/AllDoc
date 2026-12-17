---
titulo: Opciones de read_csv
orden: 30
busqueda:
  - opciones de read_csv
  - conservar ceros iniciales y detectar nulos
  - pandas importar datos
plantilla: curso
---

## Explicación

usecols, dtype, na_values, parse_dates y sep controlan la importación.

## Ejemplo [1] · Conservar ceros iniciales y detectar nulos

```python probar
pd.read_csv(StringIO('id;importe;fecha\n001;NA;2026-02-01'), sep=';', dtype={'id': 'string'}, na_values=['NA'], parse_dates=['fecha'], usecols=['id','importe','fecha'])
```

Define tipos y nulos al ingresar cuando conozcas el esquema.

### Resultado · Ver resultado en pandas 2.2.3

```text
    id  importe      fecha
0  001      NaN 2026-02-01
```

## Para recordar

Define tipos y nulos al ingresar cuando conozcas el esquema.
