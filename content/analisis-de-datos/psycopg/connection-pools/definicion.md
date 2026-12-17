---
titulo: Connection pools
orden: 10
busqueda:
  - Definición
  - Instalar el complemento
  - Connection pools
plantilla: curso
---

## Explicación

Un pool conserva o administra un conjunto limitado de conexiones para reutilizarlas entre trabajos. Se instala como paquete adicional `psycopg_pool`.

## Ejemplo [1] · Instalar el complemento

```bash
python -m pip install "psycopg[pool]"
```

El pool administra conexiones, no cursores.

### Resultado

`from psycopg_pool import ConnectionPool` queda disponible.

## Para recordar

El pool administra conexiones, no cursores.

## Nota

El pool tiene versión y ciclo de publicación independientes. Los ejemplos usan la API 3.x del pool.
