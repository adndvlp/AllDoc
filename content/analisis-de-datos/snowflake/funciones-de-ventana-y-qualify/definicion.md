---
titulo: Funciones de ventana y QUALIFY
orden: 10
busqueda:
  - Funciones de ventana y QUALIFY
  - Definición
  - mostrar ventas totales junto a cada pedido
plantilla: curso
---

## Explicación

Una ventana calcula sobre filas relacionadas sin colapsarlas como GROUP BY.

## Ejemplo [1] · Mostrar ventas totales junto a cada pedido

```sql
SELECT ORDER_ID,AMOUNT,SUM(AMOUNT) OVER() AS TOTAL FROM ORDERS WHERE STATUS='completed' ORDER BY ORDER_ID;
```

### Resultado

Seis filas y TOTAL=1300 en cada una.

## Para recordar

OVER define partición, orden y, cuando aplica, marco.
