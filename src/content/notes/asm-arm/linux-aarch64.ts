// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/linux-aarch64/definicion",
    "remember": "El proceso empieza en la dirección de entrada del ELF.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/definicion/primer-proceso-elf64",
        "title": "Salir desde _start en Linux AArch64",
        "instructions": "Construir el programa mínimo sin libc.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov w0, #0\n.Lsalir:\n    mov x8, #93\n    svc #0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Linux recibe el estado 0. El programa no escribe en stdout.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-aarch64/elf64",
    "remember": "Comprueba clase, máquina y punto de entrada con readelf -h.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/elf64/inspeccionar-dos-elf64",
        "title": "Inspeccionar el objeto y el ejecutable AArch64",
        "instructions": "Verificar que las dos etapas producen ELF64 de tipo distinto.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x0, #12\n.Lsalir:\n    mov x8, #93\n    svc #0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  aarch64-linux-gnu-readelf -h main.o main &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "main.o es ELF64 REL y main es ELF64 EXEC. Ambos indican AArch64. El ejecutable termina con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-aarch64/svc-a64",
    "remember": "X8 contiene el número de syscall. Los argumentos empiezan en X0.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/svc-a64/observar-retorno-svc",
        "title": "Comprobar el retorno de write antes de salir",
        "instructions": "Escribir A64 seguido de un salto de línea y verificar cuántos bytes devolvió Linux.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov w0, #1\n    adr x1, mensaje\n    mov x2, #4\n    mov x8, #64\n    svc #0\n    cmp x0, #4\n    cset w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0\nmensaje: .ascii \"A64\\n\"",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": "A64\n"
        },
        "resultKind": "salida",
        "textOutput": "write devuelve 4 en X0. En stdout aparece A64 y el estado final es 0.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-aarch64/exit-a64",
    "remember": "El estado de salida informa un byte. Un registro X conserva 64 bits.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/exit-a64/editar-suma-linux-a64",
        "title": "Cambiar el inmediato y observar el estado",
        "instructions": "Usar exit de Linux AArch64 para comprobar una suma pequeña.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x0, #7\n    add x0, x0, #5\n.Lsalir:\n    mov x8, #93\n    svc #0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El estado es 12. Cambia 5 por 9 para obtener 16.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-aarch64/write-a64",
    "remember": "Escribe la longitud en bytes y comprueba el retorno de la syscall.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/write-a64/escribir-arm64",
        "title": "Escribir una cadena sin libc",
        "instructions": "Obtener la longitud por diferencia de etiquetas y verificar la escritura.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov w0, #1\n    adr x1, mensaje\n    mov x2, #mensaje_fin-mensaje\n    mov x8, #64\n    svc #0\n    cmp x0, x2\n    cset w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0\nmensaje: .ascii \"ARM64\\n\"\nmensaje_fin:",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": "ARM64\n"
        },
        "resultKind": "salida",
        "textOutput": "stdout contiene ARM64 y un salto de línea. El estado es 0 si se escribieron los seis bytes.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-aarch64/read-a64",
    "remember": "Usa la cantidad leída al escribir el buffer. read no añade un terminador.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/read-a64/leer-ocho-bytes",
        "title": "Copiar a stdout hasta ocho bytes de stdin",
        "instructions": "Leer una vez y escribir solo los bytes que entregó la syscall.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov w0, #0\n    adrp x1, buffer\n    add x1, x1, :lo12:buffer\n    mov x2, #8\n    mov x8, #63\n    svc #0\n    cmp x0, #0\n    b.lt .Lerror\n    cbz x0, .Lsalir\n\n    mov x2, x0\n    mov w0, #1\n    mov x8, #64\n    svc #0\n    cmp x0, x2\n    cset w0, ne\n    b .Lsalir\n.Lerror:\n    mov w0, #1\n.Lsalir:\n    mov x8, #93\n    svc #0\n.bss\n.balign 8\nbuffer: .skip 8",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  printf 'ARM64\\n' | qemu-aarch64 -cpu cortex-a53 ./main",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": "ARM64\n",
          "input": "ARM64\n"
        },
        "resultKind": "salida",
        "textOutput": "Con entrada ARM64 seguida de salto de línea se escriben esos seis bytes y el estado es 0. Con EOF inmediato, stdout es vacío. Con diez bytes disponibles se copian los primeros ocho.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-aarch64/qemu-a64",
    "remember": "Ejecuta el ELF64 con qemu-aarch64 y selecciona una CPU compatible.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/qemu-a64/rastrear-exit-aarch64",
        "title": "Rastrear la salida de un proceso AArch64",
        "instructions": "Ver la llamada exit y el estado observado por la shell.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x0, #12\n.Lsalir:\n    mov x8, #93\n    svc #0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 -strace ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El rastreo en stderr muestra exit(12). La shell recibe 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-aarch64/proyecto-a64",
    "remember": "Conserva la interfaz de C y cambia la implementación de las funciones y el arranque.",
    "examples": [
      {
        "id": "asm-arm/linux-aarch64/proyecto-a64/estadisticas-a64",
        "title": "Construir y probar la biblioteca AArch64",
        "instructions": "Comprobar normal, vacío y unitario, la interfaz de C y la preservación de registros y SP.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    bl main\n    mov x8, #93\n    svc #0\n\n.global escribir\n.type escribir, %function\nescribir:\n    uxtw x2, w1\n    mov x1, x0\n    mov w0, #1\n    mov x8, #64\n    svc #0\n    ret\n.size escribir, .-escribir\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "arranque.s",
        "commands": "make build && make test\n# Después de guardar tus cambios al fuente:\nmake clean",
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
            "code": ".arch armv8-a\n.text\n\n.global suma_vector\n.type suma_vector, %function\nsuma_vector:\n    stp x19, x30, [sp, #-16]!\n    mov w19, #0\n    cbz w1, .Lfin_suma\n.Lsumar:\n    ldr w2, [x0], #4\n    add w19, w19, w2\n    subs w1, w1, #1\n    b.ne .Lsumar\n.Lfin_suma:\n    mov w0, w19\n    ldp x19, x30, [sp], #16\n    ret\n.size suma_vector, .-suma_vector\n\n.global minimo_vector\n.type minimo_vector, %function\nminimo_vector:\n    cbz w1, .Lvacio\n    ldr w3, [x0], #4\n.Lminimo:\n    subs w1, w1, #1\n    b.eq .Lfin_minimo\n    ldr w4, [x0], #4\n    cmp w4, w3\n    csel w3, w4, w3, lt\n    b .Lminimo\n.Lfin_minimo:\n    str w3, [x2]\n    mov w0, #1\n    ret\n.Lvacio:\n    mov w0, #0\n    ret\n.size minimo_vector, .-minimo_vector\n\n.global contar_positivos\n.type contar_positivos, %function\ncontar_positivos:\n    mov w3, #0\n    cbz w1, .Lfin_positivos\n.Lpositivos:\n    ldr w4, [x0], #4\n    cmp w4, #0\n    cinc w3, w3, gt\n    subs w1, w1, #1\n    b.ne .Lpositivos\n.Lfin_positivos:\n    mov w0, w3\n    ret\n.size contar_positivos, .-contar_positivos\n\n.global contar_iguales\n.type contar_iguales, %function\ncontar_iguales:\n    mov w3, #0\n    cbz w1, .Lfin_iguales\n.Liguales:\n    ldr w4, [x0], #4\n    cmp w4, w2\n    cinc w3, w3, eq\n    subs w1, w1, #1\n    b.ne .Liguales\n.Lfin_iguales:\n    mov w0, w3\n    ret\n.size contar_iguales, .-contar_iguales\n.section .note.GNU-stack,\"\",%progbits"
          },
          {
            "filename": "verificar-abi.s",
            "language": "asm",
            "code": ".arch armv8-a\n.text\n.global verificar_abi\n.type verificar_abi, %function\nverificar_abi:\n    stp x29, x30, [sp, #-16]!\n    stp x27, x28, [sp, #-16]!\n    stp x25, x26, [sp, #-16]!\n    stp x23, x24, [sp, #-16]!\n    stp x21, x22, [sp, #-16]!\n    stp x19, x20, [sp, #-16]!\n\n    mov x3, sp\n    tst x3, #15\n    b.ne .Lfallo\n    // Arnés monohilo: conserva SP fuera de la pila probada.\n    adrp x2, sp_guardado\n    str x3, [x2, :lo12:sp_guardado]\n    movz x19, #0x1234, lsl #48\n    movk x19, #21\n    mov x20, #22\n    mov x21, #23\n    mov x22, #24\n    mov x23, #25\n    mov x24, #26\n    mov x25, #27\n    mov x26, #28\n    mov x27, #29\n    mov x28, #30\n    mov x29, #31\n    bl suma_vector\n    adrp x2, sp_guardado\n    ldr x3, [x2, :lo12:sp_guardado]\n    cmp sp, x3\n    mov sp, x3\n    b.ne .Lfallo\n\n    movz x2, #0x1234, lsl #48\n    movk x2, #21\n    cmp x19, x2\n    b.ne .Lfallo\n    cmp x20, #22\n    b.ne .Lfallo\n    cmp x21, #23\n    b.ne .Lfallo\n    cmp x22, #24\n    b.ne .Lfallo\n    cmp x23, #25\n    b.ne .Lfallo\n    cmp x24, #26\n    b.ne .Lfallo\n    cmp x25, #27\n    b.ne .Lfallo\n    cmp x26, #28\n    b.ne .Lfallo\n    cmp x27, #29\n    b.ne .Lfallo\n    cmp x28, #30\n    b.ne .Lfallo\n    cmp x29, #31\n    cset w0, ne\n    b .Lregresar\n.Lfallo:\n    mov w0, #1\n.Lregresar:\n    ldp x19, x20, [sp], #16\n    ldp x21, x22, [sp], #16\n    ldp x23, x24, [sp], #16\n    ldp x25, x26, [sp], #16\n    ldp x27, x28, [sp], #16\n    ldp x29, x30, [sp], #16\n    ret\n.size verificar_abi, .-verificar_abi\n\n.bss\n.balign 8\nsp_guardado: .skip 8\n.section .note.GNU-stack,\"\",%progbits"
          },
          {
            "filename": "Makefile",
            "language": "makefile",
            "code": "ARM_CC ?= aarch64-linux-gnu-gcc\nQEMU ?= qemu-aarch64\nCPU_FLAGS := -march=armv8-a\nCFLAGS := -g -Os -ffreestanding -fno-builtin -fno-pie -fno-stack-protector\nLDFLAGS := -nostdlib -static -no-pie -Wl,-e,_start\nOBJECTS := arranque.o main.o estadisticas.o verificar-abi.o\n\n.PHONY: build test clean\nbuild: vector64\n\nvector64: $(OBJECTS)\n\t$(ARM_CC) $(CPU_FLAGS) $(LDFLAGS) -o $@ $(OBJECTS)\n\n%.o: %.s\n\t$(ARM_CC) $(CPU_FLAGS) -g -c -o $@ $<\n\nmain.o: main.c\n\t$(ARM_CC) $(CPU_FLAGS) $(CFLAGS) -c -o $@ $<\n\ntest: vector64\n\t$(QEMU) -cpu cortex-a53 ./vector64\n\nclean:\n\trm -f vector64 $(OBJECTS)"
          }
        ],
        "archive": "estadisticas-a64.zip",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. Make, GCC y GNU Binutils cruzados para Linux AArch64 y QEMU user-mode. La receta no enlaza libc",
        "expectedLinux": {
          "status": 0,
          "stdout": "12\n"
        },
        "resultKind": "salida",
        "textOutput": "La salida es 12 y el estado es 0. El programa comprueba suma, mínimo, conteos y preservación de X19–X29 y SP. El arnés comprueba los 64 bits de X19.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  }
];
