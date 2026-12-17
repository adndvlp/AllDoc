---
titulo: Lakehouse Federation
orden: 10
busqueda:
  - federation
  - foreign catalog
  - query federation
plantilla: curso
---

## Explicación

Lakehouse Federation permite consultar fuentes externas gobernadas sin copiar necesariamente sus datos. Puede federar consultas a bases o acceder a catálogos externos según conector.

## Ejemplo [1] · Elegir entre federación e ingesta

1. Identifica una base operacional con una tabla de clientes.
2. Usa federación para una consulta ocasional autorizada.
3. Evalúa una copia incremental para análisis intensivo repetido.

### Resultado

Se define una estrategia según latencia, carga y gobierno.

## Para recordar

Federar no convierte el origen en una tabla Delta local.
