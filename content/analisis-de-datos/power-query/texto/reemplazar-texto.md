---
titulo: Reemplazar texto
orden: 40
busqueda:
  - Replace
  - sustituir parte del texto
plantilla: curso
---

## Explicación

`Text.Replace` reemplaza todas las apariciones literales de un fragmento dentro del texto.

## Ejemplo [1] · Cambiar el dominio de prueba

```powerquery
Text.Replace("ana@viejo.com", "viejo.com", "nuevo.com")
```

Se sustituye únicamente el fragmento indicado.

### Resultado

"ana@nuevo.com".

## Para recordar

No es lo mismo reemplazar una parte que una celda completa.
