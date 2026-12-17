---
titulo: Fechas
orden: 10
busqueda:
  - fechas
  - qué es fechas
  - cómo usar fechas en pandas
plantilla: curso
---

## Explicación

Los valores datetime permiten filtrar, comparar y extraer componentes temporales con dt.

## Ejemplo [1] · Extraer año, mes y día de semana

```python probar
pedidos.assign(anio=pedidos['fecha'].dt.year,mes=pedidos['fecha'].dt.month,dia=pedidos['fecha'].dt.day,dia_semana=pedidos['fecha'].dt.dayofweek)[['pedido_id','anio','mes','dia','dia_semana']].head(3)
```

dayofweek empieza en lunes=0.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  anio  mes  dia  dia_semana
0        101  2026    2    1           6
1        102  2026    2    1           6
2        103  2026    2    2           0
```

## Para recordar

Convierte texto a datetime antes de usar dt.
