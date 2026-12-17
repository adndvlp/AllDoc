---
titulo: Combinación de funciones
orden: 70
busqueda:
  - Combinación de funciones
  - listar ids compradores completados únicos
plantilla: curso
---

## Explicación

Puedes filtrar, deduplicar y ordenar la salida en una expresión.

## Ejemplo [1] · Listar IDs compradores completados únicos

```excel probar
=SORT(UNIQUE(FILTER(Ventas!C2:C9,Ventas!H2:H9="completed")),1,TRUE)
```

### Resultado

1,2,3.

## Para recordar

Lee las funciones anidadas desde el interior.
