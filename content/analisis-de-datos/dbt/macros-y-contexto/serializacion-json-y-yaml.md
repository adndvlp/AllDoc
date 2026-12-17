---
titulo: Serialización JSON y YAML
orden: 110
busqueda:
  - Serialización JSON y YAML
  - Extraer un valor JSON
plantilla: curso
---

## Explicación

fromjson/fromyaml convierten texto a objetos; tojson/toyaml los serializan.

## Ejemplo [1] · Extraer un valor JSON

```sql
{% set cfg=fromjson('{"threshold": 150}') %}
select {{ cfg['threshold'] }} as threshold
```

Distinguir tipos Jinja del texto SQL generado.

### Resultado

150; toyaml(cfg) o tojson(cfg) devolverían texto serializado.

## Para recordar

Distinguir tipos Jinja del texto SQL generado.
