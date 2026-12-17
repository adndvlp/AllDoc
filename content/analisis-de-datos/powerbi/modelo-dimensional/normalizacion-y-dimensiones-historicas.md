---
titulo: Normalización y dimensiones históricas
orden: 60
busqueda:
  - SCD
  - slowly changing dimension
  - surrogate key
plantilla: curso
---

## Explicación

Una dimensión puede guardar solo el valor actual (SCD tipo 1) o versiones históricas (tipo 2) con clave sustituta y vigencia.

## Ejemplo [1] · Modelar cambio de país

1. En un esquema de prueba define ClienteVersionID 10 para Ana/Mexico hasta 2025 y 11 para Ana/Espana desde 2026.
2. Asigna hechos según fecha y relaciona por ClienteVersionID.

### Resultado

Pedidos de Ana de años distintos se atribuyen al país histórico correspondiente; no cambia el dataset base.

## Para recordar

Tipo 2 necesita asociar cada hecho a su versión válida.
