---
titulo: TEXT
orden: 80
busqueda:
  - TEXTO
  - formatear fecha
  - ceros
plantilla: curso
---

## Explicación

Convierte un valor a texto con un formato indicado.

## Ejemplo [1] · Etiquetar mes

```excel probar
=TEXT(Sales!B2,"yyyy-mm")
```

TEXT devuelve texto, no un número apto para sumas.

### Resultado

2026-01.

## Para recordar

TEXT devuelve texto, no un número apto para sumas.

## Nota

Los códigos de formato de fecha también pueden localizarse, por ejemplo aaaa en lugar de yyyy en algunas instalaciones en español.
