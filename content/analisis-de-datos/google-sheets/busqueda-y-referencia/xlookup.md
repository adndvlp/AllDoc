---
titulo: XLOOKUP
orden: 40
busqueda:
  - XLOOKUP
  - buscar un cliente inexistente
plantilla: curso
---

## Explicación

Busca en un rango y devuelve el elemento correspondiente de otro rango.

## Ejemplo [1] · Buscar un cliente inexistente

```excel probar
=XLOOKUP(99,Clientes!A2:A6,Clientes!B2:B6,"No existe")
```

### Resultado

No existe.

## Para recordar

No requiere que el resultado esté a la derecha; exacta por defecto.
