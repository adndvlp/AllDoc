---
titulo: Secure Views
orden: 20
busqueda:
  - Secure Views
  - exponer solo los campos permitidos
plantilla: curso
---

## Explicación

Una secure view reduce la exposición de su definición y de ciertos detalles internos ante consumidores no propietarios.

## Ejemplo [1] · Exponer solo los campos permitidos

```sql
CREATE OR REPLACE SECURE VIEW DEMO_PUBLIC_V AS SELECT ORDER_ID,AMOUNT FROM ORDERS WHERE STATUS='completed';
SELECT COUNT(*) FROM DEMO_PUBLIC_V;
```

### Resultado

6 filas, sin campos de cliente ni cupón.

## Para recordar

No reemplaza las políticas ni los privilegios; puede tener un costo de rendimiento.
