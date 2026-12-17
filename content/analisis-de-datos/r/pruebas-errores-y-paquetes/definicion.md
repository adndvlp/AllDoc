---
titulo: Pruebas, errores y paquetes
orden: 10
busqueda:
  - debug
  - errores
  - test
  - paquete
plantilla: curso
---

## Explicación

El código mantenible comprueba supuestos, maneja fallos y separa funciones reutilizables de scripts de ejecución.

## Ejemplo [1] · Detectar una condición inválida

```r probar
stopifnot(all(pedidos$monto >= 0))
```

La aserción detiene una ejecución incorrecta.

### Resultado

Sin error si todos los importes son no negativos.

## Para recordar

No ocultes errores sin registrar su causa.
