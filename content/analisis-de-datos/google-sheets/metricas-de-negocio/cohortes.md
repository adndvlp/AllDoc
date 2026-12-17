---
titulo: Cohortes
orden: 100
busqueda:
  - Cohortes
  - encontrar mes de primera compra de ana
plantilla: curso
---

## Explicación

Agrupa personas según un evento de entrada y mide resultados en periodos posteriores.

## Ejemplo [1] · Encontrar mes de primera compra de Ana

```excel probar
=TEXT(MINIFS(Ventas!B2:B9,Ventas!C2:C9,1,Ventas!H2:H9,"completed"),"yyyy-mm")
```

### Resultado

2026-08.

## Para recordar

Cohorte por alta no equivale a cohorte por primera compra.
