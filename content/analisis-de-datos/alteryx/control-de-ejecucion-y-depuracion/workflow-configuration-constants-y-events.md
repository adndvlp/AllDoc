---
titulo: Workflow Configuration, Constants y Events
orden: 60
busqueda:
  - Control de ejecución y depuración
  - Workflow Configuration, Constants y Events
  - Usar una constante
plantilla: curso
---

## Explicación

Runtime configura motor y recursos; constants permiten reutilizar valores; events reaccionan a momentos de ejecución.

## Ejemplo [1] · Usar una constante

1. Crea User.Region con valor Mexico; en Formula usa el selector de constantes para asignarla a una columna de clientes.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

La nueva columna contiene Mexico en 6 filas.

## Para recordar

Las constantes son parámetros, no columnas del flujo.

## Nota

Usa sintaxis insertada por el editor; eventos dependen de permisos y entorno.
