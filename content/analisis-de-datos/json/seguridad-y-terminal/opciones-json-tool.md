---
titulo: Opciones de json.tool
orden: 40
busqueda:
  - sort-keys
  - no-ensure-ascii
  - json-lines
  - compact
plantilla: curso
---

## Explicación

La interfaz de terminal permite ordenar claves, conservar Unicode, compactar y procesar JSONL mediante opciones de línea de comandos.

## Ejemplo [1] · Formatear registros JSONL

```bash
python -m json.tool --json-lines --compact json_practica/pedidos.jsonl
```

Cada línea se valida y se emite compactada. Ejecuta este comando en una terminal con Python.

### Resultado

Tres líneas: `{"id":101,"monto":120.5}`, `{"id":102,"monto":80}`, `{"id":103,"monto":50}`.

## Para recordar

Consulta `--help` para las opciones disponibles en tu versión.
