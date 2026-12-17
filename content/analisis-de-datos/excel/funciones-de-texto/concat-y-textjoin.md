---
titulo: CONCAT y TEXTJOIN
orden: 80
busqueda:
  - CONCAT
  - UNIRCADENAS
  - concatenar
plantilla: curso
---

## Explicación

CONCAT une textos; TEXTJOIN incorpora un delimitador y permite omitir vacíos.

## Ejemplo [1] · Crear etiqueta

```excel probar
=CONCAT(Customers!A2,"-",Customers!B2)
=TEXTJOIN(", ",TRUE,Customers!B2:B4)
```

TEXTJOIN evita añadir separadores a mano.

### Resultado

C1-Ana; Ana, Luis, Marta.

## Para recordar

TEXTJOIN evita añadir separadores a mano.
