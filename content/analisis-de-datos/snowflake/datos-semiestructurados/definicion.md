---
titulo: Datos semiestructurados
orden: 10
busqueda:
  - Datos semiestructurados
  - Definición
  - consultar un atributo json
plantilla: curso
---

## Explicación

VARIANT conserva valores de estructura flexible, incluidos objetos y arreglos, sin exigir una columna física por atributo.

## Ejemplo [1] · Consultar un atributo JSON

```sql
SELECT EVENT_ID,PAYLOAD:event::VARCHAR AS EVENT FROM EVENTS ORDER BY EVENT_ID;
```

### Resultado

1:purchase,2:visit.

## Para recordar

Extraer una propiedad devuelve VARIANT; convierte a tipo escalar para calcular.
