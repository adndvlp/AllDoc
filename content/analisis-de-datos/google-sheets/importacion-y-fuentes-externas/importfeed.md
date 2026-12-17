---
titulo: IMPORTFEED
orden: 70
busqueda:
  - IMPORTFEED
  - leer títulos de noticias
plantilla: curso
---

## Explicación

Importa elementos o metadatos de una fuente RSS o Atom.

## Ejemplo [1] · Leer títulos de noticias

```excel
=IMPORTFEED("https://example.com/feed","items title",FALSE,3)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Con una URL real RSS/Atom devuelve hasta tres títulos; el endpoint mostrado es ilustrativo.

## Para recordar

La fuente debe ser accesible y compatible.
