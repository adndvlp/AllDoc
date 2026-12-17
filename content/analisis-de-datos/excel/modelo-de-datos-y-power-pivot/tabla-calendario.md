---
titulo: Tabla calendario
orden: 40
busqueda:
  - calendar table
  - date dimension
plantilla: curso
---

## Explicación

Una dimensión de fechas contiene un registro por fecha y atributos de periodo.

## Ejemplo [1] · Crear calendario

En hoja Calendar escribe date en A1 y =DATE(2026,1,1) en A2; en A3 escribe =A2+1 y rellena hasta 31 de diciembre de 2026 (fila 366); añade year y month con YEAR/MONTH. Convierte en tCalendar, carga al modelo y relaciona date con tSales[order_date]. Marca como tabla de fechas si procede. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

365 fechas; todos los pedidos tienen una fecha relacionada.

## Para recordar

Usa fechas únicas, contiguas y con cobertura suficiente.
