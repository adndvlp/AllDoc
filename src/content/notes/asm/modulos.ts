// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/modulos/definicion",
    "remember": "Inspecciona con nasm -E qué texto recibe el ensamblador y con readelf qué símbolos quedan para el enlace.",
    "examples": [
      {
        "id": "asm/modulos/definicion/ver-expansion",
        "title": "Ver el texto expandido antes de ensamblar",
        "instructions": "Ver dónde se sustituye el nombre SALIDA.",
        "code": "bits 64\n%define SALIDA 12\n\nglobal _start\nsection .text\n_start:\n    mov edi, SALIDA\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -E main.asm &&\n  nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El listado contiene mov edi, 12 y el programa termina con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/define-assign",
    "remember": "Usa %assign para cambiar un contador numérico en el preprocesador.",
    "note": "Una expresión para %assign debe resolverse allí a un número. Las direcciones pendientes del enlace se tratan en el ensamblador y el enlazador.",
    "examples": [
      {
        "id": "asm/modulos/define-assign/expandir-definiciones",
        "title": "Actualizar un contador y sustituir un registro",
        "instructions": "Combinar una sustitución de registro y un contador evaluado por NASM.",
        "code": "bits 64\n%define RESULTADO edi\n%assign total 7\n%assign total total + 5\n\nglobal _start\nsection .text\n_start:\n    mov RESULTADO, total\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -E main.asm &&\n  nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "NASM genera mov edi, 12. El programa termina con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/macro",
    "remember": "Una macro que recibe un registro modifica el registro indicado por el llamador.",
    "examples": [
      {
        "id": "asm/modulos/macro/sumar-inmediato",
        "title": "Expandir una macro con dos argumentos",
        "instructions": "Añadir 5 al registro elegido mediante %1 y %2.",
        "code": "bits 64\n%macro sumar 2\n    add %1, %2\n%endmacro\n\nglobal _start\nsection .text\n_start:\n    mov edi, 7\n    sumar edi, 5\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -E main.asm &&\n  nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "NASM expande add edi, 5 en el punto de uso. El estado de salida es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/condicional-repeticion",
    "remember": "Revisa con nasm -E cuántas instrucciones genera una repetición.",
    "examples": [
      {
        "id": "asm/modulos/condicional-repeticion/repetir-tres",
        "title": "Emitir tres sumas al ensamblar",
        "instructions": "Construir tres ADD de 4 cuando MODO vale 1.",
        "code": "bits 64\n%define MODO 1\n\nglobal _start\nsection .text\n_start:\n    xor edi, edi\n%if MODO = 1\n    %rep 3\n        add edi, 4\n    %endrep\n%else\n    mov edi, 1\n%endif\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -E main.asm &&\n  nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El listado contiene tres ADD de 4. El estado es 12. Si MODO vale 0, se ensambla la rama alternativa y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/include",
    "remember": "Conserva la ruta relativa del archivo incluido y declárala como dependencia del objeto.",
    "examples": [
      {
        "id": "asm/modulos/include/usar-constantes",
        "title": "Incluir constantes de otro archivo",
        "instructions": "Resolver constants.inc desde el directorio include/.",
        "code": "bits 64\n%include \"constants.inc\"\n%include \"constants.inc\"\n\nglobal _start\nsection .text\n_start:\n    mov edi, PRIMERO\n    add edi, SEGUNDO\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -I include/ -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "files": [
          {
            "filename": "include/constants.inc",
            "language": "nasm",
            "code": "%ifndef ALLDOC_CONSTANTS_INC\n%define ALLDOC_CONSTANTS_INC\n%define PRIMERO 7\n%define SEGUNDO 5\n%endif"
          }
        ],
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Las dos inclusiones resuelven el mismo archivo. La guarda evalúa una sola vez las definiciones y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/modulos/include/falta-include",
        "title": "Detectar una dependencia ausente",
        "instructions": "Observar un error intencional de NASM antes de generar el objeto.",
        "code": "bits 64\n%include \"ausente.inc\"\n\nglobal _start\nsection .text\n_start:\n    mov edi, 12\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -I include/ -f elf64 main.asm -o main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "error-ensamblado",
        "textOutput": "NASM indica en la línea 2 que no pudo abrir ausente.inc. Para corregirlo, usa un nombre existente y añade su ruta con -I.",
        "resultLabel": "Ver diagnóstico de ensamblado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/etiquetas-macro",
    "remember": "Usa %% para los destinos privados de una macro que se invoca más de una vez.",
    "examples": [
      {
        "id": "asm/modulos/etiquetas-macro/destinos-por-expansion",
        "title": "Expandir tres saltos con destinos propios",
        "instructions": "Sumar solo los términos positivos mediante una macro con salto.",
        "code": "bits 64\n%macro sumar_positivo 1\n    mov esi, %1\n    test esi, esi\n    jle %%fin\n    add edi, esi\n%%fin:\n%endmacro\n\nglobal _start\nsection .text\n_start:\n    xor edi, edi\n    sumar_positivo -2\n    sumar_positivo 7\n    sumar_positivo 5\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -E main.asm &&\n  nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El listado contiene tres etiquetas diferentes para %%fin. Se omite −2, se suman 7 y 5 y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/objetos",
    "remember": "Incluye en el enlace el objeto o archivo que define cada referencia externa.",
    "examples": [
      {
        "id": "asm/modulos/objetos/resolver-simbolo",
        "title": "Enlazar dos módulos y resolver sumar",
        "instructions": "Exportar sumar en lib/math.asm y observar la referencia de main.o.",
        "code": "bits 64\nextern sumar\n\nglobal _start\nsection .text\n_start:\n    mov edi, 7\n    mov esi, 5\n    call sumar\n    mov edi, eax\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  nasm -f elf64 lib/math.asm -o math.o &&\n  nm main.o math.o &&\n  ld -m elf_x86_64 -o main main.o math.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "files": [
          {
            "filename": "lib/math.asm",
            "language": "nasm",
            "code": "bits 64\nglobal sumar:function\nsection .text\nsumar:\n    mov eax, edi\n    add eax, esi\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits"
          }
        ],
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "nm muestra U sumar en main.o y T sumar en math.o. Enlazados, los módulos terminan con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/modulos/objetos/falta-simbolo",
        "title": "Identificar un símbolo sin resolver",
        "instructions": "Omitir deliberadamente el objeto que define sumar.",
        "code": "bits 64\nextern sumar\n\nglobal _start\nsection .text\n_start:\n    mov edi, 7\n    mov esi, 5\n    call sumar\n    mov edi, eax\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "error-enlace",
        "textOutput": "NASM ensambla main.asm. ld identifica una referencia sin definir a sumar. Incluye math.o para resolverla.",
        "resultLabel": "Ver diagnóstico de enlace esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/relocaciones",
    "remember": "Inspecciona las reubicaciones del objeto y el tipo del ELF final. Una dirección absoluta en un inmediato puede impedir el enlace PIE.",
    "note": "La receta usa Linux x64 con syscalls y sin libc. El PIE se enlaza sin intérprete dinámico porque sus referencias se resuelven internamente.",
    "examples": [
      {
        "id": "asm/modulos/relocaciones/enlazar-dos-formatos",
        "title": "Enlazar los mismos objetos con y sin PIE",
        "instructions": "Consultar las relocaciones del objeto y ejecutar un ET_EXEC y un ET_DYN.",
        "code": "bits 64\ndefault rel\nextern sumar\n\nglobal _start\nsection .text\n_start:\n    lea rdx, [rel datos]\n    mov edi, [rdx]\n    mov esi, [rdx + 4]\n    call sumar wrt ..plt\n    mov edi, eax\n    mov eax, 60\n    syscall\n\nsection .rodata\ndatos: dd 7, 5\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  nasm -f elf64 lib/math.asm -o math.o &&\n  readelf -Wr main.o &&\n  ld -m elf_x86_64 -no-pie -o fijo main.o math.o &&\n  ld -m elf_x86_64 -pie --no-dynamic-linker -o pie main.o math.o &&\n  readelf -h fijo pie\n./fijo; printf 'Estado fijo: %s\\n' \"$?\"\n./pie; printf 'Estado PIE: %s\\n' \"$?\"",
        "language": "nasm",
        "files": [
          {
            "filename": "lib/math.asm",
            "language": "nasm",
            "code": "bits 64\nglobal sumar:function\nsection .text\nsumar:\n    mov eax, edi\n    add eax, esi\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits"
          }
        ],
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "readelf distingue EXEC y DYN. Ambos programas terminan con estado 12, sin reubicaciones dinámicas para la llamada ni los datos.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/modulos/bibliotecas",
    "remember": "Coloca el archivo .a después del objeto que necesita sus símbolos.",
    "related": [
      "lenguajes/asm/modulos/include",
      "lenguajes/asm/modulos/objetos",
      "lenguajes/asm/modulos/relocaciones"
    ],
    "examples": [
      {
        "id": "asm/modulos/bibliotecas/compilar-biblioteca",
        "title": "Construir la biblioteca y ejecutar su prueba",
        "instructions": "Ensamblar los dos objetos, archivar math.o y probar el ejecutable completo.",
        "code": "bits 64\n%include \"constants.inc\"\nextern sumar\n\nglobal _start\nsection .text\n_start:\n    mov edi, PRIMERO\n    mov esi, SEGUNDO\n    call sumar\n    mov edi, eax\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "make build && make test\n# Para retirar los objetos y el ejecutable: make clean",
        "language": "nasm",
        "files": [
          {
            "filename": "lib/math.asm",
            "language": "nasm",
            "code": "bits 64\nglobal sumar:function\nsection .text\nsumar:\n    mov eax, edi\n    add eax, esi\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits"
          },
          {
            "filename": "include/constants.inc",
            "language": "nasm",
            "code": "%ifndef ALLDOC_CONSTANTS_INC\n%define ALLDOC_CONSTANTS_INC\n%define PRIMERO 7\n%define SEGUNDO 5\n%endif"
          },
          {
            "filename": "Makefile",
            "language": "makefile",
            "code": "NASM ?= nasm\nLD ?= ld\nAR ?= ar\n\n.PHONY: build test clean\nbuild: modulos\n\nmain.o: main.asm include/constants.inc\n\t$(NASM) -I include/ -f elf64 main.asm -o $@\n\nmath.o: lib/math.asm\n\t$(NASM) -f elf64 lib/math.asm -o $@\n\nlibmath.a: math.o\n\t$(AR) rcs $@ $<\n\nmodulos: main.o libmath.a\n\t$(LD) -m elf_x86_64 -o $@ $^\n\ntest: modulos\n\t@estado=0; ./modulos || estado=$$?; test \"$$estado\" -eq 12\n\nclean:\n\trm -f modulos main.o math.o libmath.a"
          }
        ],
        "archive": "modulos-x64.zip",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GNU Make y ar",
        "resultKind": "estado",
        "textOutput": "El programa modulos termina con estado 12. make test comprueba ese estado y termina con 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
