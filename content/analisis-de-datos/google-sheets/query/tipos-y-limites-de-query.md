---
titulo: Tipos y límites de QUERY
orden: 110
busqueda:
  - Tipos y límites de QUERY
  - contar filas por estado
plantilla: curso
---

## Explicación

No es SQL completo: no tiene JOIN, HAVING, DISTINCT ni funciones de ventana; en columnas mixtas el tipo mayoritario determina el tipo y los valores minoritarios se tratan como nulos.

## Ejemplo [1] · Contar filas por estado

```excel
=QUERY(Ventas!A1:K9,"select H,count(A) group by H order by H",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

cancelled,2; completed,6.

## Para recordar

Prepara datos homogéneos; usa UNIQUE, búsquedas o FILTER como alternativas.
