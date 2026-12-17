---
titulo: IF anidado e IFS
orden: 50
busqueda:
  - SI anidado
  - SI.CONJUNTO
plantilla: curso
---

## Explicación

Evalúan varias condiciones ordenadas.

## Ejemplo [1] · Segmentar importe

```excel probar
=IFS(Sales!I2>=300,"Alto",Sales!I2>=200,"Medio",TRUE,"Bajo")
```

La primera condición verdadera determina el resultado.

### Resultado

Medio.

## Para recordar

La primera condición verdadera determina el resultado.

## Nota

En versiones sin IFS usa =IF(Sales!I2>=300,"Alto",IF(Sales!I2>=200,"Medio","Bajo")).
