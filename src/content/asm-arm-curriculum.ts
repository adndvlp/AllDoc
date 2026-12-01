// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const asmArmCurriculum = [
  {
    "key": "arquitectura",
    "label": "Arquitectura ARM",
    "children": [
      {
        "id": "lenguajes/asm-arm/arquitectura/definicion",
        "label": "Definición",
        "description": "ARM agrupa arquitecturas con distintos juegos de instrucciones. El perfil y la CPU determinan qué código ejecuta un programa."
      },
      {
        "id": "lenguajes/asm-arm/arquitectura/isa",
        "label": "ISA y código máquina",
        "description": "La ISA especifica las codificaciones y efectos de las instrucciones. El ensamblador convierte mnemónicos y operandos en esas codificaciones."
      },
      {
        "id": "lenguajes/asm-arm/arquitectura/cpu",
        "label": "CPU y ciclo de instrucción",
        "description": "La CPU lee e interpreta instrucciones y actualiza el estado arquitectónico. Este modelo permite razonar sobre el programa aunque el procesador solape su trabajo."
      },
      {
        "id": "lenguajes/asm-arm/arquitectura/load-store",
        "label": "RISC y load/store",
        "description": "Las operaciones aritméticas ordinarias usan registros e inmediatos. Las cargas y almacenes trasladan datos entre memoria y registros."
      },
      {
        "id": "lenguajes/asm-arm/arquitectura/conjuntos-instrucciones",
        "label": "A32, T32 y A64",
        "description": "A32 y T32 son juegos de instrucciones de AArch32. A64 pertenece a AArch64. El perfil determina cuáles están disponibles."
      },
      {
        "id": "lenguajes/asm-arm/arquitectura/perfiles",
        "label": "Perfiles y versiones",
        "description": "ARM1176JZF-S implementa ARMv6 con las extensiones de ese modelo. Cortex-M0 implementa ARMv6-M con un repertorio Thumb."
      },
      {
        "id": "lenguajes/asm-arm/arquitectura/memoria-buses",
        "label": "Memoria y buses",
        "description": "La memoria direccionable por bytes asigna una dirección a cada byte. El ancho de una carga y el ancho del bus describen propiedades distintas."
      },
      {
        "id": "lenguajes/asm-arm/arquitectura/isa-abi-entorno",
        "label": "ISA, ABI y entorno",
        "description": "La ISA describe las instrucciones. Una ABI describe contratos entre componentes y el entorno determina los servicios disponibles."
      }
    ]
  },
  {
    "key": "representacion",
    "label": "Representación de datos",
    "children": [
      {
        "id": "lenguajes/asm-arm/representacion/definicion",
        "label": "Definición",
        "description": "Un patrón de bits admite distintas interpretaciones. El ancho y la operación determinan cómo leerlo."
      },
      {
        "id": "lenguajes/asm-arm/representacion/bases",
        "label": "Binario y hexadecimal",
        "description": "Un dígito hexadecimal representa cuatro bits. Para convertir desde binario, agrupa desde el bit de menor peso."
      },
      {
        "id": "lenguajes/asm-arm/representacion/tamanos",
        "label": "Byte, halfword, word y doubleword",
        "description": "Byte, halfword, word y doubleword indican tamaños de 8, 16, 32 y 64 bits en Arm."
      },
      {
        "id": "lenguajes/asm-arm/representacion/sin-signo",
        "label": "Enteros sin signo",
        "description": "Un entero sin signo de n bits representa de 0 a 2ⁿ−1. Cada bit aporta una potencia de dos."
      },
      {
        "id": "lenguajes/asm-arm/representacion/complemento-a-dos",
        "label": "Complemento a dos",
        "description": "En complemento a dos, el bit superior aporta −2ⁿ⁻¹. Negar equivale a invertir los bits y sumar uno dentro del mismo ancho."
      },
      {
        "id": "lenguajes/asm-arm/representacion/carry-overflow",
        "label": "Carry y overflow",
        "description": "C indica acarreo sin signo en suma. V indica desbordamiento con signo. Pueden diferir para la misma operación."
      },
      {
        "id": "lenguajes/asm-arm/representacion/endianness",
        "label": "Little-endian",
        "description": "En little-endian, el byte menos significativo de un dato multibyte va en la dirección más baja."
      },
      {
        "id": "lenguajes/asm-arm/representacion/ascii",
        "label": "ASCII y cadenas de bytes",
        "description": "ASCII asigna un número a cada carácter básico. GNU as emite el texto con `.ascii` y añade un cero final con `.asciz`."
      }
    ]
  },
  {
    "key": "sintaxis",
    "label": "Sintaxis y estructura",
    "children": [
      {
        "id": "lenguajes/asm-arm/sintaxis/definicion",
        "label": "Definición",
        "description": "El archivo mezcla instrucciones para la CPU y directivas que procesan el ensamblador y el enlazador."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/operandos",
        "label": "Mnemónicos, operandos y comentarios",
        "description": "El mnemónico indica la operación. Los operandos proporcionan registros, constantes o direcciones según la forma."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/etiquetas",
        "label": "Etiquetas y símbolos",
        "description": "Una etiqueta nombra una posición del programa. El ensamblador o enlazador resuelve su dirección según la referencia."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/inmediatos",
        "label": "Inmediatos",
        "description": "Un inmediato se representa en la propia instrucción. El rango depende de la operación y la forma elegida."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/arquitectura-directivas",
        "label": "`.syntax unified`, `.arch` y `.cpu`",
        "description": "`.syntax unified` selecciona UAL. `.arch` y `.cpu` especifican la arquitectura o CPU que el ensamblador debe tomar como objetivo."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/estado-directivas",
        "label": "`.arm`, `.thumb`, `.thumb_func`",
        "description": "`.arm` y `.thumb` seleccionan el estado de codificación. `.thumb_func` marca el siguiente símbolo de entrada como función Thumb."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/secciones",
        "label": "`.text`, `.data`, `.bss`, `.rodata`",
        "description": "ELF separa código, datos inicializados, datos de solo lectura y almacenamiento que el cargador inicializa a cero."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/simbolos",
        "label": "`.global`, `.type`, `.size`",
        "description": "`.global` exporta un símbolo. `.type` y `.size` indican su clase y tamaño en la tabla ELF."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/constantes",
        "label": "`.equ` y `.set`",
        "description": "GNU as permite asignar expresiones a símbolos con `.equ` y `.set`. Estas expresiones se resuelven al ensamblar."
      },
      {
        "id": "lenguajes/asm-arm/sintaxis/primer-programa",
        "label": "Primer programa",
        "description": "El ensamblador crea un objeto y el enlazador prepara un ELF ejecutable. Linux ARM EABI puede iniciarlo en `_start` sin una biblioteca C."
      }
    ]
  },
  {
    "key": "registros",
    "label": "Registros y estado",
    "children": [
      {
        "id": "lenguajes/asm-arm/registros/definicion",
        "label": "Definición",
        "description": "Los registros generales de AArch32 tienen 32 bits. Algunos registros se usan para datos y otros tienen funciones especiales."
      },
      {
        "id": "lenguajes/asm-arm/registros/registros-generales",
        "label": "R0–R12",
        "description": "Las formas ordinarias A32 suelen admitir `r0` a `r12`. Algunas formas Thumb de Cortex-M0 solo admiten registros bajos."
      },
      {
        "id": "lenguajes/asm-arm/registros/sp-lr-pc",
        "label": "SP, LR y PC",
        "description": "En AArch32, `r13` es SP, `r14` es LR y `r15` es PC. SP apunta a la pila, BL escribe LR y PC interviene en el flujo."
      },
      {
        "id": "lenguajes/asm-arm/registros/estado",
        "label": "CPSR y APSR",
        "description": "CPSR contiene indicadores y estado de control en A32 clásico. APSR expone indicadores de aplicación en Cortex-M."
      },
      {
        "id": "lenguajes/asm-arm/registros/nzcv",
        "label": "N, Z, C y V",
        "description": "N identifica el signo del resultado truncado, Z identifica cero, C registra acarreo o ausencia de préstamo y V indica desbordamiento con signo."
      },
      {
        "id": "lenguajes/asm-arm/registros/sufijo-s",
        "label": "Sufijo S",
        "description": "En A32, el sufijo S selecciona formas que actualizan banderas. Qué banderas cambian depende de la operación."
      },
      {
        "id": "lenguajes/asm-arm/registros/mov",
        "label": "MOV y MOVS",
        "description": "MOV copia un operando a un registro. MOVS actualiza indicadores a partir del valor copiado."
      },
      {
        "id": "lenguajes/asm-arm/registros/mvn",
        "label": "MVN y MVNS",
        "description": "MVN escribe el complemento bit a bit. MVNS actualiza N y Z a partir del patrón escrito."
      },
      {
        "id": "lenguajes/asm-arm/registros/nop",
        "label": "NOP",
        "description": "NOP avanza el flujo sin cambiar los registros generales ni las banderas. Su coste temporal depende de la implementación."
      }
    ]
  },
  {
    "key": "aritmetica",
    "label": "Aritmética entera",
    "children": [
      {
        "id": "lenguajes/asm-arm/aritmetica/definicion",
        "label": "Definición",
        "description": "La aritmética entera de ARM opera sobre registros. En A32, al escribir un resultado de 32 bits se conservan sus 32 bits bajos."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/add",
        "label": "ADD y ADDS",
        "description": "`ADD` suma dos operandos y escribe el resultado en un registro. En A32, `ADD` conserva las banderas y `ADDS` actualiza `N`, `Z`, `C` y `V`."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/adc",
        "label": "ADC y ADCS",
        "description": "ADC suma los operandos y C. ADCS también actualiza NZCV."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/sub",
        "label": "SUB y SUBS",
        "description": "SUB resta el segundo operando al primero. SUBS escribe el resultado y actualiza NZCV."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/sbc",
        "label": "SBC y SBCS",
        "description": "SBC resta el segundo operando y el préstamo de entrada, representado como 1−C. SBCS también actualiza NZCV."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/rsb",
        "label": "RSB y negación",
        "description": "RSB invierte el orden de los operandos de la resta. Restar un valor a cero permite negarlo."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/cmp",
        "label": "CMP",
        "description": "CMP calcula las banderas de una resta y descarta el resultado. Las condiciones con signo y sin signo consultan distintas banderas."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/cmn",
        "label": "CMN",
        "description": "CMN calcula banderas de suma sin escribir el resultado. Es útil para comprobar si la suma modular es cero."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/mul",
        "label": "MUL y MULS",
        "description": "MUL conserva los 32 bits bajos del producto. MULS actualiza N y Z. En Cortex-M0, MULS conserva C y V."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/mla-mls",
        "label": "MLA y MLS según ISA",
        "description": "MLA suma un producto a un acumulador. MLS resta un producto del acumulador en los perfiles que la ofrecen."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/multiplicacion-larga",
        "label": "UMULL y SMULL",
        "description": "UMULL interpreta las fuentes sin signo. SMULL las interpreta con signo. Ambas conservan los 64 bits del producto en dos registros."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/division",
        "label": "División entera",
        "description": "ARM1176 y Cortex-M0 carecen de división entera por hardware. Una rutina de software necesita un contrato para el cociente, el resto y los errores."
      },
      {
        "id": "lenguajes/asm-arm/aritmetica/multiprecision",
        "label": "Aritmética de varias palabras",
        "description": "Una suma de 64 bits en A32 puede repartirse en una palabra baja y una alta. La segunda suma consume el acarreo de la primera."
      }
    ]
  }
];
