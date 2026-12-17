---
titulo: DGET
orden: 50
busqueda:
  - DGET
  - leer importe de pedido único
plantilla: curso
---

## Explicación

Extrae un valor cuando exactamente un registro satisface el criterio.

## Ejemplo [1] · Leer importe de pedido único

```excel
=DGET(Ventas!A1:K9,"importe",{"id";103})
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

600\.

## Para recordar

Si hay cero o varias coincidencias devuelve error.
