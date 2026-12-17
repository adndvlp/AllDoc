---
titulo: WHERE
orden: 30
busqueda:
  - WHERE
  - filtrar cancelados
plantilla: curso
---

## Explicación

Filtra según comparaciones, operadores lógicos y valores.

## Ejemplo [1] · Filtrar cancelados

```excel
=QUERY(Ventas!A1:K9,"select A,J where H = 'cancelled' order by A",1)
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

id, importe: 104,100; 108,300.

## Para recordar

El texto de la consulta va entre comillas dobles y los literales de texto dentro entre simples.
