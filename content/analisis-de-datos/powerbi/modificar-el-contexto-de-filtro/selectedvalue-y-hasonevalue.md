---
titulo: SELECTEDVALUE y HASONEVALUE
orden: 50
busqueda:
  - selectedvalue
  - hasonevalue
  - selección única
plantilla: curso
---

## Explicación

SELECTEDVALUE devuelve el valor único visible o una alternativa; HASONEVALUE comprueba si hay exactamente uno.

## Ejemplo [1] · Título por categoría

```dax
Título categoría = "Ventas - " & SELECTEDVALUE(Productos[Categoria], "Todas o varias")
```

### Resultado

Con Muebles: Ventas - Muebles; sin filtro: Ventas - Todas o varias.

## Para recordar

No devuelve una lista si hay varias selecciones.
