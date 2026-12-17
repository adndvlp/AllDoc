---
titulo: RANK RANK.EQ RANK.AVG
orden: 50
busqueda:
  - RANK RANK.EQ RANK.AVG
  - comparar empates
plantilla: curso
---

## Explicación

Asignan posición; RANK.EQ comparte el mejor puesto en empates y RANK.AVG promedia posiciones empatadas.

## Ejemplo [1] · Comparar empates

```excel probar
={RANK.EQ(90,{100;90;90;80},0),RANK.AVG(90,{100;90;90;80},0)}
```

### Resultado

2,2.5.

## Para recordar

El orden 0 clasifica de mayor a menor.
