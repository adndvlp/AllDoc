---
titulo: Paginación
orden: 40
busqueda:
  - pagination
  - next link
  - cursor
  - List.Generate
plantilla: curso
---

## Explicación

Una API paginada devuelve los datos por lotes. Debes solicitar páginas hasta alcanzar una condición de fin.

## Ejemplo [1] · Combinar páginas simuladas

```powerquery
let Paginas = {{[id=1],[id=2]},{[id=3]},{}}, Obtener = (n as number) => Paginas{n}, Lotes = List.Generate(()=>[n=0,lote=Obtener(0)], each not List.IsEmpty([lote]), each [n=[n]+1,lote=Obtener([n]+1)], each [lote]) in Table.FromRecords(List.Combine(Lotes))
```

La última página vacía detiene la generación.

### Resultado

3 filas, ids 1,2,3; no se llama a una API real.

## Para recordar

No supongas que una primera respuesta contiene todos los registros.

## Nota

Si el proveedor usa cursor o next link, cambia la condición de avance y fin; respeta límites de llamadas.
