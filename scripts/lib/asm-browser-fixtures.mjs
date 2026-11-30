export const program = body => `bits 64
global _start
section .text
_start:
${body}
`;

export const invalid = program('    mov [rax], [rbx]');
export const mov = program('    mov rax, -1\n    mov eax, 42');
export const flags = program('    mov al, 0x7f\n    add al, 1');
export const divide = program('    xor edx, edx\n    mov eax, 1\n    xor ecx, ecx\n    div ecx');
export const unmapped = program('    mov eax, 0x1000\n    jmp rax');
export const busy = program('.again: jmp .again');

export const flood = program(`    mov r8d, 275
    mov edi, 1
    lea rsi, [rel payload]
    mov edx, 256
.write:
    mov eax, 1
    syscall
    dec r8d
    jnz .write
    mov eax, 60
    xor edi, edi
    syscall
payload: times 256 db 'x'`);

export const isolation = program(`    mov eax, 2
    lea rdi, [rel file]
    xor esi, esi
    syscall
    test rax, rax
    jns .failed
    mov eax, 41
    mov edi, 2
    mov esi, 1
    xor edx, edx
    syscall
    test rax, rax
    jns .failed
    xor edi, edi
    jmp .exit
.failed:
    mov edi, 1
.exit:
    mov eax, 60
    syscall
file: db '/etc/hostname', 0`);

export const scratchQuota = program(`    lea rdi, [rel first]
    mov r12d, 5 * 1024 * 1024
    call reserve_file
    cmp rax, 1
    jne .failed
    lea rdi, [rel second]
    mov r12d, 4 * 1024 * 1024
    call reserve_file
    cmp rax, -28
    jne .failed
    xor edi, edi
    jmp .exit
.failed:
    mov edi, 1
.exit:
    mov eax, 60
    syscall
reserve_file:
    mov eax, 2
    mov esi, 577
    mov edx, 384
    syscall
    test rax, rax
    js .done
    mov rdi, rax
    mov eax, 8
    mov esi, r12d
    xor edx, edx
    syscall
    test rax, rax
    js .done
    mov eax, 1
    lea rsi, [rel byte_value]
    mov edx, 1
    syscall
.done:
    ret
first: db '/scratch-a', 0
second: db '/scratch-b', 0
byte_value: db 65`);

// Variante de comprobación local. NASM escribe un ELF de una sola sección cargable
// con -f bin. La matriz en navegador siempre usa objetos ELF64 y GNU ld.
export function directElf(source) {
  const text = source.replace(/^bits 64\s*\n/, '').replace(/^global _start\s*\n/m, '').replace(/^section .+\n/gm, '');
  return `bits 64
org 0x400000
ehdr:
    db 0x7f, 'ELF', 2, 1, 1, 0
    times 8 db 0
    dw 2, 62
    dd 1
    dq _start, phdr - $$, 0
    dd 0
    dw 64, 56, 1, 0, 0, 0
phdr:
    dd 1, 5
    dq 0, $$, $$
    dq file_end - $$, file_end - $$, 4096
${text}
file_end:
`;
}
