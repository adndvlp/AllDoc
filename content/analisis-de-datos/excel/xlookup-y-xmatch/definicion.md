---
titulo: XLOOKUP y XMATCH
orden: 10
busqueda:
  - BUSCARX
  - COINCIDIRX
  - lookup moderno
plantilla: curso
---

## Explicación

XLOOKUP recupera valores mediante rangos de búsqueda y retorno separados; XMATCH devuelve posiciones.

## Ejemplo [1] · Cruzar cliente

```excel probar
=XLOOKUP("C2",tCustomers[customer_id],tCustomers[name])
```

La coincidencia exacta es el comportamiento predeterminado.

### Resultado

Luis.

## Para recordar

La coincidencia exacta es el comportamiento predeterminado.

## Nota

Excel 2021/2024 y Microsoft 365; no disponible en Excel 2016/2019. Usa INDEX/MATCH como alternativa.
