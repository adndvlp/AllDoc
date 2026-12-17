---
titulo: ORDER BY LIMIT OFFSET
orden: 60
busqueda:
  - ORDER BY LIMIT OFFSET
  - mostrar segundo mayor pedido
plantilla: curso
---

## Explicación

Ordena, limita y omite filas del resultado.

## Ejemplo [1] · Mostrar segundo mayor pedido

```excel
=QUERY(Ventas!A1:K9,"select A,J order by J desc,A limit 1 offset 1",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

id, importe: 106,400.

## Para recordar

Para ranking estable añade criterios de desempate.
