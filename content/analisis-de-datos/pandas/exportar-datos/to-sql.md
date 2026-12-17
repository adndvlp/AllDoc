---
titulo: to_sql
orden: 50
busqueda:
  - to_sql
  - crear una tabla de reporte en sqlite
  - pandas exportar datos
plantilla: curso
---

## Explicación

Escribe una tabla mediante una conexión SQL; if_exists controla conflictos.

## Ejemplo [1] · Crear una tabla de reporte en SQLite

```python probar
with sqlite3.connect(':memory:') as con:
    pedidos[['pedido_id','monto']].to_sql('reporte',con,index=False,if_exists='fail')
    resultado = pd.read_sql('SELECT COUNT(*) AS filas FROM reporte',con)
resultado
```

replace elimina y recrea la tabla, append añade filas.

### Resultado · Ver resultado en pandas 2.2.3

```text
   filas
0      7
```

## Para recordar

replace elimina y recrea la tabla, append añade filas.
