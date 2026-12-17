---
titulo: Group By y varios campos
orden: 80
busqueda:
  - Summarize y agregaciones
  - Group By y varios campos
  - Ventas por cliente
plantilla: curso
---

## Explicación

Cada combinación distinta de campos agrupados produce una fila.

## Ejemplo [1] · Ventas por cliente

1. Filter completed → Summarize customer_id Group By y amount Sum.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

1:300; 2:300; 3:150; 4:750.

## Para recordar

La granularidad final la definen los campos Group By.
