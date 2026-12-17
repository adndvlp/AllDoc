---
titulo: ELT y modelado analítico
orden: 10
busqueda:
  - ELT y modelado analítico
  - Definición
  - diseñar tres capas
plantilla: curso
---

## Explicación

ELT carga datos primero y los transforma dentro de Snowflake; ETL transforma antes de cargar.

## Ejemplo [1] · Diseñar tres capas

1. RAW conserva archivos/registros recibidos.
2. STAGING normaliza tipos y claves.
3. MART publica métricas y dimensiones verificadas.

### Resultado

El informe usa MART; la investigación de errores puede volver a RAW.

## Para recordar

Separa fuentes crudas, datos limpios y modelos de consumo.
