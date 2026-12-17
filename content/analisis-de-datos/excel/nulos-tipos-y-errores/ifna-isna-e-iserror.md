---
titulo: IFNA, ISNA e ISERROR
orden: 50
busqueda:
  - SI.ND
  - ESNOD
  - ESERROR
plantilla: curso
---

## Explicación

IFNA trata #N/A; ISNA detecta ese error; ISERROR detecta cualquier error de Excel.

## Ejemplo [1] · Tratar error de búsqueda

```excel probar
=IFNA(NA(),"No encontrado")
=ISERROR(1/0)
```

\#N/A suele indicar que no se encontró una coincidencia.

### Resultado

No encontrado; TRUE.

## Para recordar

\#N/A suele indicar que no se encontró una coincidencia.
