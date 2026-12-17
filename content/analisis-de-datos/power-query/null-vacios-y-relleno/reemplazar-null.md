---
titulo: Reemplazar null
orden: 30
busqueda:
  - Replace Values
  - reemplazar nulos
  - COALESCE
plantilla: curso
---

## Explicación

`Table.ReplaceValue` con `Replacer.ReplaceValue` sustituye valores completos.

## Ejemplo [1] · Mostrar país desconocido

```powerquery
Table.ReplaceValue(Clientes, null, "Desconocido", Replacer.ReplaceValue, {"pais"})
```

El cambio se limita a la columna pais.

### Resultado

Diego tiene pais=Desconocido; los otros tres no cambian.

## Para recordar

Reemplaza solo cuando la alternativa tenga significado de negocio.
