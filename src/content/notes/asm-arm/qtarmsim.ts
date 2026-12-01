// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/qtarmsim/definicion",
    "remember": "El backend integrado de la versión 2.0.4 simula la CPU y el mapa de memoria de QtARMSim.",
    "examples": [
      {
        "id": "asm-arm/qtarmsim/definicion/sumar-y-detener",
        "title": "Observar una suma en registros",
        "instructions": "Cargar la primera instrucción, ejecutar hasta WFI y consultar r0.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n    movs r0, #7\n    adds r0, #5\nstop:\n    wfi",
        "filename": "main.s",
        "commands": "qtarmsim\n# Abre main.s, entra en Simulación y ejecuta hasta WFI.",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "qtarmsim",
        "requirements": "armv6m-thumb · qtarmsim. QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb",
        "resultKind": "estado",
        "textOutput": "En Registros, r0 vale 12 (0x0000000c) al llegar a stop.",
        "resultLabel": "Ver estado esperado",
        "hint": "La inspección se hace en el simulador. WFI tiene allí un papel de parada para el ejercicio.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/qtarmsim/instalacion",
    "remember": "Comprueba la versión en Acerca de y selecciona el backend integrado en Preferencias.",
    "examples": [
      {
        "id": "asm-arm/qtarmsim/instalacion/primer-programa-thumb",
        "title": "Ensamblar el primer archivo Thumb",
        "instructions": "Abrir main.s, cambiar a Simulación y ejecutar el archivo.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n    movs r0, #4\n    lsls r0, r0, #2\nstop:\n    wfi",
        "filename": "main.s",
        "commands": "python3 -m venv .venv-arm\n.venv-arm/bin/python -m pip install qtarmsim==2.0.4\n.venv-arm/bin/qtarmsim\n# Abre main.s, entra en Simulación y ejecuta hasta WFI.",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "qtarmsim",
        "requirements": "armv6m-thumb · qtarmsim. QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb",
        "resultKind": "estado",
        "textOutput": "La simulación termina en stop con r0 = 16.",
        "resultLabel": "Ver estado esperado",
        "hint": "Las instrucciones y los nombres de los registros se inspeccionan en la vista de simulación.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/qtarmsim/inspeccion",
    "remember": "Avanza hasta observar y consulta la dirección que contiene r1.",
    "examples": [
      {
        "id": "asm-arm/qtarmsim/inspeccion/guardar-y-leer",
        "title": "Relacionar r2 con cuatro bytes en RAM",
        "instructions": "Guardar 12 en una palabra y comprobar el valor que vuelve a un registro.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n    ldr r1, =dato\n    movs r0, #12\n    str r0, [r1]\n    ldr r2, [r1]\nobservar:\n    wfi\n    .ltorg\n\n.data\n.balign 4\ndato:\n    .word 0",
        "filename": "main.s",
        "commands": "qtarmsim\n# Abre main.s, entra en Simulación y ejecuta hasta WFI.",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "qtarmsim",
        "requirements": "armv6m-thumb · qtarmsim. QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb",
        "resultKind": "estado",
        "textOutput": "En observar, r2 vale 12. En la dirección indicada por r1 aparecen los bytes 0c 00 00 00.",
        "resultLabel": "Ver estado esperado",
        "hint": "La etiqueta dato deja que el ensamblador del simulador resuelva la región de datos.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/qtarmsim/firmware",
    "remember": "Para printInt, el firmware documenta columna en r0, fila en r1 y entero en r2.",
    "examples": [
      {
        "id": "asm-arm/qtarmsim/firmware/llamar-printint",
        "title": "Mostrar un entero con printInt",
        "instructions": "Usar una rutina del firmware para escribir un entero en la primera posición.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n    movs r0, #0\n    movs r1, #0\n    movs r2, #42\n    bl printInt\nstop:\n    wfi",
        "filename": "main.s",
        "commands": "qtarmsim\n# Abre main.s, entra en Simulación y ejecuta hasta WFI.",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "qtarmsim",
        "requirements": "armv6m-thumb · qtarmsim. QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb",
        "resultKind": "salida",
        "textOutput": "El LCD virtual muestra 42 al inicio de la primera fila.",
        "resultLabel": "Ver salida esperada",
        "hint": "La referencia a printInt se resuelve al cargar el firmware de QtARMSim.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/qtarmsim/lcd-virtual",
    "remember": "Las coordenadas empiezan en cero. Pasa la columna en r0, la fila en r1 y el puntero a la cadena en r2.",
    "examples": [
      {
        "id": "asm-arm/qtarmsim/lcd-virtual/texto-en-coordenadas",
        "title": "Escribir ARM en la segunda fila del LCD",
        "instructions": "Ver el efecto de columna 3 y fila 1 en el panel LCD Display.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n    movs r0, #3\n    movs r1, #1\n    ldr r2, =mensaje\n    bl printString\nstop:\n    wfi\n    .ltorg\n\n.data\nmensaje:\n    .asciz \"ARM\"",
        "filename": "main.s",
        "commands": "qtarmsim\n# Abre main.s, entra en Simulación y ejecuta hasta WFI.",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "qtarmsim",
        "requirements": "armv6m-thumb · qtarmsim. QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb",
        "resultKind": "salida",
        "textOutput": "ARM comienza en la cuarta columna de la segunda fila del LCD virtual.",
        "resultLabel": "Ver salida esperada",
        "hint": "El resultado se observa en el panel LCD Display. La cadena acaba en un byte cero.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/qtarmsim/division-firmware",
    "remember": "Carga dividendo y divisor en r0 y r1. Al volver de la llamada, r0 contiene el cociente y r1 el resto.",
    "examples": [
      {
        "id": "asm-arm/qtarmsim/division-firmware/dividir-49-entre-4",
        "title": "Consultar cociente y resto",
        "instructions": "Llamar a sdivide con operandos positivos y observar ambos registros antes de reutilizarlos.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n    movs r0, #49\n    movs r1, #4\n    bl sdivide\nobservar:\n    wfi",
        "filename": "main.s",
        "commands": "qtarmsim\n# Abre main.s, entra en Simulación y ejecuta hasta WFI.",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "qtarmsim",
        "requirements": "armv6m-thumb · qtarmsim. QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb",
        "resultKind": "estado",
        "textOutput": "r0 vale 12 y r1 vale 1 en observar. El divisor del ejemplo es 4.",
        "resultLabel": "Ver estado esperado",
        "hint": "El libro de QtARMSim documenta los registros de la rutina sdivide en el apéndice C.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/qtarmsim/compatibilidad",
    "remember": "Lee los símbolos sin resolver antes de elegir un firmware o una placa para el enlace.",
    "examples": [
      {
        "id": "asm-arm/qtarmsim/compatibilidad/inspeccionar-printstring",
        "title": "Inspeccionar una referencia al firmware en GNU",
        "instructions": "Ensamblar el objeto Thumb, consultar su símbolo externo e intentar un enlace sin el firmware.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global _start\n.thumb_func\n_start:\n    movs r0, #0\n    movs r1, #0\n    ldr r2, =aviso\n    bl printString\nstop:\n    wfi\n    .ltorg\n\n.data\naviso:\n    .asciz \"Listo\"",
        "filename": "main.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&\n  arm-none-eabi-nm -u main.o &&\n  arm-none-eabi-ld -e _start -o main main.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "qtarmsim",
        "requirements": "armv6m-thumb · qtarmsim. GNU Binutils de arm-none-eabi",
        "resultKind": "error-enlace",
        "textOutput": "nm muestra U printString. El enlace con ld informa que printString sigue sin resolver.",
        "resultLabel": "Ver diagnóstico de enlace esperado",
        "hint": "El objeto se inspecciona sin cargarlo en el simulador. La ausencia de la rutina se comprueba con el resultado del enlazador.",
        "external": true
      }
    ]
  }
];
