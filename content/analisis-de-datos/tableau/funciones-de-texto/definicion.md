---
titulo: Funciones de texto
orden: 10
busqueda:
  - string
  - limpiar texto
  - extraer caracteres
plantilla: curso
---

## Explicación

Las funciones de texto limpian, extraen y combinan cadenas para analizarlas o etiquetarlas.

## Ejemplo [1] · Normalizar categoría

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
UPPER([Categoria])
```

### Resultado

Linea 1: TECNOLOGIA.

## Para recordar

Las funciones modifican el resultado del cálculo, no el CSV.
