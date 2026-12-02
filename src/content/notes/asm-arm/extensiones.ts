// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/extensiones/definicion",
    "remember": "Declara la CPU, las extensiones y el entorno antes de ensamblar. Comprueba los resultados antes de medir el rendimiento.",
    "related": [
      "lenguajes/asm-arm/extensiones/vfp",
      "lenguajes/asm-arm/extensiones/neon",
      "lenguajes/asm-arm/extensiones/exclusivos",
      "lenguajes/asm-arm/extensiones/rendimiento"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/definicion/identificar-bits-fp",
        "title": "Identificar los bits de un valor FP",
        "instructions": "Mover 1.0 de un registro FP a uno entero sin convertir su valor numérico.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    fmov s0, #1.0\n    fmov w1, s0\n    mov w2, #0x3f800000\n    cmp w1, w2\n    cset w0, ne\n    mov x8, #93\n    svc #0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53 y FP.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "W1 contiene 0x3f800000, la representación de 1.0 en precisión simple. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado comprueba la representación copiada por FMOV. Una conversión a entero daría 1.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/extensiones/vfp",
    "remember": "VCMP escribe sus indicadores en FPSCR. VMRS los copia a APSR para que una condición A32 pueda usarlos.",
    "note": "VFPv2 requiere que el entorno habilite la unidad. En Linux la prepara el kernel. El ejemplo es A32 escalar. Cortex-M0 y Cortex-M3 carecen de esta FPU. La convención de llamada para argumentos FP depende de la ABI.",
    "related": [
      "lenguajes/asm-arm/aapcs32/abi-float",
      "lenguajes/asm-arm/extensiones/fp-a64"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/vfp/sumar-dobles",
        "title": "Sumar dos dobles en ARM1176",
        "instructions": "Sumar 1.5 y 2.25 en D2 y comparar el resultado con 3.75.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.fpu vfpv2\n.arm\n.text\n.global _start\n_start:\n    vldr d0, uno\n    vldr d1, dos\n    vldr d3, referencia\n    vadd.f64 d2, d0, d1\n    vcmp.f64 d2, d3\n    vmrs APSR_nzcv, FPSCR\n    mov r0, #0\n    movne r0, #1\n    mov r7, #1\n    svc #0\n\n.balign 8\nuno:        .double 1.5\ndos:        .double 2.25\nreferencia: .double 3.75",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -mfpu=vfpv2 -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils para Linux ARM EABI y QEMU user-mode con CPU ARM1176 y VFPv2.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "D2 contiene 3.75 y el proceso termina con estado 0. Con VSUB en lugar de VADD, D2 contiene −0.75 y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "Los tres valores son fracciones binarias exactas. La comparación y el código de salida comprueban el resultado del programa enlazado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/extensiones/fp-a64",
    "remember": "FCMP actualiza NZCV directamente. Una comparación con NaN es no ordenada y requiere que se interpreten las condiciones de coma flotante.",
    "note": "El ejemplo presupone FP habilitado. FPCR controla, entre otros comportamientos, el modo de redondeo. FPSR registra estados de excepción.",
    "related": [
      "lenguajes/asm-arm/extensiones/vfp",
      "lenguajes/asm-arm/extensiones/neon",
      "lenguajes/asm-arm/aarch64/nzcv-a64"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/fp-a64/multiplicar-escalares",
        "title": "Multiplicar en precisión simple",
        "instructions": "Calcular 1.5 × 2.25 en S2 y compararlo con 3.375.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    fmov s0, #1.5\n    fmov s1, #2.25\n    fmul s2, s0, s1\n    fmov s3, #3.375\n    fcmp s2, s3\n    cset w0, ne\n    mov x8, #93\n    svc #0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53 y FP.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "S2 contiene 3.375. El estado es 0. Cambiar FMUL por FADD da 3.75 y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "El programa comprueba un caso exacto de precisión simple con FCMP y el estado de salida.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/extensiones/neon",
    "remember": "Comprueba todos los carriles. El ancho del vector y el tamaño de cada elemento son parte de la instrucción.",
    "note": "La receta requiere Advanced SIMD. La disponibilidad de VFPv2 en el ARM1176 solo permite las operaciones de coma flotante de ese perfil. En AArch64, Linux expone FP y ASIMD mediante HWCAP para detectar capacidades en tiempo de ejecución.",
    "related": [
      "lenguajes/asm-arm/extensiones/fp-a64",
      "lenguajes/asm-arm/extensiones/acceso-eficiente",
      "lenguajes/asm-arm/extensiones/rendimiento"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/neon/sumar-cuatro-carriles",
        "title": "Sumar y verificar cuatro carriles",
        "instructions": "Sumar dos vectores de cuatro palabras y comprobar los cuatro elementos de la salida.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adr x1, a\n    adr x2, b\n    ldr q0, [x1]\n    ldr q1, [x2]\n    add v2.4s, v0.4s, v1.4s\n\n    adr x1, referencia\n    ldr q3, [x1]\n    cmeq v3.4s, v2.4s, v3.4s\n    uminv s3, v3.4s\n    fmov w3, s3\n    cmn w3, #1\n    cset w0, ne\n    mov x8, #93\n    svc #0\n\n.section .rodata\n.balign 16\na:          .word 1, 2, 3, 4\nb:          .word 10, 20, 30, 40\nreferencia: .word 11, 22, 33, 44",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53 y Advanced SIMD.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "V2.4S contiene [11, 22, 33, 44]. CMEQ genera cuatro máscaras y UMINV comprueba que todas sean 0xffffffff. El estado es 0. Cambiar la referencia de un solo carril hace que el estado sea 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "El oráculo revisa cada elemento antes de convertir las máscaras en un estado de salida.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/extensiones/exclusivos",
    "remember": "Comprueba el registro de estado del almacén. Una reserva puede perderse y el reintento empieza con otra carga exclusiva.",
    "note": "Usa memoria normal compartida y alineada al ancho del acceso. CLREX abandona la reserva del contexto que ejecuta la instrucción. El perfil de esta receta usa el par exclusivo de Armv8-A, sin depender de las instrucciones atómicas LSE de Armv8.1-A.",
    "related": [
      "lenguajes/asm-arm/extensiones/barreras",
      "lenguajes/asm-arm/extensiones/acceso-eficiente",
      "lenguajes/asm-arm/aapcs64/argumentos-a64"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/exclusivos/reintentar-incremento",
        "title": "Forzar un fallo y volver a incrementar",
        "instructions": "Observar que STLXR falla tras CLREX, comprobar que respetó el valor anterior y llamar a una rutina que reintenta hasta actualizarlo.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adr x0, contador\n    ldaxr w1, [x0]\n    add w1, w1, #1\n    clrex\n    stlxr w2, w1, [x0]\n    cmp w2, #1\n    b.ne .Lerror\n    ldr w1, [x0]\n    cmp w1, #41\n    b.ne .Lerror\n\n    bl incrementar\n    adr x0, contador\n    ldr w1, [x0]\n    cmp w1, #42\n    cset w0, ne\n    b .Lsalir\n.Lerror:\n    mov w0, #1\n.Lsalir:\n    mov x8, #93\n    svc #0\n\n.data\n.balign 4\ncontador: .word 41",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-as -march=armv8-a -o incrementar.o incrementar.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o incrementar.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "incrementar.s",
            "language": "asm",
            "code": ".arch armv8-a\n.text\n.global incrementar\n.type incrementar, %function\nincrementar:\n.Lreintentar:\n    ldaxr w1, [x0]\n    add w1, w1, #1\n    stlxr w2, w1, [x0]\n    cbnz w2, .Lreintentar\n    ret\n.size incrementar, .-incrementar"
          }
        ],
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El primer STLXR devuelve 1 y el contador sigue en 41. La rutina hace un almacén exclusivo exitoso y el contador queda en 42. El proceso termina con estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "CLREX vuelve reproducible el caso de reserva perdida en un solo hilo. La rutina también puede vincularse con hilos POSIX para comprobar el total de incrementos bajo concurrencia.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/extensiones/barreras",
    "remember": "Elige la barrera según qué debe observarse y en qué dominio. ISH indica el dominio interno compartido.",
    "note": "Para publicar hacia otro núcleo en memoria normal compartida, un emisor puede escribir el dato, ejecutar DMB ISH y publicar la marca. Un receptor que lee la marca publicada ejecuta DMB ISH antes de leer el dato. LDAR y STLR permiten expresar el acquire y release de la marca en A64. Una barrera por sí sola no convierte una actualización de varios pasos en atómica.",
    "related": [
      "lenguajes/asm-arm/extensiones/exclusivos",
      "lenguajes/asm-arm/bare-metal/mmio"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/barreras/publicar-con-dmb",
        "title": "Recorrer el patrón de publicación",
        "instructions": "Escribir el dato antes de publicar una marca y leerlo después de comprobar la marca.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adr x1, datos\n    mov w2, #42\n    str w2, [x1]\n    dmb ish\n    mov w2, #1\n    str w2, [x1, #4]\n\n    ldr w2, [x1, #4]\n    cmp w2, #1\n    b.ne .Lerror\n    dmb ish\n    ldr w2, [x1]\n    cmp w2, #42\n    cset w0, ne\n    b .Lsalir\n.Lerror:\n    mov w0, #1\n.Lsalir:\n    mov x8, #93\n    svc #0\n\n.data\n.balign 4\ndatos: .word 0, 0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La marca vale 1, el dato leído vale 42 y el estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "Ambos papeles se ejecutan en un solo hilo para comprobar el resultado del ejemplo. La observación del orden entre núcleos requiere un experimento concurrente y un análisis del modelo de memoria.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/extensiones/acceso-eficiente",
    "remember": "Respeta los requisitos de la instrucción y del tipo de memoria. Diseña el acceso alrededor del tamaño y la disposición de los datos.",
    "note": "A64 admite muchos accesos desalineados a memoria normal según su configuración. Los accesos exclusivos necesitan alineación natural y los accesos a memoria de dispositivo pueden fallar si están desalineados. Una alineación mayor elegida por el programa puede ayudar a controlar qué límites atraviesa el dato. Su efecto en el tiempo depende del procesador y del patrón de acceso.",
    "related": [
      "lenguajes/asm-arm/direccionamiento/alineacion",
      "lenguajes/asm-arm/aapcs64/pares",
      "lenguajes/asm-arm/extensiones/rendimiento"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/acceso-eficiente/cargar-par-alineado",
        "title": "Alinear y cargar dos palabras",
        "instructions": "Comprobar una dirección alineada a 16 bytes y cargar de ella las dos palabras con LDP.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adr x1, par\n    tst x1, #15\n    b.ne .Lerror\n    ldp w2, w3, [x1]\n    add w2, w2, w3\n    cmp w2, #42\n    cset w0, ne\n    b .Lsalir\n.Lerror:\n    mov w0, #1\n.Lsalir:\n    mov x8, #93\n    svc #0\n\n.section .rodata\n.byte 0\n.balign 16\npar: .word 17, 25",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "LDP carga 17 y 25, cuya suma es 42. El estado es 0. Si desplazas X1 un byte, el programa devuelve 1 antes de LDP.",
        "resultLabel": "Ver estado esperado",
        "hint": "La prueba comprueba tanto la condición de alineación elegida como el contenido cargado. Los 16 bytes son una decisión de este ejemplo.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/extensiones/rendimiento",
    "remember": "Comprueba la equivalencia primero. Compara el tiempo o los ciclos con repeticiones sobre el sistema que se quiere caracterizar.",
    "note": "QEMU sirve para reproducir el resultado y examinar el flujo. Sus tiempos, y los de la vista previa de AllDoc, no representan los ciclos de un procesador físico. En hardware, mide cada variante por separado con la misma entrada y los mismos ajustes de compilación. Registra el modelo de CPU, el tamaño del vector y la variabilidad entre repeticiones. Usa el PMU para ciclos e instrucciones si el sistema ofrece los contadores. Las cuatro palabras de esta receta sirven para comprobar el algoritmo. Para medir, usa un trabajo que se distinga del coste de iniciar el proceso.",
    "related": [
      "lenguajes/asm-arm/extensiones/acceso-eficiente",
      "lenguajes/asm-arm/extensiones/neon",
      "lenguajes/asm-arm/linux-aarch64/qemu-a64"
    ],
    "examples": [
      {
        "id": "asm-arm/extensiones/rendimiento/comparar-recorridos",
        "title": "Comparar dos recorridos con la misma suma",
        "instructions": "Sumar cuatro palabras de una en una y luego por pares. Comparar ambos resultados e inspeccionar cómo cambia el cuerpo de cada bucle.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adr x1, datos\n    mov w2, #4\n    bl sumar_escalar\n    mov w19, w0\n\n    adr x1, datos\n    mov w2, #2\n    bl sumar_pares\n    cmp w0, w19\n    b.ne .Lerror\n    cmp w0, #10\n    cset w0, ne\n    b .Lsalir\n.Lerror:\n    mov w0, #1\n.Lsalir:\n    mov x8, #93\n    svc #0\n\nsumar_escalar:\n    mov w0, #0\n.Luno:\n    ldr w3, [x1], #4\n    add w0, w0, w3\n    subs w2, w2, #1\n    b.ne .Luno\n    ret\n\nsumar_pares:\n    mov w0, #0\n.Ldos:\n    ldp w3, w4, [x1], #8\n    add w0, w0, w3\n    add w0, w0, w4\n    subs w2, w2, #1\n    b.ne .Ldos\n    ret\n\n.section .rodata\n.balign 16\ndatos: .word 1, 2, 3, 4",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  aarch64-linux-gnu-objdump -d main &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Ambos recorridos suman 10 y el estado es 0. En el desensamblado se ven 4 instrucciones por vuelta escalar (4 vueltas) y 5 por vuelta por pares (2 vueltas). El recuento de 16 y 10 corresponde solo al cuerpo de cada bucle.",
        "resultLabel": "Ver estado esperado",
        "hint": "El programa compara ambos resultados con una referencia. El recuento se deduce del desensamblado y del número de iteraciones de esta entrada fija.",
        "external": true
      }
    ]
  }
];
