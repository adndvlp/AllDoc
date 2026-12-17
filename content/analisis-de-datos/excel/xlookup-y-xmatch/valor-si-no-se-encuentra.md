---
titulo: Valor si no se encuentra
orden: 30
busqueda:
  - if_not_found
  - faltantes
plantilla: curso
---

## Explicación

El cuarto argumento de XLOOKUP permite indicar una salida cuando no existe la clave.

## Ejemplo [1] · Detectar código inexistente

```excel probar
=XLOOKUP("P9",tProducts[product_id],tProducts[price],"No existe")
```

No uses 0 como sustituto si podría confundirse con un precio real.

### Resultado

No existe.

## Para recordar

No uses 0 como sustituto si podría confundirse con un precio real.
