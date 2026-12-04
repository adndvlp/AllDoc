# C · Punto 14. Proyectos prácticos

El grupo añade cuatro fichas y lleva el catálogo de C a 239. Las recetas de estadísticas y frecuencias se pueden ejecutar en el editor. El proyecto modular se descarga para ejecutarlo con un compilador C17 y una terminal POSIX. El ZIP incluye Makefile, pruebas y ambos archivos de datos. [Proyecto de inventario](../../static/practice/c/proyectos/proyectos-practicos/inventario-persistente/inventario.zip) · [Apuntes](../c.md#proyectos-prácticos)

El programa carga la semilla, valida los registros, ordena por ID y guarda el destino mediante un temporal. El informe contiene 5 productos, 35 unidades, 34 000 centavos y 1 agotado. El diagnóstico de la cantidad negativa indica el archivo y la línea. En ese caso se verificó que un destino nuevo queda ausente y que uno existente conserva sus bytes.

## Verificación

- Rojo. Tres pruebas detectaron que faltaban el grupo, las rutas y el ZIP. Las pruebas de apertura del editor también detectaron que las recetas acreditadas del punto 13 carecían de un cargador de fichas. El editor y el adaptador de archivos comparten ahora ese cargador.
- Verde. Pasaron 27 pruebas dirigidas con Apple Clang 21, incluidos los comandos extraídos del ZIP con y sin Make. GCC 15.2 ejecutó también los dos recorridos de los proyectos prácticos. Se comprobaron los tipos y las 239 fichas generadas.
- El ejecutable de pruebas pasó con ASan y UBSan en Apple Clang. Cubre colección vacía, duplicados, formatos inválidos, empates, crecimiento, un fallo simulado de reserva y la protección del destino cuando el temporal ya existe.
- La sonda `npm run probe:c:browser -- --smoke --recipes` aprobó las 88 recetas acreditadas en Chromium 159.0.8154.6, incluidas estadísticas y frecuencias, con cero peticiones tras bloquear la red.
- El CI de apuntes ejecutará la descarga y la comprobación del resultado en los siete tamaños. El CI del motor ejecutará también la carga de ejemplos del editor y la sonda de Firefox y WebKit. [CI de apuntes](../../.github/workflows/c-docs.yml) · [CI del motor](../../.github/workflows/c-browser-probe.yml)
