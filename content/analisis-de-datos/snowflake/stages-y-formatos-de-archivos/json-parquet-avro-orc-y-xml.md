---
titulo: JSON, Parquet, Avro, ORC y XML
orden: 50
busqueda:
  - JSON, Parquet, Avro, ORC y XML
  - crear formatos para dos fuentes
plantilla: curso
---

## Explicación

Los formatos estructurados o semiestructurados requieren opciones de lectura específicas; Parquet conserva tipos y almacena por columnas.

## Ejemplo [1] · Crear formatos para dos fuentes

```sql
CREATE OR REPLACE FILE FORMAT DEMO_JSON TYPE=JSON;
CREATE OR REPLACE FILE FORMAT DEMO_PARQUET TYPE=PARQUET;
```

### Resultado

Dos formatos registrados; AVRO, ORC y XML también tienen tipos de formato propios.

## Para recordar

No uses opciones CSV para formatos binarios.
