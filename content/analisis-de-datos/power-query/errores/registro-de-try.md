---
titulo: Registro de try
orden: 50
busqueda:
  - HasError
  - Error.Message
  - auditoría
plantilla: curso
---

## Explicación

`try` sin otherwise devuelve un registro con `HasError` y `Value` o `Error` según el resultado.

## Ejemplo [1] · Detectar si hubo error

```powerquery
(try Number.FromText("N/D"))[HasError]
```

No se pierde la posibilidad de inspeccionar el error.

### Resultado

true.

## Para recordar

Conservar el indicador de error ayuda a distinguirlo de un null de origen.
