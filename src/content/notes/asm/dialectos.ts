// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/dialectos/definicion",
    "remember": "Identifica ensamblador, formato, ABI y sistema operativo al portar una receta.",
    "examples": [
      {
        "id": "asm/dialectos/definicion/salir-desde-linux",
        "title": "Elegir ensamblador y formato para Linux",
        "instructions": "Ensamblar y enlazar un ELF64 con NASM.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    mov edi, 7\n    add edi, 5\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  readelf -h main &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El perfil es Linux x86-64. El comando readelf muestra ELF64 y el programa termina con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/dialectos/nasm-gas",
    "remember": "Porta las directivas y las formas de direccionamiento además de la instrucción.",
    "examples": [
      {
        "id": "asm/dialectos/nasm-gas/cotejar-mismo-codigo",
        "title": "Cotejar los bytes de NASM y GAS Intel",
        "instructions": "Ensamblar el mismo cálculo con dos dialectos y comparar las secciones .text.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    mov edi, 7\n    add edi, 5\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  as --64 intel.s -o gas.o &&\n  objcopy -O binary -j .text main.o nasm.bin &&\n  objcopy -O binary -j .text gas.o gas.bin &&\n  cmp nasm.bin gas.bin &&\n  ld -m elf_x86_64 -o nasm main.o &&\n  ld -m elf_x86_64 -o gas gas.o\n./nasm; printf 'Estado NASM: %s\\n' \"$?\"\n./gas; printf 'Estado GAS: %s\\n' \"$?\"",
        "language": "nasm",
        "files": [
          {
            "filename": "intel.s",
            "language": "asm",
            "code": ".intel_syntax noprefix\n.global _start\n.text\n_start:\n    mov edi, 7\n    add edi, 5\n    mov eax, 60\n    syscall\n\n.section .note.GNU-stack,\"\",@progbits"
          }
        ],
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GNU as, objcopy y cmp",
        "resultKind": "estado",
        "textOutput": "cmp confirma que los bytes de .text coinciden en este ejemplo. Ambos ELF terminan con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/dialectos/att",
    "remember": "Lee primero el tamaño y luego el orden de operandos. Comprueba el resultado con un desensamblado.",
    "examples": [
      {
        "id": "asm/dialectos/att/cotejar-fuente-destino",
        "title": "Escribir el mismo cálculo en AT&T",
        "instructions": "Ensamblar MOV y ADD de 32 bits con sufijo l.",
        "code": ".att_syntax prefix\n.global _start\n.text\n_start:\n    movl $7, %edi\n    addl $5, %edi\n    movl $60, %eax\n    syscall\n\n.section .note.GNU-stack,\"\",@progbits",
        "filename": "main.s",
        "commands": "as --64 main.s -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "gas-linux-x64",
        "requirements": "GNU as · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "EDI contiene 12. El programa termina con estado 12 igual que su equivalente en Intel.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/dialectos/masm",
    "remember": "Usa un Developer Command Prompt x64 y la ABI acordada con el llamador.",
    "examples": [
      {
        "id": "asm/dialectos/masm/ensamblar-procedimiento",
        "title": "Inspeccionar un procedimiento COFF",
        "instructions": "Crear un objeto de 64 bits y comprobar su símbolo.",
        "code": "OPTION CASEMAP:NONE\n.code\nPUBLIC sumar_dos\nsumar_dos PROC\n    mov eax, ecx\n    add eax, edx\n    ret\nsumar_dos ENDP\nEND",
        "filename": "main.asm",
        "commands": "ml64 /nologo /c /Fo modulo.obj main.asm && dumpbin /headers /symbols modulo.obj",
        "language": "asm",
        "commandsLanguage": "batch",
        "profile": "masm-windows-x64",
        "requirements": "MASM (ml64) · Developer Command Prompt x64 · Windows (COFF/PE32+)",
        "resultKind": "inspeccion",
        "textOutput": "modulo.obj es un objeto COFF AMD64 con el símbolo sumar_dos. La receta inspecciona el objeto.",
        "resultLabel": "Ver inspección esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/dialectos/formatos",
    "remember": "Elige el formato para el enlazador y la plataforma. La arquitectura x86-64 puede ser la misma en los tres.",
    "examples": [
      {
        "id": "asm/dialectos/formatos/inspeccionar-cabeceras",
        "title": "Emitir tres objetos desde la misma fuente",
        "instructions": "Identificar el formato de cada objeto con file.",
        "code": "bits 64\nglobal muestra\nsection .text\nmuestra:\n    mov eax, 12\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o muestra-elf.o &&\n  nasm -f win64 main.asm -o muestra-coff.obj &&\n  nasm -f macho64 main.asm -o muestra-macho.o &&\n  file muestra-elf.o muestra-coff.obj muestra-macho.o",
        "language": "nasm",
        "profile": "nasm-x64-objetos",
        "requirements": "NASM · objetos x86-64. file",
        "resultKind": "inspeccion",
        "textOutput": "file distingue un objeto ELF64, un objeto COFF AMD64 y un objeto Mach-O x86-64. Cada archivo contiene la misma función.",
        "resultLabel": "Ver inspección esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/dialectos/windows",
    "remember": "Una función no hoja reserva los 32 bytes de argumentos más el ajuste de alineación antes de CALL.",
    "note": "PROC FRAME y .ALLOCSTACK describen el prólogo en el objeto. El epílogo deshace exactamente su reserva.",
    "examples": [
      {
        "id": "asm/dialectos/windows/enlazar-desde-c",
        "title": "Llamar a una función C desde MASM",
        "instructions": "Comprobar una llamada con marco y signos de unwind.",
        "code": "OPTION CASEMAP:NONE\nEXTERN doblar:PROC\n.code\nPUBLIC operar\noperar PROC FRAME\n    sub rsp, 40\n    .allocstack 40\n    .endprolog\n    call doblar\n    add rsp, 40\n    ret\noperar ENDP\nEND",
        "filename": "main.asm",
        "commands": "ml64 /nologo /c /Fo modulo.obj main.asm && cl /nologo /W4 /O2 /Fe:main.exe main.c modulo.obj && main.exe",
        "language": "asm",
        "commandsLanguage": "batch",
        "cSource": {
          "filename": "main.c",
          "code": "extern int operar(int entrada);\n\nint doblar(int entrada) {\n    return entrada + entrada;\n}\n\nint main(void) {\n    return operar(6) == 12 ? 0 : 1;\n}"
        },
        "profile": "masm-windows-x64",
        "requirements": "MASM (ml64) · Developer Command Prompt x64 · Windows (COFF/PE32+)",
        "resultKind": "estado",
        "textOutput": "doblar recibe 6 y devuelve 12. El comprobador C termina con estado 0. El objeto contiene .pdata y .xdata para describir el marco.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/dialectos/linux-i386",
    "remember": "Confirma que el archivo es ELF32 y que tu kernel o emulador admite IA-32.",
    "examples": [
      {
        "id": "asm/dialectos/linux-i386/probar-elf32",
        "title": "Ejecutar un ELF32 en un entorno compatible",
        "instructions": "Usar la syscall exit de i386 y verificar el formato.",
        "code": "bits 32\nglobal _start\nsection .text\n_start:\n    mov eax, 1\n    mov ebx, 12\n    int 0x80\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf32 main.asm -o main.o &&\n  ld -m elf_i386 -o main main.o &&\n  readelf -h main &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-i386",
        "requirements": "NASM · GNU ld · Linux i386 (ELF32)",
        "resultKind": "estado",
        "textOutput": "readelf muestra ELF32 e Intel 80386. En un entorno Linux compatible la salida es estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/dialectos/linux-i386/rechazar-r8d",
        "title": "Ver un registro fuera del perfil i386",
        "instructions": "Identificar un diagnóstico real antes del enlace.",
        "code": "bits 32\nsection .text\n    mov r8d, 1",
        "filename": "main.asm",
        "commands": "nasm -f elf32 main.asm -o main.o",
        "language": "nasm",
        "profile": "nasm-linux-i386",
        "requirements": "NASM · GNU ld · Linux i386 (ELF32)",
        "resultKind": "error-ensamblado",
        "textOutput": "NASM rechaza R8D bajo BITS 32 en la línea 3. Ese registro se codifica en modo de 64 bits.",
        "resultLabel": "Ver diagnóstico de ensamblado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
