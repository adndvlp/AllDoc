---
titulo: Retención y churn
orden: 90
busqueda:
  - Retención y churn
  - calcular retención de compradores de agosto
plantilla: curso
---

## Explicación

Retención mide cuántos integrantes de una cohorte siguen activos; churn mide bajas de esa cohorte.

## Ejemplo [1] · Calcular retención de compradores de agosto

```excel probar
=LET(agosto,UNIQUE(FILTER(Ventas!C2:C9,Ventas!H2:H9="completed",Ventas!B2:B9>=DATE(2026,8,1),Ventas!B2:B9<DATE(2026,9,1))),septiembre,UNIQUE(FILTER(Ventas!C2:C9,Ventas!H2:H9="completed",Ventas!B2:B9>=DATE(2026,9,1),Ventas!B2:B9<DATE(2026,10,1))),AVERAGE(MAP(agosto,LAMBDA(id,N(ISNUMBER(MATCH(id,septiembre,0)))))))
```

### Resultado

100%: los compradores 1 y 2 de agosto vuelven en septiembre; churn de esta cohorte 0%.

## Para recordar

No incluyas nuevos clientes en la base inicial.
