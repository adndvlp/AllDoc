---
titulo: CASE
orden: 30
busqueda:
  - case when
  - categorías
plantilla: curso
---

## Explicación

Compara una expresión con valores concretos mediante WHEN y THEN.

## Ejemplo [1] · Etiquetar canales

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
CASE [Canal] WHEN 'Web' THEN 'Digital' WHEN 'Tienda' THEN 'Fisico' ELSE 'Otro' END
```

### Resultado

Linea 1 Digital; linea 3 Fisico; linea 5 Otro.

## Para recordar

Usa IF cuando necesites desigualdades.
