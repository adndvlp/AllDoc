---
titulo: Errores HTTP y respuestas inesperadas
orden: 50
busqueda:
  - HTTP 429
  - "401"
  - "500"
  - error API
  - retry
plantilla: curso
---

## Explicación

Las APIs pueden devolver códigos de error, límites de tasa o un esquema diferente. Registra el problema sin convertirlo silenciosamente en cero filas.

## Ejemplo [1] · Detectar un JSON con estructura inesperada

```powerquery
let J = Json.Document("{""error"":""limite de tasa""}") in if Record.HasFields(J,"datos") then J[datos] else error "Respuesta sin campo datos"
```

Se valida el contrato esperado antes de expandir.

### Resultado

Error con el mensaje Respuesta sin campo datos.

## Para recordar

Una respuesta inválida no significa que el origen esté vacío.

## Nota

En HTTP real, sigue el procedimiento de reintentos del proveedor; algunos estados son administrados por el motor y otros tienen restricciones de conector.
