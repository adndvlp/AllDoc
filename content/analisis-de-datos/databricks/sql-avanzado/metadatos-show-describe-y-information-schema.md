---
titulo: "Metadatos: SHOW, DESCRIBE y INFORMATION_SCHEMA"
orden: 80
busqueda:
  - show
  - describe extended
  - information_schema
  - metadata
plantilla: curso
---

## Explicación

SHOW enumera objetos; DESCRIBE expone estructura y detalles; information schema permite consultar metadatos con SQL.

## Ejemplo [1] · Contar columnas de customers

```sql
SELECT COUNT(*) AS columnas FROM information_schema.columns WHERE table_schema='alldoc_lab' AND table_name='customers';
```

### Resultado

4 columnas.

## Para recordar

Los metadatos visibles dependen de tus privilegios.
