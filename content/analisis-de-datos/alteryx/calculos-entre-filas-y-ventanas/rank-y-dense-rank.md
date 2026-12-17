---
titulo: Rank y Dense Rank
orden: 50
busqueda:
  - Cálculos entre filas y ventanas
  - Rank y Dense Rank
  - Comparar empates
plantilla: curso
---

## Explicación

Rank permite puestos con saltos por empate; Dense Ranking enumera niveles sin saltos. Ordinal Ranking asigna posiciones individuales.

## Ejemplo [1] · Comparar empates

1. Filter completed → Summarize total por customer_id → Rank descendente por total, genera Standard/Competition Ranking y Dense Ranking según etiquetas disponibles.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

750:1/1; 300:2/2 (dos clientes); 150:4/3.

## Para recordar

La regla de empate debe responder al objetivo del ranking.

## Nota

Rank apareció en Designer 2024.2 y requiere AMP; revisa edición.
