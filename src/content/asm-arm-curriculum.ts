// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const asmArmCurriculum = [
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
      }
    ]
  }
];
