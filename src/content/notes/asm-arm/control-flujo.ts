// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/control-flujo/definicion",
    "remember": "Lee primero qué instrucción escribió las banderas.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/definicion/saltar-si-igual",
        "title": "Saltar si la comparación es igual",
        "instructions": "Evitar la ruta de error cuando el valor es 7.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #7\n    mov r0, #12\n    cmp r1, #7\n    beq .Lsalir\n    mov r0, #255\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La igualdad hace que BEQ salte a la salida y conserva el estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/b-bx",
    "remember": "Respeta el estado y alineación del destino.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/b-bx/saltar-por-registro",
        "title": "Saltar por registro dentro de A32",
        "instructions": "Calcular una dirección alineada y pasarla a BX.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #3\n    adr r1, .Ldestino\n    bx r1\n    mov r0, #255\n.Ldestino:\n    add r0, r0, #4\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 7,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "BX sigue la dirección en r1 con estado A32. El resultado es 7.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/control-flujo/b-bx/saltar-y-retornar-thumb",
        "title": "Saltar y retornar en Thumb",
        "instructions": "Saltar a una etiqueta y retornar mediante LR.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #3\n    b .Ldestino\n    movs r0, #255\n.Ldestino:\n    adds r0, #4\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "B lleva a la suma y BX LR devuelve el control. La función entrega 7.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/eq-ne",
    "remember": "La igualdad de patrones usa Z tanto con signo como sin signo.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/eq-ne/elegir-segun-igualdad",
        "title": "Elegir según la igualdad",
        "instructions": "Probar dos operandos iguales y usar el resultado de CMP.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #4\n    cmp r1, #4\n    moveq r0, #1\n    movne r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 1,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Z=1 y la forma EQ selecciona el estado 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/condiciones-signo",
    "remember": "Usa LT, LE, GT y GE cuando el dato representa un entero con signo.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/condiciones-signo/comparar-negativo",
        "title": "Comparar −1 y 1 con signo",
        "instructions": "Registrar cuáles condiciones se cumplen tras CMP.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r1, #0\n    mov r0, #0\n    cmp r1, #1\n    addlt r0, r0, #1\n    addle r0, r0, #2\n    addgt r0, r0, #4\n    addge r0, r0, #8\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 3,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "LT y LE se cumplen. Aportan 1 y 2 respectivamente. El estado es 3.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/condiciones-sin-signo",
    "remember": "El patrón 0xffffffff es mayor que 1 cuando se interpreta sin signo.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/condiciones-sin-signo/comparar-maximo",
        "title": "Comparar 0xffffffff y 1 sin signo",
        "instructions": "Registrar cuáles condiciones se cumplen para los mismos bits.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r1, #0\n    mov r0, #0\n    cmp r1, #1\n    addlo r0, r0, #1\n    addls r0, r0, #2\n    addhi r0, r0, #4\n    addhs r0, r0, #8\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "HI y HS se cumplen y aportan 4 y 8. El estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/otras-condiciones",
    "remember": "Un resultado truncado puede ser negativo y tener desbordamiento al mismo tiempo.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/otras-condiciones/comprobar-n-y-v",
        "title": "Observar N y V juntos",
        "instructions": "Sumar uno al máximo entero con signo de 32 bits.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r1, #0x80000000\n    adds r1, r1, #1\n    mov r0, #0\n    addmi r0, r0, #1\n    addpl r0, r0, #2\n    addvc r0, r0, #4\n    addvs r0, r0, #8\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 9,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El resultado tiene N=1 y V=1. Se cumplen MI y VS y el estado es 9.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/predicacion",
    "remember": "Conserva las banderas entre la comparación y las instrucciones predicadas.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/predicacion/seleccion-predicada",
        "title": "Seleccionar un valor con predicación",
        "instructions": "Asignar valores distintos según Z.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #9\n    cmp r1, #7\n    moveq r0, #1\n    movne r0, #2\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 2,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Se cumple NE y la instrucción selecciona 2.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/if-else",
    "remember": "Haz que ambos caminos lleguen al mismo punto con el resultado preparado.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/if-else/comparar-umbral",
        "title": "Elegir una de dos ramas",
        "instructions": "Indicar si 7 supera el umbral 5.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #7\n    cmp r1, #5\n    ble .Lelse\n    mov r0, #1\n    b .Lsalir\n.Lelse:\n    mov r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 1,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Se ejecuta el primer bloque y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/control-flujo/if-else/elegir-rama-thumb",
        "title": "Elegir una rama en Thumb",
        "instructions": "Seleccionar el bloque mediante BLE.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #7\n    cmp r0, #5\n    ble .Lelse\n    movs r0, #1\n    b .Lfin\n.Lelse:\n    movs r0, #0\n.Lfin:\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función devuelve 1.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/while",
    "remember": "Prueba el límite cero antes de entrar al cuerpo.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/while/sumar-mientras-quedan",
        "title": "Sumar mientras quedan valores",
        "instructions": "Sumar desde 4 hasta 1 con una condición al entrar.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0\n    mov r1, #4\n.Lprueba:\n    cmp r1, #0\n    beq .Lsalir\n    add r0, r0, r1\n    sub r1, r1, #1\n    b .Lprueba\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 10,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Se suman 4, 3, 2 y 1. El estado es 10. Con contador inicial cero, el estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/do-while",
    "remember": "Coloca la comparación después de actualizar el estado de la vuelta.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/do-while/ejecutar-una-vuelta",
        "title": "Ejecutar al menos una vuelta",
        "instructions": "Incrementar el contador aun con el límite inicial cero.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0\n    mov r1, #0\n.Lvuelta:\n    add r0, r0, #1\n    cmp r0, r1\n    blo .Lvuelta\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 1,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La primera vuelta incrementa el contador a 1. La condición ya es falsa y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/for",
    "remember": "Para recorrer n valores desde cero, detente cuando el índice sea igual a n.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/for/sumar-cinco-indices",
        "title": "Sumar cinco índices",
        "instructions": "Recorrer 0, 1, 2, 3 y 4.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0\n    mov r1, #0\n.Lprueba:\n    cmp r1, #5\n    bhs .Lsalir\n    add r0, r0, r1\n    add r1, r1, #1\n    b .Lprueba\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 10,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Se ejecutan cinco vueltas. La suma de los índices es 10.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/recorrido",
    "remember": "Comprueba la longitud antes de leer el primer elemento.",
    "note": "El ejercicio suma palabras de 32 bits. Para estos datos el resultado con signo es representable. El indicador en r6 determina si r4 contiene un mínimo.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/recorrido/analizar-vector",
        "title": "Analizar seis enteros",
        "instructions": "Observar la suma, el mínimo, los positivos y el indicador de mínimo.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.section .rodata\n.balign 4\nvector:\n    .word -3, 7, 0, -1, 7, 2\nfin_vector:\n.equ cantidad, (fin_vector - vector) / 4\n\n.text\n.global _start\n.global observar\n_start:\n    ldr r1, =vector\n    mov r2, #cantidad\n    mov r3, #0   @ Suma\n    mov r4, #0   @ Mínimo si r6 es 1\n    mov r5, #0   @ Conteo de positivos\n    mov r6, #0   @ Indicador de mínimo\n    cmp r2, #0\n    beq observar\n    ldr r0, [r1]\n    mov r4, r0\n    mov r6, #1\n.Lsiguiente:\n    ldr r0, [r1], #4\n    add r3, r3, r0\n    cmp r0, r4\n    movlt r4, r0\n    cmp r0, #0\n    addgt r5, r5, #1\n    subs r2, r2, #1\n    bne .Lsiguiente\nobservar:\n    mov r0, r3\n    mov r7, #1\n    svc #0\n    .ltorg",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }\n# Para inspeccionar los cuatro registros, inicia otra sesión:\n# qemu-arm -cpu arm1176 -g 1234 ./main\n# En otra terminal:\n# gdb-multiarch -q ./main -ex 'target remote :1234' -ex 'break observar' -ex continue -ex 'info registers r3 r4 r5 r6'",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "En observar, `r3`=12, `r4`=−3, `r5`=3 y `r6`=1. Con vector vacío, suma y conteo son 0 y el indicador vale 0. Con un único 42 son 42, 42, 1 y 1. El estado Linux es el byte bajo de la suma.",
        "resultLabel": "Ver estado esperado",
        "hint": "Para el caso vacío, retira la línea .word y conserva las etiquetas. Para el caso unitario, reemplázala por .word 42. La longitud se recalcula al ensamblar.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/control-flujo/busqueda-lineal",
    "remember": "Comprueba el límite de índice antes de cargar, incluso al reanudar una búsqueda.",
    "examples": [
      {
        "id": "asm-arm/control-flujo/busqueda-lineal/buscar-desde-cero",
        "title": "Encontrar la primera coincidencia",
        "instructions": "Buscar 7 en el vector empezando en el índice 0.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    mov r2, #0\n    mov r0, #255\n.Lbuscar:\n    cmp r2, #6\n    bhs .Lsalir\n    ldr r3, [r1, r2, lsl #2]\n    cmp r3, #7\n    moveq r0, r2\n    beq .Lsalir\n    add r2, r2, #1\n    b .Lbuscar\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word -3, 7, 0, -1, 7, 2",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 1,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La primera coincidencia desde ese punto está en el índice 1 y se observa como estado 1. Si no aparece, el estado es 255.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/control-flujo/busqueda-lineal/buscar-desde-dos",
        "title": "Encontrar la siguiente coincidencia",
        "instructions": "Buscar 7 en el vector empezando en el índice 2.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    mov r2, #2\n    mov r0, #255\n.Lbuscar:\n    cmp r2, #6\n    bhs .Lsalir\n    ldr r3, [r1, r2, lsl #2]\n    cmp r3, #7\n    moveq r0, r2\n    beq .Lsalir\n    add r2, r2, #1\n    b .Lbuscar\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word -3, 7, 0, -1, 7, 2",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 4,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La primera coincidencia desde ese punto está en el índice 4 y se observa como estado 4. Si no aparece, el estado es 255.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  }
];
