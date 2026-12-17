---
titulo: ETL y validación
orden: 70
busqueda:
  - ETL y validación
  - Deduplicar un lote antes de cargar
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

Un flujo ETL extrae, transforma y carga datos. Antes de escribir, conviene validar campos, claves, tipos y duplicados.

## Ejemplo [1] · Deduplicar un lote antes de cargar

```python
lote = [(9,"Eva"),(9,"Eva"),(10,"Leo")]
unicos = list(dict.fromkeys(lote))
cur.execute("CREATE TEMP TABLE etl_clientes (id int PRIMARY KEY, nombre text)")
cur.executemany("INSERT INTO etl_clientes VALUES (%s,%s)", unicos)
print(cur.execute("SELECT COUNT(*) FROM etl_clientes").fetchone())
```

El controlador ejecuta la carga; las reglas de calidad se deciden según el negocio.

### Resultado

`(2,)`.

## Para recordar

El controlador ejecuta la carga; las reglas de calidad se deciden según el negocio.

## Nota

Si un mismo ID contiene datos contradictorios, definir una regla de resolución en lugar de descartar registros sin revisión.
