---
titulo: Habilitar carga y dependencias
orden: 40
busqueda:
  - enable load
  - query dependencies
plantilla: curso
---

## Explicación

Desactivar carga evita crear una tabla de modelo, pero no impide que otras consultas usen ese resultado.

## Ejemplo [1] · Conservar staging

1. Crea R como referencia de Sucios y desactiva carga de Sucios.
2. Abre Vista > Dependencias de consulta.

### Resultado

R sigue dependiendo de Sucios.

## Para recordar

Una consulta sin carga puede seguir siendo necesaria.
