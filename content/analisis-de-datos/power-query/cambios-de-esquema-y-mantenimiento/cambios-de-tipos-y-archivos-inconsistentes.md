---
titulo: Cambios de tipos y archivos inconsistentes
orden: 30
busqueda:
  - tipo cambiado
  - CSV inconsistente
  - limpieza por archivo
plantilla: curso
---

## Explicación

Dos archivos con las mismas columnas pueden tener formatos incompatibles. Controla conversiones por lote y conserva evidencia de errores.

## Ejemplo [1] · Marcar importes no convertibles

```powerquery
let T = Table.AddColumn(Importacion,"conversion",each try Number.FromText([importe],"es-ES")), E = Table.AddColumn(T,"invalido",each [conversion][HasError],type logical) in Table.SelectColumns(E,{"id","invalido"})
```

El indicador conserva la información de fallo sin sustituir el importe original.

### Resultado

(1,false),(2,true),(3,false), ids como texto.

## Para recordar

No descartes un archivo entero sin saber por qué falló.
