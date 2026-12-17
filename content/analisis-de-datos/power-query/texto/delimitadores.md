---
titulo: Delimitadores
orden: 60
busqueda:
  - extraer antes después entre
  - dominio correo
plantilla: curso
---

## Explicación

`Text.BeforeDelimiter`, `Text.AfterDelimiter` y `Text.BetweenDelimiters` extraen segmentos delimitados.

## Ejemplo [1] · Extraer dominio de correo

```powerquery
Text.AfterDelimiter("ana@ejemplo.com", "@")
```

El delimitador no se incluye en el resultado.

### Resultado

"ejemplo.com".

## Para recordar

Útil si la longitud del segmento cambia.
