---
titulo: Record
orden: 30
busqueda:
  - registro
  - Record.Field
  - campo
plantilla: curso
---

## Explicación

Un registro agrupa campos por nombre entre corchetes.

## Ejemplo [1] · Leer el nombre del cliente

```powerquery
[cliente=1, nombre="Ana"][nombre]
```

El segundo par de corchetes selecciona el campo.

### Resultado

"Ana".

## Para recordar

Accede al campo por su nombre, no por posición.
