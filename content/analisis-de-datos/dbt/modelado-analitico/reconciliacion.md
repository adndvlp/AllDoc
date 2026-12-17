---
titulo: Reconciliación
orden: 70
busqueda:
  - Reconciliación
  - Verificar ingresos de pedidos completados
plantilla: curso
---

## Explicación

Compara métricas y claves entre origen y destino para detectar pérdidas o duplicados.

## Ejemplo [1] · Verificar ingresos de pedidos completados

```sql
select (select sum(amount) from {{ ref('stg_orders') }} where status='completed') - (select sum(amount) from {{ ref('fct_orders') }}) as difference
```

Comparar el mismo filtro y granularidad.

### Resultado

difference=0.

## Para recordar

Comparar el mismo filtro y granularidad.
