---
titulo: Importación y exportación
orden: 10
busqueda:
  - importar datos
  - CSV
  - exportar
plantilla: curso
---

## Explicación

R lee archivos a objetos tabulares y exporta resultados a formatos intercambiables.

## Ejemplo [1] · Leer un CSV pequeño

```r probar
readr::read_csv(I("id,monto\n1,100\n2,200"), show_col_types = FALSE)
```

`I()` indica texto literal en vez de ruta.

### Resultado

Tabla 2×2: `(1,100)`, `(2,200)`.

## Para recordar

Declara separadores, tipos y codificación cuando sea necesario.

## Nota

Requiere readr.
