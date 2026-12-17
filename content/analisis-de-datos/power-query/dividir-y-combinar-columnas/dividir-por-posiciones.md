---
titulo: Dividir por posiciones
orden: 20
busqueda:
  - split por posición
  - ancho fijo
plantilla: curso
---

## Explicación

`Splitter.SplitTextByPositions` divide en posiciones fijas.

## Ejemplo [1] · Separar prefijo y número

```powerquery
Table.SplitColumn(#table({"codigo"}, {{"PED101"},{"PED102"}}), "codigo", Splitter.SplitTextByPositions({0,3}), {"prefijo","numero"})
```

El corte ocurre antes del carácter de índice 3.

### Resultado

(PED,101), (PED,102), ambos campos como texto.

## Para recordar

Úsalo cuando todos los códigos comparten estructura.
