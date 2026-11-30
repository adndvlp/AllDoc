// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/transferencia/definicion",
    "remember": "`[dato]` designa el contenido de memoria en la dirección de `dato`. La etiqueta identifica la dirección.",
    "examples": [
      {
        "id": "asm/transferencia/definicion/leer-memoria",
        "title": "Leer un valor de memoria",
        "instructions": "Leer los cuatro bytes de `dato` en `EDI` y usar el valor como estado de salida.",
        "code": "bits 64\ndefault rel\nglobal _start\n\nsection .rodata\ndato: dd 7\n\nsection .text\n_start:\n    mov edi, [dato]\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado de salida: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 7. El propio programa no escribe en stdout.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/mov",
    "remember": "En x86-64, escribir en `EAX` pone a cero los 32 bits altos de `RAX`.",
    "note": "El `MOV` general admite un registro o memoria como destino y un registro, memoria o un inmediato como fuente, según la forma. Una copia entre dos ubicaciones de memoria requiere un registro intermedio. Especifica el tamaño con `byte`, `word`, `dword` o `qword` si no se deduce del otro operando.",
    "examples": [
      {
        "id": "asm/transferencia/mov/escritura-eax-64",
        "title": "Escritura de EAX en modo de 64 bits",
        "instructions": "Observar qué ocurre con la parte alta de `RAX` al escribir `EAX`.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov rax, -1\n    mov eax, 42\n    mov rdi, rax\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado de salida: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 42. Para observar `RAX = 0x000000000000002a` antes de que cambie, abre `gdb ./main` y usa `break _start`, `run`, dos veces `si` y `p/x $rax`.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
