---
titulo: Suma, promedio, mínimo y máximo
orden: 30
busqueda:
  - SUM AVG MIN MAX
  - agregados
plantilla: curso
---

## Explicación

`List.Sum`, `List.Average`, `List.Min` y `List.Max` resumen números.

## Ejemplo [1] · Resumir todos los pedidos

```powerquery
[suma=List.Sum(Pedidos[importe]), promedio=List.Average(Pedidos[importe]), minimo=List.Min(Pedidos[importe]), maximo=List.Max(Pedidos[importe])]
```

Cada función devuelve un valor.

### Resultado

Suma 1030; promedio aprox. 147.1429; mínimo 50; máximo 300.

## Para recordar

Aclara cómo se manejan null y listas vacías antes de usar agregados como métricas.
