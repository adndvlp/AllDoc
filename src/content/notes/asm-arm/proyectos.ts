// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/proyectos/definicion",
    "remember": "Entrega los archivos y comandos necesarios para reproducir el resultado.",
    "examples": [
      {
        "id": "asm-arm/proyectos/definicion/modulos-basicos",
        "title": "Separar una función en otra unidad",
        "instructions": "Ensamblar main.s y sumar.s en objetos independientes.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl sumar\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-as -o sumar.o sumar.s &&\n  arm-linux-gnueabi-readelf -r main.o &&\n  arm-linux-gnueabi-ld -e _start -o main main.o sumar.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "sumar.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global sumar\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n.section .note.GNU-stack,\"\",%progbits"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El objeto sumar.o aporta el símbolo sumar. El resultado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/proyectos/archivos",
    "remember": "Usa GCC para una fuente .S con macros del preprocesador.",
    "examples": [
      {
        "id": "asm-arm/proyectos/archivos/asm-con-cpp",
        "title": "Preprocesar dos constantes",
        "instructions": "Definir 7 y 5 en la fuente preprocesada.",
        "code": "#define PRIMERO 7\n#define SEGUNDO 5\n.syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #PRIMERO\n    add r0, r0, #SEGUNDO\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.S",
        "commands": "arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -c -o main.o main.S &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El preprocesador sustituye los nombres por números y el programa termina con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/proyectos/include",
    "remember": "Fija el directorio desde el que se ejecuta el ensamblador e incluye el fragmento en la receta.",
    "examples": [
      {
        "id": "asm-arm/proyectos/include/constantes-en-inc",
        "title": "Incluir constantes externas",
        "instructions": "Mantener los valores de configuración en un fragmento.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.include \"valores.inc\"\n.text\n.global _start\n_start:\n    mov r0, #PRIMERO\n    add r0, r0, #SEGUNDO\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "valores.inc",
            "language": "asm",
            "code": ".equ PRIMERO, 7\n.equ SEGUNDO, 5"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El fragmento define PRIMERO=7 y SEGUNDO=5. El estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/proyectos/macros",
    "remember": "Usa etiquetas locales únicas cuando la plantilla genere saltos.",
    "examples": [
      {
        "id": "asm-arm/proyectos/macros/macro-sumar",
        "title": "Expandir una suma inmediata",
        "instructions": "Sustituir el parámetro numérico dentro de ADD.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.macro sumar_inmediato valor\n    add r0, r0, #\\valor\n.endm\n.text\n.global _start\n_start:\n    mov r0, #7\n    sumar_inmediato 5\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La invocación produce add r0, r0, #5 y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/proyectos/externos",
    "remember": "Exporta la definición y añade su objeto al enlace.",
    "examples": [
      {
        "id": "asm-arm/proyectos/externos/exportar-sumar",
        "title": "Compartir sumar entre archivos",
        "instructions": "Declarar el uso externo y exportar sumar en el archivo que la define.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.extern sumar\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl sumar\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-as -o sumar.o sumar.s &&\n  arm-linux-gnueabi-readelf -r main.o &&\n  arm-linux-gnueabi-ld -e _start -o main main.o sumar.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "sumar.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global sumar\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n.section .note.GNU-stack,\"\",%progbits"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "main.o referencia sumar y sumar.o lo define. El ELF devuelve estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/proyectos/makefile",
    "remember": "Separa los objetivos de compilación, prueba y limpieza.",
    "examples": [
      {
        "id": "asm-arm/proyectos/makefile/objetivos-build-test-clean",
        "title": "Compilar y probar con make",
        "instructions": "Crear el ELF con dependencias explícitas.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "make build && make test\n# Para limpiar el proyecto: make clean",
        "language": "asm",
        "files": [
          {
            "filename": "Makefile",
            "language": "makefile",
            "code": "ARM_AS ?= arm-linux-gnueabi-as\nARM_LD ?= arm-linux-gnueabi-ld\nQEMU ?= qemu-arm\n\n.PHONY: build test clean\nbuild: main\n\nmain: main.o\n\t$(ARM_LD) -e _start -o $@ $<\n\nmain.o: main.s\n\t$(ARM_AS) -mcpu=arm1176jzf-s -o $@ $<\n\ntest: main\n\t$(QEMU) -cpu arm1176 ./main\n\nclean:\n\trm -f main main.o"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode y Make",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "make test termina con estado 0. Editar main.s invalida main.o y main.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/proyectos/ordenacion",
    "remember": "Comprueba el límite del prefijo antes de leer el elemento anterior.",
    "examples": [
      {
        "id": "asm-arm/proyectos/ordenacion/insercion-cuatro",
        "title": "Ordenar cuatro enteros en memoria",
        "instructions": "Ordenar [7, −3, 7, 0] usando comparaciones con signo.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r0, =vector\n    mov r1, #4\n    bl ordenar\n    ldr r1, =vector\n    ldr r2, [r1]\n    cmn r2, #3\n    bne .Lincorrecto\n    ldr r2, [r1, #4]\n    cmp r2, #0\n    bne .Lincorrecto\n    ldr r2, [r1, #8]\n    cmp r2, #7\n    bne .Lincorrecto\n    ldr r2, [r1, #12]\n    cmp r2, #7\n    bne .Lincorrecto\n    mov r0, #0\n    b .Lsalir\n.Lincorrecto:\n    mov r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type ordenar, %function\nordenar:\n    cmp r1, #1\n    bxls lr\n    push {r4-r6, lr}\n    mov r2, #1\n.Lsiguiente:\n    ldr r4, [r0, r2, lsl #2]\n    mov r3, r2\n.Lbuscar:\n    cmp r3, #0\n    beq .Linsertar\n    sub r5, r3, #1\n    ldr r6, [r0, r5, lsl #2]\n    cmp r6, r4\n    ble .Linsertar\n    str r6, [r0, r3, lsl #2]\n    mov r3, r5\n    b .Lbuscar\n.Linsertar:\n    str r4, [r0, r3, lsl #2]\n    add r2, r2, #1\n    cmp r2, r1\n    blo .Lsiguiente\n    pop {r4-r6, lr}\n    bx lr\n.size ordenar, .-ordenar\n\n.ltorg\n.data\n.balign 4\nvector: .word 7, -3, 7, 0\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El vector queda [−3, 0, 7, 7]. El programa lo comprueba y termina con estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/proyectos/proyecto-vector",
    "remember": "La longitud cero admite un puntero nulo y deja intacta la salida del mínimo.",
    "note": "La suma usa aritmética modular de 32 bits. El arranque escribe por Linux EABI para ejecutar con ARMv6 sin depender de la arquitectura mínima de una libc instalada.",
    "examples": [
      {
        "id": "asm-arm/proyectos/proyecto-vector/estadisticas-a32",
        "title": "Construir y probar la biblioteca",
        "instructions": "Construir la biblioteca y verificar datos, estado y registros desde C.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    bl main\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.global escribir\n.type escribir, %function\nescribir:\n    push {r7, lr}\n    mov r2, r1\n    mov r1, r0\n    mov r0, #1\n    mov r7, #4\n    svc #0\n    pop {r7, lr}\n    bx lr\n.size escribir, .-escribir\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "arranque.s",
        "commands": "make build && make test\n# Para inspeccionar el ELF: arm-linux-gnueabi-readelf -h -A vector\n# Para limpiar el proyecto: make clean",
        "language": "asm",
        "files": [
          {
            "filename": "main.c",
            "language": "c",
            "code": "#include <stddef.h>\n#include <stdint.h>\n\nextern uint32_t suma_vector(const int32_t *v, uint32_t n);\nextern int minimo_vector(const int32_t *v, uint32_t n, int32_t *salida);\nextern uint32_t contar_positivos(const int32_t *v, uint32_t n);\nextern uint32_t contar_iguales(const int32_t *v, uint32_t n, int32_t valor);\nextern int verificar_abi(const int32_t *v, uint32_t n);\nextern int escribir(const char *s, uint32_t n);\n\nint main(void) {\n    static const int32_t v[] = {-3, 7, 0, -1, 7, 2};\n    static const int32_t unico[] = {42};\n    const uint32_t n = sizeof v / sizeof v[0];\n    uint32_t suma = suma_vector(v, n);\n    int32_t minimo = 99;\n\n    if (suma != 12 || !minimo_vector(v, n, &minimo) || minimo != -3 ||\n        contar_positivos(v, n) != 3 || contar_iguales(v, n, 7) != 2 ||\n        contar_iguales(v, n, 5) != 0)\n        return 1;\n\n    minimo = 99;\n    if (suma_vector(NULL, 0) != 0 || minimo_vector(NULL, 0, &minimo) ||\n        minimo != 99 || contar_positivos(NULL, 0) != 0 ||\n        contar_iguales(NULL, 0, 7) != 0)\n        return 1;\n\n    if (suma_vector(unico, 1) != 42 || !minimo_vector(unico, 1, &minimo) ||\n        minimo != 42 || contar_positivos(unico, 1) != 1 || contar_iguales(unico, 1, 42) != 1)\n        return 1;\n\n    if (verificar_abi(v, n) || verificar_abi(NULL, 0))\n        return 2;\n\n    // La semilla suma dos dígitos. Formatearlos sin libc ni división.\n    char salida[] = {'0', '0', '\\n'};\n    while (suma >= 10) {\n        suma -= 10;\n        ++salida[0];\n    }\n    salida[1] += suma;\n    return escribir(salida, sizeof salida) == sizeof salida ? 0 : 3;\n}"
          },
          {
            "filename": "estadisticas.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n\n.global suma_vector\n.type suma_vector, %function\nsuma_vector:\n    push {r4, lr}\n    mov r4, #0\n    cmp r1, #0\n    beq .Lfin_suma\n.Lsumar:\n    ldr r2, [r0], #4\n    add r4, r4, r2\n    subs r1, r1, #1\n    bne .Lsumar\n.Lfin_suma:\n    mov r0, r4\n    pop {r4, lr}\n    bx lr\n.size suma_vector, .-suma_vector\n\n.global minimo_vector\n.type minimo_vector, %function\nminimo_vector:\n    cmp r1, #0\n    moveq r0, #0\n    bxeq lr\n    ldr r3, [r0], #4\n.Lminimo:\n    subs r1, r1, #1\n    beq .Lfin_minimo\n    ldr r12, [r0], #4\n    cmp r12, r3\n    movlt r3, r12\n    b .Lminimo\n.Lfin_minimo:\n    str r3, [r2]\n    mov r0, #1\n    bx lr\n.size minimo_vector, .-minimo_vector\n\n.global contar_positivos\n.type contar_positivos, %function\ncontar_positivos:\n    mov r2, #0\n    cmp r1, #0\n    beq .Lfin_positivos\n.Lpositivos:\n    ldr r3, [r0], #4\n    cmp r3, #0\n    addgt r2, r2, #1\n    subs r1, r1, #1\n    bne .Lpositivos\n.Lfin_positivos:\n    mov r0, r2\n    bx lr\n.size contar_positivos, .-contar_positivos\n\n.global contar_iguales\n.type contar_iguales, %function\ncontar_iguales:\n    mov r3, #0\n    cmp r1, #0\n    beq .Lfin_iguales\n.Liguales:\n    ldr r12, [r0], #4\n    cmp r12, r2\n    addeq r3, r3, #1\n    subs r1, r1, #1\n    bne .Liguales\n.Lfin_iguales:\n    mov r0, r3\n    bx lr\n.size contar_iguales, .-contar_iguales\n.section .note.GNU-stack,\"\",%progbits"
          },
          {
            "filename": "verificar-abi.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n\n.global verificar_abi\n.type verificar_abi, %function\nverificar_abi:\n    push {r4-r11, lr}\n    sub sp, sp, #4\n    tst sp, #7\n    bne .Lfallo\n    @ El arnés es monohilo. Conserva SP fuera de la pila para detectar un retorno incorrecto.\n    ldr r2, =sp_guardado\n    str sp, [r2]\n    mov r4, #21\n    mov r5, #22\n    mov r6, #23\n    mov r7, #24\n    mov r8, #25\n    mov r9, #26\n    mov r10, #27\n    mov r11, #28\n    bl suma_vector\n    ldr r2, =sp_guardado\n    ldr r2, [r2]\n    cmp sp, r2\n    mov sp, r2\n    bne .Lfallo\n    cmp r4, #21\n    bne .Lfallo\n    cmp r5, #22\n    bne .Lfallo\n    cmp r6, #23\n    bne .Lfallo\n    cmp r7, #24\n    bne .Lfallo\n    cmp r8, #25\n    bne .Lfallo\n    cmp r9, #26\n    bne .Lfallo\n    cmp r10, #27\n    bne .Lfallo\n    cmp r11, #28\n    bne .Lfallo\n    mov r0, #0\n    b .Lregresar\n.Lfallo:\n    mov r0, #1\n.Lregresar:\n    add sp, sp, #4\n    pop {r4-r11, lr}\n    bx lr\n.size verificar_abi, .-verificar_abi\n\n.ltorg\n.bss\n.balign 4\nsp_guardado: .skip 4\n.section .note.GNU-stack,\"\",%progbits"
          },
          {
            "filename": "Makefile",
            "language": "makefile",
            "code": "ARM_CC ?= arm-linux-gnueabi-gcc\nQEMU ?= qemu-arm\nCPU_FLAGS := -mcpu=arm1176jzf-s -marm -mfloat-abi=soft\nCFLAGS := -g -Os -ffreestanding -fno-builtin -fno-pie -fno-stack-protector\nLDFLAGS := -nostdlib -static -no-pie -Wl,-e,_start\nOBJECTS := arranque.o main.o estadisticas.o verificar-abi.o\n\n.PHONY: build test clean\nbuild: vector\n\nvector: $(OBJECTS)\n\t$(ARM_CC) $(CPU_FLAGS) $(LDFLAGS) -o $@ $(OBJECTS)\n\n%.o: %.s\n\t$(ARM_CC) $(CPU_FLAGS) -g -c -o $@ $<\n\nmain.o: main.c\n\t$(ARM_CC) $(CPU_FLAGS) $(CFLAGS) -c -o $@ $<\n\ntest: vector\n\t$(QEMU) -cpu arm1176 ./vector\n\nclean:\n\trm -f vector $(OBJECTS)"
          }
        ],
        "archive": "estadisticas-a32.zip",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode y GNU Make",
        "expectedLinux": {
          "status": 0,
          "stdout": "12\n"
        },
        "resultKind": "salida",
        "textOutput": "La salida es 12 y el estado es 0. El arnés comprueba mínimo −3, 3 positivos, dos apariciones de 7, vector vacío, vector unitario, preservación de r4–r11 y restauración y alineación de SP.",
        "resultLabel": "Ver salida esperada",
        "hint": "Cada función se llama con datos concretos desde main.c. El arnés ASM comprueba la llamada normal y vacía a suma_vector y recupera su SP para informar un retorno defectuoso.",
        "external": true
      }
    ]
  }
];
