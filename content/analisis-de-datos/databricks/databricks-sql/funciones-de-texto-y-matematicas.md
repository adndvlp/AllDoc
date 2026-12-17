---
titulo: Funciones de texto y matemáticas
orden: 70
busqueda:
  - string
  - texto
  - trim
  - concat
  - round
  - abs
  - substring
plantilla: curso
---

## Explicación

Las funciones escalares transforman cada valor sin agrupar filas. Entre ellas UPPER, LOWER, TRIM, SUBSTRING, CONCAT, REPLACE, ROUND, ABS y LENGTH.

## Ejemplo [1] · Normalizar una etiqueta y redondear un ratio

```sql
SELECT UPPER(TRIM(' mx ')) AS pais, ROUND(10.0/3, 2) AS ratio;
```

### Resultado

pais = MX, ratio = 3.33.

## Para recordar

Una función escalar conserva la granularidad.
