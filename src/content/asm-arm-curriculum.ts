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
  },
  {
    "key": "bits",
    "label": "Lógica y bits",
    "children": [
      {
        "id": "lenguajes/asm-arm/bits/definicion",
        "label": "Definición",
        "description": "Las operaciones lógicas actúan sobre los bits de una palabra. Las máscaras permiten seleccionar o modificar campos concretos."
      },
      {
        "id": "lenguajes/asm-arm/bits/and",
        "label": "AND",
        "description": "AND conserva los bits que valen uno en ambos operandos. En Cortex-M0, ANDS usa registros bajos y reutiliza el primer origen como destino."
      },
      {
        "id": "lenguajes/asm-arm/bits/orr",
        "label": "ORR",
        "description": "ORR deja en uno los bits activos en cualquiera de los operandos. ORRS es la forma lógica correspondiente de Cortex-M0."
      },
      {
        "id": "lenguajes/asm-arm/bits/eor",
        "label": "EOR",
        "description": "EOR activa los bits que difieren entre los dos operandos. Con una máscara, alterna los bits seleccionados."
      },
      {
        "id": "lenguajes/asm-arm/bits/bic",
        "label": "BIC",
        "description": "BIC equivale a hacer AND con el complemento del segundo operando. Los unos de la máscara indican qué bits borrar."
      },
      {
        "id": "lenguajes/asm-arm/bits/tst",
        "label": "TST",
        "description": "TST actualiza banderas a partir de un AND y descarta el resultado. Z indica que la intersección de bits está vacía."
      },
      {
        "id": "lenguajes/asm-arm/bits/teq",
        "label": "TEQ",
        "description": "TEQ actualiza banderas a partir de un EOR sin guardar el resultado. Z vale uno cuando los dos patrones son iguales."
      },
      {
        "id": "lenguajes/asm-arm/bits/lsl",
        "label": "LSL",
        "description": "LSL desplaza los bits a la izquierda y rellena con ceros. El ancho del destino limita los bits que se conservan."
      },
      {
        "id": "lenguajes/asm-arm/bits/lsr",
        "label": "LSR",
        "description": "LSR desplaza a la derecha e inserta ceros por la izquierda. Es apropiado para extraer campos y para dividir enteros sin signo por potencias de dos."
      },
      {
        "id": "lenguajes/asm-arm/bits/asr",
        "label": "ASR",
        "description": "ASR desplaza a la derecha y replica el bit de signo. En complemento a dos, un resultado negativo conserva su signo."
      },
      {
        "id": "lenguajes/asm-arm/bits/ror-rrx",
        "label": "ROR y RRX",
        "description": "ROR rota los bits de una palabra. RRX desplaza una posición a la derecha e introduce C en el bit 31."
      },
      {
        "id": "lenguajes/asm-arm/bits/mascaras",
        "label": "Máscaras",
        "description": "Una máscara asigna un bit a cada posición que quieres seleccionar. Se combina con AND, ORR, EOR o BIC según el efecto deseado."
      },
      {
        "id": "lenguajes/asm-arm/bits/extension",
        "label": "Extensión SXTB/SXTH y UXTB/UXTH",
        "description": "SXTB y SXTH amplían un dato bajo propagando su signo. UXTB y UXTH lo amplían con ceros."
      },
      {
        "id": "lenguajes/asm-arm/bits/rev",
        "label": "REV y orden de bytes",
        "description": "REV invierte la posición de los cuatro bytes de una palabra en el registro. La dirección de un dato ya almacenado permanece igual."
      }
    ]
  },
  {
    "key": "direccionamiento",
    "label": "Memoria y direccionamiento",
    "children": [
      {
        "id": "lenguajes/asm-arm/direccionamiento/definicion",
        "label": "Definición",
        "description": "Una carga o almacén opera sobre una dirección efectiva. La instrucción selecciona el ancho de la transferencia y las reglas del desplazamiento."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/punteros",
        "label": "Direcciones y punteros",
        "description": "Un puntero contiene la dirección de un dato. Las operaciones sobre el puntero cambian dónde se carga o guarda el dato siguiente."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/alineacion",
        "label": "Alineación",
        "description": "Una palabra alineada empieza en una dirección múltiplo de cuatro. Las restricciones de acceso dependen de la instrucción, la arquitectura y el tipo de memoria."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/ldr",
        "label": "LDR",
        "description": "LDR carga una palabra desde una dirección efectiva en A32. La forma con corchetes lee memoria."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/str",
        "label": "STR",
        "description": "STR guarda una palabra en la dirección indicada. Sobrescribe sus cuatro bytes y conserva el contenido del registro fuente."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/byte",
        "label": "LDRB y STRB",
        "description": "LDRB lee un byte y lo amplía con ceros. STRB escribe los ocho bits bajos de la fuente en una única dirección."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/halfword",
        "label": "LDRH y STRH",
        "description": "LDRH carga 16 bits y amplía con ceros. STRH escribe los 16 bits bajos de la fuente."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/carga-signo",
        "label": "LDRSB y LDRSH",
        "description": "LDRSB y LDRSH amplían con signo desde 8 y 16 bits. El valor conserva el signo en el registro de 32 bits."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/offset",
        "label": "Offset inmediato y por registro",
        "description": "La dirección efectiva puede sumar un inmediato o un registro a la base. El desplazamiento de estas formas se expresa en bytes."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/indexado",
        "label": "Preindexado y postindexado",
        "description": "El preindexado con signo de admiración aplica el desplazamiento para acceder y actualiza la base. El postindexado accede con la base original y después la actualiza."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/escalado",
        "label": "Offset escalado",
        "description": "En A32, algunas transferencias permiten desplazar el registro de offset dentro de la dirección. Un índice de palabras se escala por cuatro."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/direcciones-literales",
        "label": "ADR y LDR =expresión",
        "description": "ADR calcula la dirección de una etiqueta próxima. La pseudoinstrucción LDR con signo igual materializa un valor o dirección. LDR con corchetes lee el contenido de memoria."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/literal-pool",
        "label": "Pools de literales y .ltorg",
        "description": "GNU as puede guardar constantes cerca del código y acceder a ellas con una carga relativa a PC. La directiva .ltorg emite el pool de la sección actual."
      },
      {
        "id": "lenguajes/asm-arm/direccionamiento/ldm-stm",
        "label": "LDM y STM",
        "description": "LDM y STM transfieren varias palabras. En el modo IA, las direcciones avanzan y los registros se transfieren en orden numérico."
      }
    ]
  },
  {
    "key": "datos",
    "label": "Datos y estructuras",
    "children": [
      {
        "id": "lenguajes/asm-arm/datos/definicion",
        "label": "Definición",
        "description": "Las directivas reservan y organizan bytes. Las instrucciones de carga y almacén determinan cómo se accede a ellos durante la ejecución."
      },
      {
        "id": "lenguajes/asm-arm/datos/datos-numericos",
        "label": ".byte, .hword y .word",
        "description": ".byte, .hword y .word emiten valores de 8, 16 y 32 bits. La plataforma fija el orden en que aparecen sus bytes en la memoria."
      },
      {
        "id": "lenguajes/asm-arm/datos/cadenas",
        "label": ".ascii y .asciz",
        "description": ".ascii emite los bytes del texto. .asciz añade un byte cero para las interfaces que detectan el final con un terminador."
      },
      {
        "id": "lenguajes/asm-arm/datos/reserva",
        "label": ".space y .zero",
        "description": ".space reserva una cantidad de bytes y admite un valor de relleno. .zero especifica bytes cero. En .bss, el cargador proporciona el almacenamiento inicializado."
      },
      {
        "id": "lenguajes/asm-arm/datos/alinear-datos",
        "label": ".balign y .p2align",
        "description": ".balign solicita un múltiplo en bytes. .p2align solicita un múltiplo de una potencia de dos. Ambas introducen relleno si hace falta."
      },
      {
        "id": "lenguajes/asm-arm/datos/variables",
        "label": "Variables y constantes en memoria",
        "description": "Una variable escribible puede vivir en .data. Los datos de solo lectura pueden vivir en .rodata y usarse como operandos después de cargarlos."
      },
      {
        "id": "lenguajes/asm-arm/datos/vectores",
        "label": "Vectores",
        "description": "Un vector de palabras usa posiciones contiguas. El índice comienza en cero y se convierte en un desplazamiento multiplicándolo por el ancho del elemento."
      },
      {
        "id": "lenguajes/asm-arm/datos/matrices",
        "label": "Matrices por filas",
        "description": "En row-major, cada fila es contigua. Con N columnas, el elemento de fila i y columna j ocupa el índice lineal i×N+j."
      },
      {
        "id": "lenguajes/asm-arm/datos/estructuras",
        "label": "Registros de datos y padding",
        "description": "Los campos de un registro pueden ocupar anchos distintos. El relleno sitúa cada campo en la alineación que usa el formato."
      },
      {
        "id": "lenguajes/asm-arm/datos/limites",
        "label": "Límites de acceso",
        "description": "El acceso a un vector requiere un índice entre cero y longitud menos uno. La comparación sin signo también rechaza un índice negativo interpretado como palabra."
      }
    ]
  },
  {
    "key": "control-flujo",
    "label": "Control de flujo",
    "children": [
      {
        "id": "lenguajes/asm-arm/control-flujo/definicion",
        "label": "Definición",
        "description": "Los saltos cambian la siguiente instrucción. Las ramas condicionales consultan banderas generadas por una comparación o una operación anterior."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/b-bx",
        "label": "B y BX",
        "description": "B salta a una etiqueta. BX salta a una dirección de registro y usa su bit bajo para seleccionar el estado de instrucción cuando el perfil lo permite."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/eq-ne",
        "label": "Condiciones EQ/NE",
        "description": "EQ se cumple cuando Z vale uno. NE se cumple cuando Z vale cero. Después de CMP, ambas indican igualdad o diferencia de los operandos."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/condiciones-signo",
        "label": "Comparación con signo LT/LE/GT/GE",
        "description": "LT y GE comparan N con V. LE y GT incorporan Z para distinguir los casos que incluyen la igualdad."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/condiciones-sin-signo",
        "label": "Comparación sin signo LO/LS/HI/HS",
        "description": "LO y HS consultan C. LS y HI combinan C y Z para distinguir los casos con igualdad."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/otras-condiciones",
        "label": "MI/PL, VS/VC",
        "description": "MI y PL consultan N. VS y VC consultan V. Informan sobre el signo del resultado truncado y el desbordamiento con signo respectivamente."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/predicacion",
        "label": "Ejecución condicional A32",
        "description": "Muchas instrucciones A32 aceptan un sufijo de condición y actúan solo si las banderas lo permiten. En Cortex-M0 puedes usar ramas condicionales para expresar el mismo control."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/if-else",
        "label": "If y else",
        "description": "Un salto condicional elige uno de los bloques. El bloque que termina antes de la alternativa salta sobre ella."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/while",
        "label": "While",
        "description": "Un while comprueba la condición antes de cada vuelta. Si falla al entrar, el cuerpo se omite."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/do-while",
        "label": "Do-while",
        "description": "Un do-while comprueba la condición después de completar el cuerpo. Por eso el cuerpo se ejecuta al menos una vez."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/for",
        "label": "For",
        "description": "Un for separa inicialización, condición e incremento. Cada vuelta del cuerpo corresponde a un valor del índice."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/recorrido",
        "label": "Suma y mínimo de vector",
        "description": "Un único recorrido puede mantener una suma, un mínimo y un conteo. El vector vacío requiere representar explícitamente que no hay mínimo."
      },
      {
        "id": "lenguajes/asm-arm/control-flujo/busqueda-lineal",
        "label": "Búsqueda lineal",
        "description": "La búsqueda lineal compara elementos en orden hasta encontrar el objetivo o alcanzar la longitud. El punto de partida determina qué coincidencia se devuelve."
      }
    ]
  },
  {
    "key": "subrutinas",
    "label": "Subrutinas",
    "children": [
      {
        "id": "lenguajes/asm-arm/subrutinas/definicion",
        "label": "Definición",
        "description": "Una subrutina reúne un cálculo que puede llamarse desde varios lugares y regresar al llamador."
      },
      {
        "id": "lenguajes/asm-arm/subrutinas/bl-blx",
        "label": "BL y BLX",
        "description": "BL llama y registra el retorno en LR. BLX permite intercambiar de estado con el destino según la forma codificada."
      },
      {
        "id": "lenguajes/asm-arm/subrutinas/retorno",
        "label": "Retorno BX LR",
        "description": "BX LR transfiere el control a la dirección de retorno y selecciona el estado indicado en LR."
      },
      {
        "id": "lenguajes/asm-arm/subrutinas/funcion-hoja",
        "label": "Función hoja",
        "description": "Una función hoja no llama a otras funciones. Puede prescindir de un marco cuando solo usa registros volátiles."
      },
      {
        "id": "lenguajes/asm-arm/subrutinas/llamadas-anidadas",
        "label": "Llamadas anidadas",
        "description": "Cada BL o BLX sustituye LR. Una función que llama a otra necesita conservar su retorno y sus valores vivos."
      },
      {
        "id": "lenguajes/asm-arm/subrutinas/parametros",
        "label": "Parámetros y retorno",
        "description": "El llamador coloca parámetros donde dicta la ABI y recibe el resultado en la ubicación determinada por el tipo de retorno."
      },
      {
        "id": "lenguajes/asm-arm/subrutinas/recursion",
        "label": "Recursión y caso base",
        "description": "Una función recursiva vuelve a llamarse con un problema menor. El caso base determina cuándo se detienen las llamadas."
      }
    ]
  },
  {
    "key": "pila",
    "label": "Pila y marcos",
    "children": [
      {
        "id": "lenguajes/asm-arm/pila/definicion",
        "label": "Definición",
        "description": "La pila guarda datos temporales, direcciones de retorno y registros. SP identifica su posición actual."
      },
      {
        "id": "lenguajes/asm-arm/pila/stack-pointer",
        "label": "SP y pila descendente",
        "description": "AAPCS32 usa una pila descendente llena. Una reserva mueve SP a una dirección menor y SP señala la primera palabra ocupada."
      },
      {
        "id": "lenguajes/asm-arm/pila/push-pop",
        "label": "PUSH y POP",
        "description": "PUSH almacena registros consecutivamente en la pila. POP carga la lista indicada y avanza SP."
      },
      {
        "id": "lenguajes/asm-arm/pila/guardar-lr",
        "label": "Guardar LR",
        "description": "LR contiene el enlace de retorno actual. Una función no hoja puede guardarlo en la pila antes de llamar."
      },
      {
        "id": "lenguajes/asm-arm/pila/marco",
        "label": "Marco de activación",
        "description": "Un marco agrupa los datos de una llamada. Un puntero de marco opcional conserva una base estable para acceder a sus ranuras."
      },
      {
        "id": "lenguajes/asm-arm/pila/locales",
        "label": "Variables locales",
        "description": "Una función puede reservar celdas en la pila para guardar temporales que viven mientras dure la llamada."
      },
      {
        "id": "lenguajes/asm-arm/pila/alineacion-pila",
        "label": "Alineación de pila",
        "description": "En AAPCS32 SP es múltiplo de cuatro en todo momento y múltiplo de ocho en cada interfaz pública."
      },
      {
        "id": "lenguajes/asm-arm/pila/restauracion",
        "label": "Restauración de registros",
        "description": "Una rutina puede usar registros preservados si restituye su valor antes de devolver el control."
      }
    ]
  },
  {
    "key": "aapcs32",
    "label": "ABI de 32 bits e interoperabilidad",
    "children": [
      {
        "id": "lenguajes/asm-arm/aapcs32/definicion",
        "label": "Definición",
        "description": "AAPCS32 describe cómo intercambian argumentos y resultados las funciones AArch32 y qué estado deben conservar."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/argumentos",
        "label": "Registros de argumentos y retorno",
        "description": "El PCS base usa r0–r3 para las primeras palabras de argumentos que quepan allí. Un entero de 32 bits vuelve en r0 y uno de 64 bits usa r0 y r1."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/preservacion",
        "label": "Caller-saved y callee-saved",
        "description": "El llamador protege los valores que aún necesita en r0–r3 o r12. La función conserva r4–r8, r10, r11 y SP. El uso y preservación de r9 dependen de la plataforma."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/argumentos-pila",
        "label": "Argumentos en pila",
        "description": "Los argumentos que van en memoria se colocan en la pila según su clasificación y alineación."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/interfaz-publica",
        "label": "Interfaz pública",
        "description": "Una frontera entre módulos compilados independientemente aplica el PCS, incluida la alineación de SP a 8 bytes."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/desde-c",
        "label": "Funciones desde C",
        "description": "C puede llamar a una función ensamblada si su símbolo y su firma comparten la misma ABI."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/llamar-c",
        "label": "Llamar a C desde ASM",
        "description": "ASM puede llamar por símbolo a una función C con BL, preparando los argumentos, la pila y los registros vivos."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/agregados",
        "label": "Estructuras y retorno de agregados",
        "description": "En el PCS base AAPCS32 un agregado de hasta cuatro bytes puede retornar en r0. Para un agregado mayor el llamador entrega la dirección del resultado en r0 y los argumentos se colocan después."
      },
      {
        "id": "lenguajes/asm-arm/aapcs32/abi-float",
        "label": "ABI soft-float y hard-float",
        "description": "Soft y softfp usan el PCS base. Hard usa el PCS VFP para parámetros y retornos elegibles de funciones no variádicas."
      }
    ]
  },
  {
    "key": "herramientas",
    "label": "Herramientas y depuración",
    "children": [
      {
        "id": "lenguajes/asm-arm/herramientas/definicion",
        "label": "Definición",
        "description": "El ensamblador crea objetos, el enlazador resuelve referencias y genera el ejecutable, y las herramientas de inspección permiten comprobar cada etapa."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/gnu-as",
        "label": "Ensamblar con GNU as",
        "description": "GNU as traduce sintaxis y directivas a un objeto relocatable. Las opciones de CPU y las directivas restringen la codificación."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/enlazado",
        "label": "Enlazar con ld o GCC",
        "description": "El enlazador coloca las secciones y resuelve símbolos. GCC puede invocarlo y seleccionar el arranque y las bibliotecas de la plataforma."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/elf",
        "label": "ELF y secciones",
        "description": "Las secciones de un ELF organizan código, datos, símbolos y registros de depuración. Los segmentos de un ejecutable indican qué carga el sistema."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/reubicaciones",
        "label": "Símbolos y reubicaciones",
        "description": "Una reubicación indica al enlazador qué ubicación debe ajustar cuando conozca la dirección del destino."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/inspeccion",
        "label": "objdump, readelf y nm",
        "description": "objdump desensambla, readelf examina metadatos ELF y nm enumera símbolos con su tipo y ubicación."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/gdb",
        "label": "GDB y breakpoints",
        "description": "Un breakpoint detiene el programa antes de ejecutar una instrucción para que puedas inspeccionar su estado."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/paso-a-paso",
        "label": "Paso, registros y memoria",
        "description": "stepi ejecuta una instrucción máquina y permite comparar los registros y las celdas antes y después del cambio."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/diagnosticos",
        "label": "Diagnósticos de ensamblado y enlace",
        "description": "Un mnemónico inválido falla durante el ensamblado. Una referencia externa puede ensamblar y fallar al enlazar."
      },
      {
        "id": "lenguajes/asm-arm/herramientas/gcc-s",
        "label": "C a ASM con gcc -S",
        "description": "GCC con -S detiene la compilación después de producir ensamblador. El texto depende del target, la optimización y la ABI."
      }
    ]
  },
  {
    "key": "proyectos",
    "label": "Organización de proyectos",
    "children": [
      {
        "id": "lenguajes/asm-arm/proyectos/definicion",
        "label": "Definición",
        "description": "Un proyecto separa fuentes, objetos y ejecutables. La receta fija la arquitectura y el orden de las etapas."
      },
      {
        "id": "lenguajes/asm-arm/proyectos/archivos",
        "label": "Archivos .s y .S",
        "description": "GCC entrega .s al ensamblador y preprocesa .S antes de ensamblarlo. GNU as se ejecuta directamente sin ese paso de C."
      },
      {
        "id": "lenguajes/asm-arm/proyectos/include",
        "label": "Incluir archivos con .include",
        "description": "La directiva .include inserta un archivo durante el ensamblado. GNU as busca en el directorio de trabajo y en las rutas -I."
      },
      {
        "id": "lenguajes/asm-arm/proyectos/macros",
        "label": "Macros de GNU as",
        "description": "Una macro de ensamblador expande una plantilla en cada uso. Sus parámetros se sustituyen durante el ensamblado."
      },
      {
        "id": "lenguajes/asm-arm/proyectos/externos",
        "label": "Símbolos externos",
        "description": "Una referencia externa se resuelve con una definición visible en otro objeto. GNU as trata una referencia sin definición local como externa."
      },
      {
        "id": "lenguajes/asm-arm/proyectos/makefile",
        "label": "Makefile",
        "description": "Make relaciona archivos y dependencias con recetas. Tras cambiar una fuente recompila los productos afectados."
      },
      {
        "id": "lenguajes/asm-arm/proyectos/ordenacion",
        "label": "Ordenación por inserción",
        "description": "La ordenación por inserción conserva un prefijo ordenado y desplaza los elementos mayores para colocar el siguiente."
      },
      {
        "id": "lenguajes/asm-arm/proyectos/proyecto-vector",
        "label": "Biblioteca de estadísticas ASM+C",
        "description": "El proyecto reúne funciones AAPCS32 para sumar, obtener el mínimo y contar positivos o coincidencias. Un main en C comprueba la interfaz y los casos límite."
      }
    ]
  },
  {
    "key": "qtarmsim",
    "label": "QtARMSim",
    "children": [
      {
        "id": "lenguajes/asm-arm/qtarmsim/definicion",
        "label": "Definición",
        "description": "QtARMSim es una aplicación de escritorio para editar, ensamblar e inspeccionar código Thumb en un entorno docente con registros, memoria y firmware propios."
      },
      {
        "id": "lenguajes/asm-arm/qtarmsim/instalacion",
        "label": "Preparación y primer programa",
        "description": "QtARMSim 2.0.4 incluye el backend ARMSim integrado y requiere Python 3.10 o superior para la instalación desde PyPI."
      },
      {
        "id": "lenguajes/asm-arm/qtarmsim/inspeccion",
        "label": "Registros y memoria del simulador",
        "description": "La vista de registros muestra el estado de la CPU y el volcado de memoria muestra los bytes que dejan las instrucciones de carga y almacenamiento."
      },
      {
        "id": "lenguajes/asm-arm/qtarmsim/firmware",
        "label": "Firmware y sus funciones",
        "description": "El firmware de ARMSim contiene rutinas que un programa llama con BL. Sus nombres y parámetros forman parte del entorno del simulador."
      },
      {
        "id": "lenguajes/asm-arm/qtarmsim/lcd-virtual",
        "label": "Consola LCD virtual",
        "description": "El panel LCD Display representa la salida de texto del firmware de ARMSim. printString acepta coordenadas y la dirección de una cadena ASCIIZ."
      },
      {
        "id": "lenguajes/asm-arm/qtarmsim/division-firmware",
        "label": "División asistida por firmware",
        "description": "La rutina sdivide del firmware implementa la división entera con signo mediante software en el perfil Cortex-M0."
      },
      {
        "id": "lenguajes/asm-arm/qtarmsim/compatibilidad",
        "label": "Diferencias con GNU y hardware",
        "description": "Un objeto Thumb puede contener referencias a símbolos que el entorno de destino debe resolver. Las funciones del firmware pertenecen a la instalación que las carga."
      }
    ]
  },
  {
    "key": "linux-arm",
    "label": "Linux ARM EABI",
    "children": [
      {
        "id": "lenguajes/asm-arm/linux-arm/definicion",
        "label": "Definición",
        "description": "Linux ARM EABI define el contrato de entrada al kernel para un proceso de 32 bits. Un ELF ARMv6 se puede arrancar con QEMU user-mode en un anfitrión Linux."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/entrada",
        "label": "_start frente a main",
        "description": "El cargador transfiere el control a la dirección de entrada del ELF. En un programa con libc, el arranque del runtime llama a main y se encarga de terminar el proceso."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/svc",
        "label": "SVC y ABI de syscall",
        "description": "En Linux ARM EABI, SVC #0 invoca la syscall cuyo número va en r7. La ABI usa r0–r6 para los argumentos y r0 para el retorno cuando existe."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/exit",
        "label": "exit",
        "description": "La syscall exit termina el hilo actual. Los programas de una sola hebra como este terminan su proceso al invocarla con el estado en r0."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/write",
        "label": "write",
        "description": "La syscall write recibe descriptor, dirección y longitud de un búfer. Puede devolver menos bytes de los solicitados. Su retorno permite avanzar el cursor del búfer."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/read",
        "label": "read",
        "description": "La syscall read escribe en un búfer hasta el máximo solicitado. Devuelve la cantidad leída, cero al alcanzar EOF, o un error negativo."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/libc",
        "label": "libc y printf",
        "description": "El driver GCC puede enlazar un main en ensamblador con el runtime y la libc. La llamada a printf sigue AAPCS32 y el runtime vacía stdout al salir de main."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/errores",
        "label": "Errores y retorno",
        "description": "Una syscall cruda devuelve un valor negativo de error en r0. Un envoltorio de libc puede convertir ese retorno a −1 y actualizar errno."
      },
      {
        "id": "lenguajes/asm-arm/linux-arm/qemu",
        "label": "QEMU user-mode",
        "description": "qemu-arm ejecuta un proceso ELF de 32 bits y traduce sus syscalls al anfitrión. La opción -cpu arm1176 fija el modelo que usa esta receta."
      }
    ]
  },
  {
    "key": "aarch64",
    "label": "AArch64: registros e instrucciones",
    "children": [
      {
        "id": "lenguajes/asm-arm/aarch64/definicion",
        "label": "Definición",
        "description": "AArch64 es el estado de ejecución de 64 bits de la arquitectura Arm. Su conjunto de instrucciones es A64. ARM64 es un nombre frecuente de la plataforma en sistemas operativos y paquetes."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/registros-a64",
        "label": "Xn, Wn, SP y XZR/WZR",
        "description": "Los registros X0–X30 tienen 64 bits. W0–W30 son sus vistas bajas de 32 bits. Escribir W limpia la mitad alta de X. SP es el puntero de pila. XZR y WZR leen cero y descartan escrituras. La codificación 31 distingue SP de registro cero según la instrucción."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/nzcv-a64",
        "label": "NZCV en A64",
        "description": "N indica el bit de signo del resultado, Z indica cero, C representa acarreo en suma o ausencia de préstamo en resta y V indica desbordamiento con signo. Las instrucciones que actualizan NZCV lo hacen según el ancho W o X de la operación."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/inmediatos-a64",
        "label": "MOVZ, MOVK, MOVN e inmediatos",
        "description": "MOVZ coloca un bloque de 16 bits y pone el resto a cero. MOVK reemplaza un bloque y conserva los otros. MOVN escribe el complemento del bloque desplazado. El alias MOV se ensambla cuando la constante cabe en una codificación apropiada."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/aritmetica-a64",
        "label": "ADD, SUB, ADC y SBC",
        "description": "ADD y SUB suman y restan. ADC suma el bit C. SBC calcula la resta menos (1 − C). ADDS y SUBS actualizan NZCV para poder encadenar operaciones de varias palabras."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/multiplicacion-a64",
        "label": "MUL, MADD y MSUB",
        "description": "MUL conserva la parte baja del producto para el ancho elegido. MADD suma ese producto a un acumulador y MSUB se lo resta. Para obtener la parte alta de una multiplicación de 64 bits existen SMULH y UMULH."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/division-a64",
        "label": "SDIV y UDIV",
        "description": "SDIV interpreta operandos con signo y trunca hacia cero. UDIV interpreta operandos sin signo. A64 devuelve cociente cero cuando el divisor es cero. Para calcular el resto a partir del cociente se puede usar MSUB."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/logica-a64",
        "label": "AND, ORR, EOR y ANDS",
        "description": "AND filtra bits, ORR los activa y EOR los alterna. ANDS también escribe NZCV. TST es el alias de ANDS que descarta el resultado y conserva las banderas."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/desplazamientos-a64",
        "label": "LSL, LSR, ASR y ROR",
        "description": "LSL desplaza hacia la izquierda. LSR desplaza a la derecha e inserta ceros. ASR desplaza a la derecha y replica el bit de signo. ROR gira a la derecha sin perder los bits que salen por el extremo."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/csel",
        "label": "CSEL y sus variantes",
        "description": "CSEL elige uno de dos registros según NZCV. CSINC, CSINV y CSNEG transforman el segundo operando cuando la condición es falsa. La lectura de banderas ocurre después de una instrucción como CMP."
      },
      {
        "id": "lenguajes/asm-arm/aarch64/saltos-a64",
        "label": "B.cond, CBZ/CBNZ y TBZ/TBNZ",
        "description": "B.cond consulta NZCV. CBZ y CBNZ comparan un registro con cero sin actualizar banderas. TBZ y TBNZ examinan el bit que se indica como inmediato, también sin modificar NZCV."
      }
    ]
  },
  {
    "key": "aapcs64",
    "label": "AArch64: memoria y ABI",
    "children": [
      {
        "id": "lenguajes/asm-arm/aapcs64/definicion",
        "label": "Definición",
        "description": "AAPCS64 define cómo se pasan los argumentos, cómo se devuelve un resultado y qué estado conserva cada función. Un ensamblador y un compilador de C pueden intercambiar llamadas si respetan ese contrato."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/cargas-a64",
        "label": "LDR y STR por ancho",
        "description": "LDR y STR transfieren 64 bits con un registro X y 32 bits con un registro W. LDRB/STRB y LDRH/STRH transfieren un byte o dos, respectivamente. El desplazamiento inmediato escalado de una carga depende del ancho."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/extension-a64",
        "label": "LDRSW y extensiones",
        "description": "LDRSW lee 32 bits y extiende su signo a 64 bits. LDR con un destino W pone a cero la mitad alta de su registro X. SXTW y UXTW permiten escoger la extensión de un valor que ya está en un registro."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/adrp",
        "label": "ADR y ADRP",
        "description": "ADR calcula una dirección relativa al PC y alcanza aproximadamente un MiB alrededor de la instrucción. ADRP calcula la base de una página de 4 KiB relativa a la página del PC. ADD con :lo12 incorpora los bits bajos del símbolo que resuelve el enlazador."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/pares",
        "label": "LDP y STP",
        "description": "LDP y STP cargan y almacenan dos registros contiguos en memoria. Dos registros X ocupan 16 bytes. La actualización previa ajusta SP antes del acceso. La actualización posterior lo ajusta después."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/llamadas-a64",
        "label": "BL, BLR y RET",
        "description": "BL llama a una etiqueta y BLR llama a una dirección que se encuentra en un registro. Ambos escriben la dirección de retorno en X30. RET usa X30 por defecto. Una función que realiza otra llamada guarda su propio retorno si lo necesita después."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/argumentos-a64",
        "label": "Argumentos y retorno AAPCS64",
        "description": "AAPCS64 usa X0–X7 para los primeros argumentos enteros de una función simple y X0 para devolver un entero de hasta 64 bits. Un noveno entero de 64 bits va en la pila en este caso. El tamaño y la clase del parámetro afectan el paso de agregados y valores de punto flotante."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/preservacion-a64",
        "label": "Registros preservados",
        "description": "AAPCS64 exige preservar los 64 bits de X19–X29 y el valor de SP. Los registros para argumentos y temporales tienen reglas distintas. X18 está reservado cuando la plataforma lo requiere."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/pila-a64",
        "label": "Pila y alineación de 16 bytes",
        "description": "AAPCS64 exige que SP esté alineado a 16 bytes en una interfaz pública y cuando la memoria se direcciona mediante SP. Se reserva espacio por múltiplos de 16 y se devuelve exactamente el espacio reservado antes de retornar."
      },
      {
        "id": "lenguajes/asm-arm/aapcs64/c-a64",
        "label": "Funciones con C",
        "description": "Un prototipo de C fija el ancho y el tipo de los argumentos de una función en ASM. Con uint64_t se comparan y devuelven los 64 bits. El ensamblador exporta el símbolo que usa el enlazador."
      }
    ]
  },
  {
    "key": "linux-aarch64",
    "label": "Linux AArch64",
    "children": [
      {
        "id": "lenguajes/asm-arm/linux-aarch64/definicion",
        "label": "Definición",
        "description": "Linux AArch64 ejecuta programas ELF de 64 bits. El enlazador fija el punto de entrada _start. En una aplicación con libc, el entorno de arranque llama a main y prepara servicios como la salida formateada."
      },
      {
        "id": "lenguajes/asm-arm/linux-aarch64/elf64",
        "label": "ELF64 y herramientas cruzadas",
        "description": "GNU as convierte el fuente A64 en un objeto ELF64 relocatable. GNU ld enlaza los objetos y fija una dirección de entrada en el ejecutable. Con readelf se puede verificar la clase ELF64 y la máquina AArch64."
      },
      {
        "id": "lenguajes/asm-arm/linux-aarch64/svc-a64",
        "label": "SVC y registros de syscall",
        "description": "Linux AArch64 recibe el número de syscall en X8, los argumentos en X0–X5 y el retorno en X0. SVC #0 entra al kernel. Una llamada directa puede devolver un código de error negativo, mientras que la interfaz de libc se encarga de errno."
      },
      {
        "id": "lenguajes/asm-arm/linux-aarch64/exit-a64",
        "label": "exit en AArch64",
        "description": "En Linux AArch64, la syscall exit tiene número 93 y usa X0 para el estado. La shell observa los ocho bits bajos del estado de un proceso finalizado normalmente. Para comprobar registros de 64 bits hay que comparar el valor dentro del proceso o escribir sus dígitos."
      },
      {
        "id": "lenguajes/asm-arm/linux-aarch64/write-a64",
        "label": "write en AArch64",
        "description": "write, número 64, toma un descriptor en X0, una dirección en X1 y la longitud en bytes en X2. Devuelve la cantidad escrita o un error. La dirección señala memoria a través del puntero y los datos pueden contener bytes cero."
      },
      {
        "id": "lenguajes/asm-arm/linux-aarch64/read-a64",
        "label": "read en AArch64",
        "description": "read, número 63, toma un descriptor, un puntero a memoria escribible y un máximo de bytes. Devuelve en X0 cuántos bytes leyó. El cero indica fin de entrada y un valor negativo indica error."
      },
      {
        "id": "lenguajes/asm-arm/linux-aarch64/qemu-a64",
        "label": "QEMU AArch64",
        "description": "QEMU en modo usuario ejecuta un proceso Linux compilado para AArch64 sobre un host Linux. Traduce las instrucciones del programa y sus interacciones con el sistema. El modelo de CPU elegido afecta las instrucciones disponibles."
      },
      {
        "id": "lenguajes/asm-arm/linux-aarch64/proyecto-a64",
        "label": "Proyecto equivalente ARM32 y ARM64",
        "description": "El proyecto de estadísticas conserva el mismo main.c, tipos y datos que la versión ARM32. En ARM64 cambian los registros del convenio, la alineación de la pila, las instrucciones de comparación y las syscalls de arranque y salida."
      }
    ]
  },
  {
    "key": "bare-metal",
    "label": "Bare metal y Cortex-M3",
    "children": [
      {
        "id": "lenguajes/asm-arm/bare-metal/definicion",
        "label": "Definición",
        "description": "Un programa bare metal se hace cargo del arranque y de la memoria del microcontrolador. El laboratorio usa Cortex-M3, arquitectura ARMv7-M y código Thumb en la máquina Stellaris LM3S6965EVB de QEMU."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/arranque",
        "label": "Arranque sin OS",
        "description": "Al salir de reset, Cortex-M3 lee el MSP inicial y la dirección Thumb del manejador en las dos primeras palabras de la tabla. El manejador copia .data a SRAM, borra .bss y llama a ejercicio."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/linker-script",
        "label": "Linker script y mapa de memoria",
        "description": "El script de enlace asigna direcciones a las secciones del ELF. .data ocupa SRAM durante la ejecución y su contenido inicial vive en flash. .bss reserva SRAM y la inicializa Reset_Handler."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/vectores-excepcion",
        "label": "Tabla de vectores",
        "description": "La primera entrada de la tabla contiene el MSP inicial. Las siguientes contienen direcciones de manejadores. El bit 0 de las direcciones válidas declara Thumb; las entradas reservadas se dejan en cero."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/mmio",
        "label": "MMIO",
        "description": "Los registros de un dispositivo pueden ocupar direcciones del mapa de memoria. LDR y STR acceden al periférico con el ancho y los efectos que especifica su documentación."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/polling",
        "label": "Polling",
        "description": "El sondeo consulta un registro de estado hasta observar un evento o alcanzar un límite. COUNTFLAG de SysTick indica que el contador llegó a cero desde la última lectura de su registro de control."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/thumb-2",
        "label": "Thumb-2 y formas .w",
        "description": "Thumb-2 combina codificaciones de 16 y 32 bits en el mismo estado Thumb. El sufijo .w selecciona una forma de 32 bits cuando está disponible."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/control-thumb2",
        "label": "IT, CBZ y CBNZ",
        "description": "CBZ y CBNZ prueban un registro bajo y saltan hacia delante sin cambiar NZCV. IT permite condicionar una instrucción Thumb con las banderas producidas por una operación anterior."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/movw-movt",
        "label": "MOVW y MOVT",
        "description": "MOVW coloca un inmediato de 16 bits en la mitad baja y limpia la alta. MOVT sustituye la mitad alta y conserva la baja."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/division-thumb2",
        "label": "SDIV y UDIV",
        "description": "SDIV divide enteros con signo y trunca hacia cero. UDIV interpreta los mismos bits como enteros sin signo. Ambas instrucciones están disponibles en Cortex-M3."
      },
      {
        "id": "lenguajes/asm-arm/bare-metal/excepciones",
        "label": "Excepciones ARMv6 y Cortex-M",
        "description": "ARM1176 usa vectores de instrucciones, modos de excepción y SPSR. Cortex-M3 usa una tabla de punteros, guarda un marco en la pila y coloca EXC_RETURN en LR al entrar al manejador."
      }
    ]
  },
  {
    "key": "raspberry-pi",
    "label": "Raspberry Pi BCM2835",
    "children": [
      {
        "id": "lenguajes/asm-arm/raspberry-pi/definicion",
        "label": "Definición",
        "description": "Este laboratorio usa Raspberry Pi Zero v1.3 y arranca código A32 directamente tras el firmware de la placa. El programa configura pila, vectores y periféricos del BCM2835."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/placa",
        "label": "Modelo de placa y direcciones",
        "description": "Raspberry Pi Zero v1.3 usa BCM2835. Las direcciones físicas ARM de GPIO, System Timer y controlador de interrupciones son 0x20200000, 0x20003000 y 0x2000B200."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/imagen",
        "label": "Imagen y carga",
        "description": "El binario plano contiene bytes de carga. El ELF conserva símbolos y direcciones para depurar. El proyecto fija 0x8000 tanto en el enlazador como en config.txt."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/gpio",
        "label": "GPIO y selección de función",
        "description": "Cada GPIO tiene un campo de tres bits en el registro GPFSEL correspondiente. GPIO17 está en GPFSEL1 y su valor 001 selecciona salida."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/led-pulsador",
        "label": "LED y pulsador",
        "description": "GPIO17 en el pin 11 gobierna el LED externo. GPIO27 en el pin 13 lee el pulsador activo en bajo. GPSET0 y GPCLR0 modifican salidas por máscara."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/timer",
        "label": "System Timer",
        "description": "CLO es la mitad baja del contador de microsegundos. El canal C1 compara con CLO. Al coincidir, el System Timer levanta la interrupción del canal."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/irq-fiq",
        "label": "IRQ y FIQ",
        "description": "IRQ y FIQ son rutas distintas de excepción. Las máscaras I y F del CPSR controlan su admisión. El controlador BCM2835 habilita fuentes concretas de IRQ."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/contexto",
        "label": "CPSR/SPSR y contexto",
        "description": "Al entrar en IRQ, ARM1176 guarda CPSR en SPSR_irq y usa los registros bancados SP_irq y LR_irq. El manejador guarda los registros compartidos que modifica."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/vector-retorno",
        "label": "Vector de interrupción y retorno",
        "description": "La entrada IRQ está a 0x18 de la base de vectores. En ARM1176, VBAR selecciona la tabla cuando SCTLR.V está a cero. SUBS PC, LR, #4 recupera CPSR desde SPSR_irq."
      },
      {
        "id": "lenguajes/asm-arm/raspberry-pi/proyecto-led",
        "label": "Proyecto LED temporizado",
        "description": "La imagen configura GPIO17 y GPIO27, programa el canal 1 del System Timer y cambia el LED en el manejador IRQ. Se carga en Raspberry Pi Zero v1.3."
      }
    ]
  },
  {
    "key": "arduino-due",
    "label": "Arduino Due ATSAM3X8E",
    "children": [
      {
        "id": "lenguajes/asm-arm/arduino-due/definicion",
        "label": "Definición",
        "description": "Arduino Due integra ATSAM3X8E con CPU Cortex-M3. Los programas usan Thumb y pueden acceder a los periféricos de la placa mediante MMIO."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/entorno",
        "label": "Cortex-M3 y entorno Arduino",
        "description": "Arduino Due usa 84 MHz en el entorno Arduino. Este proyecto inicializa el cristal de 12 MHz y define sus propios vectores y su propio arranque. Arduino Uno clásico usa ATmega328P y código AVR."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/pio",
        "label": "PIO",
        "description": "Cada puerto PIO controla un grupo de pines. PIOB conduce PB27 para el LED L y PIOC consulta PC23 para el pulsador activo en bajo."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/systick",
        "label": "SysTick",
        "description": "SysTick es un contador descendente de 24 bits del Cortex-M3. El proyecto lo configura desde el reloj principal de 12 MHz y pide una interrupción cada milisegundo."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/nvic",
        "label": "NVIC y prioridades",
        "description": "PIOC usa la IRQ externa 13. El NVIC habilita esa línea y compara prioridades. Las excepciones del sistema tienen sus propios registros de prioridad."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/contexto-m",
        "label": "MSP/PSP, xPSR y EXC_RETURN",
        "description": "Thread puede usar MSP o PSP. Handler usa MSP. Al entrar en una excepción el hardware guarda un marco básico y carga EXC_RETURN en LR."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/handler",
        "label": "Rutina de excepción",
        "description": "El PIOC registra flancos del pulsador en ISR. El manejador reconoce el evento al leer ISR y comprueba la máscara de PC23 antes de iniciar el antirrebote."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/temporizadores",
        "label": "Temporizadores y RTC",
        "description": "El Timer Counter sirve para medir intervalos y capturar o comparar señales. El RTC conserva los campos de hora y calendario con el reloj lento."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/dma",
        "label": "DMA introductorio",
        "description": "El controlador DMAC mueve datos entre direcciones sin una instrucción de la CPU por cada palabra. La CPU define el ancho, el incremento, la cantidad y la señal de finalización."
      },
      {
        "id": "lenguajes/asm-arm/arduino-due/proyecto-due",
        "label": "Proyecto pulsador y LED",
        "description": "En Arduino Due, la IRQ de PC23 inicia el antirrebote. SysTick valida la pulsación y alterna el LED integrado en PB27 mientras el parpadeo está habilitado."
      }
    ]
  },
  {
    "key": "extensiones",
    "label": "Extensiones y rendimiento",
    "children": [
      {
        "id": "lenguajes/asm-arm/extensiones/definicion",
        "label": "Definición",
        "description": "VFP y FP escalar operan con valores de coma flotante. Advanced SIMD (NEON) opera en varios carriles de un vector. Los accesos exclusivos y las barreras controlan aspectos distintos de la concurrencia. La ISA y las extensiones de la CPU determinan qué instrucciones admite cada perfil."
      },
      {
        "id": "lenguajes/asm-arm/extensiones/vfp",
        "label": "VFP y coma flotante",
        "description": "En A32, VFPv2 ofrece operaciones escalares de precisión simple y doble. ARM1176JZF-S incorpora VFPv2. Sus registros S tienen 32 bits y sus registros D, 64 bits. En este perfil, D0–D15 comparten almacenamiento con S0–S31."
      },
      {
        "id": "lenguajes/asm-arm/extensiones/fp-a64",
        "label": "FP escalar A64",
        "description": "En A64, una operación FP escalar puede usar S para 32 bits o D para 64 bits. Son vistas bajas de los registros V de 128 bits. FADD, FSUB, FMUL y FDIV especifican su precisión mediante los operandos."
      },
      {
        "id": "lenguajes/asm-arm/extensiones/neon",
        "label": "Advanced SIMD (NEON)",
        "description": "Advanced SIMD aplica una operación a varios carriles en una instrucción. En A64, V0.4S representa cuatro carriles de 32 bits del registro V0. ADD con esta forma suma enteros por carril con resultado modular. FADD interpreta los carriles como números de coma flotante."
      },
      {
        "id": "lenguajes/asm-arm/extensiones/exclusivos",
        "label": "Cargas y almacenes exclusivos",
        "description": "En A64, LDAXR carga un dato y establece una reserva de acceso exclusivo con semántica acquire. STLXR intenta el almacén con semántica release y escribe 0 si tuvo éxito o 1 si falló. Con una operación de lectura, modificación y escritura, se vuelve a cargar y calcular al reintentar."
      },
      {
        "id": "lenguajes/asm-arm/extensiones/barreras",
        "label": "Barreras DMB, DSB e ISB",
        "description": "DMB ordena accesos a memoria según el dominio y tipo de acceso especificados. DSB exige además que los accesos pertinentes hayan completado antes de continuar. ISB sincroniza la ejecución de instrucciones posteriores con el contexto actualizado de la CPU."
      },
      {
        "id": "lenguajes/asm-arm/extensiones/acceso-eficiente",
        "label": "Alineación y acceso eficiente",
        "description": "Una dirección se alinea a N bytes cuando es múltiplo de N. En A64, LDP carga dos elementos consecutivos. El ancho de los registros seleccionados determina el ancho de cada elemento."
      },
      {
        "id": "lenguajes/asm-arm/extensiones/rendimiento",
        "label": "Medición y límites del simulador",
        "description": "El recuento de instrucciones y el tiempo medido responden a preguntas distintas. El primero describe el recorrido ejecutado. El segundo depende, entre otros factores, de la implementación de la CPU, la memoria, el sistema y las entradas."
      }
    ]
  }
];
