---
titulo: Calidad y limpieza de datos
orden: 10
busqueda:
  - Calidad y limpieza de datos
  - contar filas con clave repetida de cliente
plantilla: curso
---

## Explicación

Detecta duplicados, vacíos, tipos incorrectos e inconsistencias antes de calcular indicadores.

## Ejemplo [1] · Contar filas con clave repetida de cliente

```excel probar
=COUNTIF(Ventas!C2:C9,1)
```

### Resultado

3; son pedidos diferentes, no duplicados de pedido.

## Para recordar

Conserva datos originales y documenta reglas de limpieza.
