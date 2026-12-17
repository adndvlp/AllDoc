---
titulo: Valores atípicos e IQR
orden: 80
busqueda:
  - Valores atípicos e IQR
  - calcular iqr
plantilla: curso
---

## Explicación

El rango intercuartílico Q3−Q1 permite definir límites orientativos de valores atípicos.

## Ejemplo [1] · Calcular IQR

```excel probar
=QUARTILE({10;20;30;40;50},3)-QUARTILE({10;20;30;40;50},1)
```

### Resultado

20\.

## Para recordar

Un dato atípico no es necesariamente erróneo.
