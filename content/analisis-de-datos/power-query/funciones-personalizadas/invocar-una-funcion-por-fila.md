---
titulo: Invocar una función por fila
orden: 20
busqueda:
  - Invoke Custom Function
  - invocar función
plantilla: curso
---

## Explicación

Una función guardada como consulta se puede invocar en una columna personalizada para procesar cada fila.

## Ejemplo [1] · Normalizar todos los leads

```powerquery
let F = (t as nullable text) as nullable text => Text.Lower(Text.Trim(t)) in Table.AddColumn(Leads,"correo_limpio", each F([correo]), type nullable text)
```

Cada fila pasa su correo a la función.

### Resultado

6 filas; ids 1 y 2 producen ana@ejemplo.com, 3 y 4 luis@ejemplo.com, 5 null, 6 texto vacío.

## Para recordar

El argumento debe usar el campo correcto de cada fila.
