---
titulo: RANK.EQ y RANK.AVG
orden: 70
busqueda:
  - jerarquía
  - ranking
  - empate
plantilla: curso
---

## Explicación

Asignan posiciones en un conjunto; EQ comparte puesto y AVG promedia los puestos empatados.

## Ejemplo [1] · Rankear importe de 300

```excel probar
=RANK.EQ(300,tSales[amount],0)
=RANK.AVG(300,tSales[amount],0)
```

Con orden 0, mayor valor recibe 1.

### Resultado

2 y 3.

## Para recordar

Con orden 0, mayor valor recibe 1.
