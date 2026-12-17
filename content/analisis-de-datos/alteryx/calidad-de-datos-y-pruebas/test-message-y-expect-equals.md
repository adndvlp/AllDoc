---
titulo: Test, Message y Expect Equals
orden: 50
busqueda:
  - Calidad de datos y pruebas
  - Test, Message y Expect Equals
  - Comprobar cantidad de registros
plantilla: curso
---

## Explicación

Test comprueba condiciones, Message emite avisos/errores y Expect Equals compara valores o resultados de prueba según configuración.

## Ejemplo [1] · Comprobar cantidad de registros

1. clientes → Count Records → Test: la única fila debe tener Count=6. Cambia condición a 7 para probar fallo.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Primera ejecución pasa; segunda informa una prueba fallida.

## Para recordar

Haz fallar el flujo ante una discrepancia crítica.

## Nota

Configura Message como error si el proceso debe detenerse; Expect Equals depende de disponibilidad.
