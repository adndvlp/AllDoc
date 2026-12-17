---
titulo: DB-API 2.0
orden: 50
busqueda:
  - DB-API 2.0
  - Consultar el contrato del adaptador
  - Instalación y compatibilidad
plantilla: curso
---

## Explicación

El estándar define un contrato común para conexiones, cursores y excepciones de Python.

## Ejemplo [1] · Consultar el contrato del adaptador

```python
print(psycopg.apilevel, psycopg.threadsafety, psycopg.paramstyle)
```

La API común no hace portables todos los dialectos ni los marcadores.

### Resultado

`2.0 2 pyformat`.

## Para recordar

La API común no hace portables todos los dialectos ni los marcadores.

## Nota

Nivel 2: el módulo y las conexiones pueden compartirse entre hilos; los cursores no.
