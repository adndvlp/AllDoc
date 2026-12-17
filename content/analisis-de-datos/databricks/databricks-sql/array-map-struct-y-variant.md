---
titulo: ARRAY, MAP, STRUCT y VARIANT
orden: 220
busqueda:
  - array
  - map
  - struct
  - variant
  - parse_json
plantilla: curso
---

## Explicación

ARRAY contiene una lista, MAP pares clave-valor y STRUCT campos con nombre. VARIANT admite valores semiestructurados de estructura variable, incluido JSON.

## Ejemplo [1] · Extraer valores anidados

```sql
SELECT array(10,20)[0] AS primero, map('MX',2)['MX'] AS n,
 named_struct('id',1,'name','Ana').name AS nombre;
```

### Resultado

primero=10, n=2, nombre=Ana.

## Para recordar

Usa tipos estructurados si el esquema es conocido.

## Nota

Para VARIANT, `SELECT parse_json('{"id":1}'):id::INT` requiere soporte de VARIANT.
