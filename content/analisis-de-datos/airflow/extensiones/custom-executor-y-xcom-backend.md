---
titulo: Custom Executor y XCom Backend
orden: 100
busqueda:
  - Custom Executor y XCom Backend
  - Extensiones y APIs
  - Validar una extensión de infraestructura
plantilla: curso
---

## Explicación

Un executor personalizado adapta el despacho de tareas; un XCom backend personalizado adapta su almacenamiento y serialización.

## Ejemplo [1] · Validar una extensión de infraestructura

1. Elige una interfaz documentada compatible con la versión.
2. Implementa y empaqueta la extensión.
3. Configúrala en un entorno aislado y ejecuta un DAG de prueba.
4. Comprueba fallos, serialización o reconciliación según corresponda.

No pruebes por primera vez un executor o backend personalizado en producción.

### Resultado

La extensión funciona durante una ejecución normal y una recuperación controlada.

## Para recordar

Son extensiones de infraestructura, no operadores de negocio.
