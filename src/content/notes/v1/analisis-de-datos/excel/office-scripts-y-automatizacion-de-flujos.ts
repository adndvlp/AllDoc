// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar el script, que añades esta línea antes de la llave final:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "workbook.getWorksheet(\"Targets\").getRange(\"D1\").setValue(\"revisado\");",
          "language": "typescript",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo ejecutas con Sales delante. ¿Qué cambia? ¿Y qué pasaría si olvidas las comillas de D1?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "código de un script"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " son sus instrucciones, escritas en "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "TypeScript"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ". Es un lenguaje para programar, distinto de VBA. Se lee y se cambia en el Editor de código (Code Editor), un panel a la derecha de la hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una instrucción es una dirección completa. Se lee de izquierda a derecha, y un punto separa cada parte:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "workbook.getWorksheet(\"Informe\").getRange(\"A1\").setValue(\"Ventas\");",
          "language": "typescript",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "descripcion": "Cuatro partes de la instrucción, en orden. workbook es el libro abierto. getWorksheet toma una hoja. getRange toma celdas. setValue escribe un valor.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "qué hace",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "workbook"
                  },
                  {
                    "resaltada": false,
                    "valor": "el libro abierto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "getWorksheet( )"
                  },
                  {
                    "resaltada": false,
                    "valor": "toma una hoja"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "getRange( )"
                  },
                  {
                    "resaltada": false,
                    "valor": "toma celdas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "setValue( )"
                  },
                  {
                    "resaltada": false,
                    "valor": "escribe un valor"
                  }
                ]
              ],
              "nombre": "las partes, en orden"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Es decir: en este libro, en la hoja Informe, en la celda A1, escribe Ventas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para escribirlo bien:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Lo que cada parte necesita va entre paréntesis; si no necesita nada, quedan vacíos. Los textos llevan comillas; los números, no."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cada instrucción termina en punto y coma."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las mayúsculas cuentan. "
                  },
                  {
                    "type": "inlineCode",
                    "value": "getRange"
                  },
                  {
                    "type": "text",
                    "value": " funciona; todo en minúsculas ("
                  },
                  {
                    "type": "inlineCode",
                    "value": "getrange"
                  },
                  {
                    "type": "text",
                    "value": "), no."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Lo que sigue a "
                  },
                  {
                    "type": "inlineCode",
                    "value": "//"
                  },
                  {
                    "type": "text",
                    "value": " es una nota para las personas. Excel se la salta."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "let hoja = …"
                  },
                  {
                    "type": "text",
                    "value": " le pone el nombre hoja a algo, para usarlo en las líneas siguientes. Es la variable que ya conoces de VBA, y aquí el nombre lo eliges tú."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un texto sin comillas se toma como uno de esos nombres. Si el editor no lo conoce, lo subraya en rojo, y no podrás ejecutar el script hasta que lo corrijas."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Todo va dentro de "
          },
          {
            "type": "inlineCode",
            "value": "function main(workbook: ExcelScript.Workbook) { }"
          },
          {
            "type": "text",
            "value": ". Excel busca esa primera línea para saber dónde empezar, y con ella te entrega el libro abierto. Ya viene escrita: no la cambies. Las llaves, "
          },
          {
            "type": "inlineCode",
            "value": "{ }"
          },
          {
            "type": "text",
            "value": ", marcan dónde empiezan y dónde terminan tus instrucciones, como Sub y End Sub."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre ventas-nube y el panel de tus scripts (Automatizar > Ver scripts). Haz clic en Preparar informe. En su menú de los tres puntos puedes hacer antes una copia, por si algo sale mal (Hacer una copia, Make a copy). Después pulsa el botón de editar (Editar, Edit). Se abre el Editor de código:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-codigo",
                "nombre": "Excel · Editor de código",
                "plantilla": "\"titulo\" \"nombre\" \"botones\" \"codigo\" \"pestanas\" \"mensaje\""
              },
              "descripcion": "El Editor de código con el script Preparar informe. Arriba están los botones Ejecutar y Guardar script. El código, resaltado, tiene siete líneas. La segunda, elegida, dice let selectedSheet = workbook.getActiveWorksheet(). Las líneas 3 y 5 son notas en inglés. La 4 escribe Ventas en A1 y la 6 pone la negrita. La última es una llave de cierre.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Pane title",
                  "es": "Título del panel",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Editor de código"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título",
                  "elegido": null,
                  "en": "Script name",
                  "es": "Nombre del script",
                  "id": "nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Preparar informe"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Ejecutar",
                    "Guardar script"
                  ]
                },
                {
                  "activa": null,
                  "area": "codigo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del panel",
                  "elegido": "  let selectedSheet = workbook.getActiveWorksheet();",
                  "en": "Code",
                  "es": "Código",
                  "id": "codigo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "function main(workbook: ExcelScript.Workbook) {",
                    "  let selectedSheet = workbook.getActiveWorksheet();",
                    "  // Set range A1 on selectedSheet",
                    "  selectedSheet.getRange(\"A1\").setValue(\"Ventas\");",
                    "  // Set font bold to true for range A1 on selectedSheet",
                    "  selectedSheet.getRange(\"A1\").getFormat().getFont().setBold(true);",
                    "}"
                  ]
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del código",
                  "elegido": null,
                  "en": "Editor tabs",
                  "es": "Pestañas del editor",
                  "id": "pestanas-del-editor",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del panel",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Léelo. La línea 2 toma la hoja activa, la que tienes delante, y la llama selectedSheet (hoja elegida). Las líneas 3 y 5 son notas que añadió Excel; las tuyas pueden decir otra cosa. La 4 escribe Ventas en A1 de esa hoja. La 6 pone la negrita: toma el formato de A1, de él su tipo de letra, y en la negrita dice true, sí."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la línea 2, borra "
                      },
                      {
                        "type": "inlineCode",
                        "value": "getActiveWorksheet()"
                      },
                      {
                        "type": "text",
                        "value": " y escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "getWorksheet(\"Informe\")"
                      },
                      {
                        "type": "text",
                        "value": ", con el nombre igual que en la pestaña. El punto y coma del final se queda. El código completo es este:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "code": "function main(workbook: ExcelScript.Workbook) {\n  let selectedSheet = workbook.getWorksheet(\"Informe\");\n  // Set range A1 on selectedSheet\n  selectedSheet.getRange(\"A1\").setValue(\"Ventas\");\n  // Set font bold to true for range A1 on selectedSheet\n  selectedSheet.getRange(\"A1\").getFormat().getFont().setBold(true);\n}",
              "language": "typescript",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Guardar script (Save script)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Ahora ponlo a prueba. En Informe, quita la negrita de A1 y borra el texto. Haz clic en la pestaña Sales y, sin salir de ahí, pulsa Ejecutar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 4
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "En Sales no cambió nada: A1 sigue diciendo order_id. Haz clic en la pestaña Informe:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Informe de ventas-nube.xlsx. En A1 dice Ventas, en negrita. Las demás celdas están vacías. A1 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "letra": {
                  "negrita": [
                    "A1"
                  ]
                },
                "lista": null,
                "pestana": "Informe",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "letra": [
                          "negrita"
                        ],
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1",
                        "selected": true,
                        "tabla": null,
                        "value": "Ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "A1",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas-nube.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos",
                    "Automatizar"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ventas"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Informe",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "Informe",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Con una línea distinta, el script dejó de depender de la hoja que estabas mirando."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Escribir siempre en Informe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un club de lectura anota sus préstamos con este script. Contesta en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "function main(workbook: ExcelScript.Workbook) {\n  let lista = workbook.getWorksheet(\"Préstamos\");\n  lista.getRange(\"A1\").setValue(\"Libro\");\n  lista.getRange(\"B1\").setValue(\"Días\");\n  // lista.getRange(\"C1\").setValue(\"Multa\");\n  lista.getRange(\"B2\").setValue(15);\n}",
          "language": "typescript",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué escribe el script en A1, B1, C1 y B2?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Escribe la línea que pone la palabra devuelto en D1 de la misma hoja."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien le cambia el nombre a la pestaña (ahora dice Libros prestados). ¿En qué línea se detiene el script? ¿Cuál hay que corregir?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "codigo-de-un-script",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir mal el nombre de la hoja. En la línea 2 pones "
          },
          {
            "type": "inlineCode",
            "value": "getWorksheet(\"Informes\")"
          },
          {
            "type": "text",
            "value": ", con una s de más. El editor no subraya nada, porque está bien escrito: no sabe qué hojas tiene tu libro. Pulsas Ejecutar, el script se detiene y abajo, en la pestaña Salida (Output), aparece un mensaje como este:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-editor-de-codigo",
            "nombre": "Excel · Editor de código",
            "plantilla": "\"titulo\" \"nombre\" \"botones\" \"codigo\" \"pestanas\" \"mensaje\""
          },
          "descripcion": "El Editor de código. En la segunda línea dice getWorksheet(\"Informes\"), con una s de más. Debajo del código está elegida la pestaña Salida, y el mensaje, resaltado, dice en inglés: Line 4: Cannot read properties of undefined (reading getRange).",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del panel",
              "elegido": null,
              "en": "Pane title",
              "es": "Título del panel",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Editor de código"
            },
            {
              "activa": null,
              "area": "nombre",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título",
              "elegido": null,
              "en": "Script name",
              "es": "Nombre del script",
              "id": "nombre",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Preparar informe"
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre",
              "elegido": null,
              "en": "Buttons",
              "es": "Botones",
              "id": "botones",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Ejecutar",
                "Guardar script"
              ]
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del panel",
              "elegido": null,
              "en": "Code",
              "es": "Código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "function main(workbook: ExcelScript.Workbook) {",
                "  let selectedSheet = workbook.getWorksheet(\"Informes\");",
                "  // Set range A1 on selectedSheet",
                "  selectedSheet.getRange(\"A1\").setValue(\"Ventas\");",
                "  // Set font bold to true for range A1 on selectedSheet",
                "  selectedSheet.getRange(\"A1\").getFormat().getFont().setBold(true);",
                "}"
              ]
            },
            {
              "activa": null,
              "area": "pestanas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del código",
              "elegido": "Salida",
              "en": "Editor tabs",
              "es": "Pestañas del editor",
              "id": "pestanas-del-editor",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Problemas",
                "Salida"
              ]
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del panel",
              "elegido": null,
              "en": "Message",
              "es": "Mensaje",
              "id": "mensaje",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Line 4: Cannot read properties of undefined (reading 'getRange')"
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dice que en la línea 4 no puede usar getRange, porque lo que hay delante está sin definir (undefined). El fallo se nota en la 4, pero empezó en la 2: no hay ninguna hoja que se llame Informes, así que selectedSheet se quedó sin hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando el mensaje señala una línea que está bien, mira en las anteriores de dónde salió lo que usa. Aquí, corrige el nombre en la línea 2 y ejecuta otra vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Le pides a alguien que deje un sobre. Si le dices «en la oficina donde yo esté», el sobre puede acabar en cualquier sitio. Si le das la dirección completa, en orden y sin saltarte nada, siempre llega al mismo cajón."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro pasos unidos por flechas: este edificio, la oficina 12, el cajón A y deja el sobre.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Este edificio"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Este edificio",
                  "hasta": "La oficina 12",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "La oficina 12"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "La oficina 12",
                  "hasta": "El cajón A",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "El cajón A"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "El cajón A",
                  "hasta": "Deja el sobre",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "Deja el sobre"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Este edificio → La oficina 12",
            "La oficina 12 → El cajón A",
            "El cajón A → Deja el sobre"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A leer lo que Excel escribió al grabar un script y a decirle en qué hoja debe trabajar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Preparar informe escribe en la hoja que tengas delante, y ya viste qué pasa cuando no es la correcta. Quieres que escriba siempre en Informe, mires la hoja que mires. Se arregla cambiando una sola línea."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Añade arriba una nota que diga para quién es el script y quién lo hizo. Dentro de un año, eso no se deduce del código."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/dev/scripts/develop/scripting-fundamentals",
    "requiere": [
      "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/definicion",
      "analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro",
      "analisis-de-datos/excel/macros-y-vba/variables"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Aparece la palabra revisado en D1 de Targets, además de lo que ya hacía en Informe. Sales no cambia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin comillas, D1 se toma como un nombre. Ninguna línea con let lo creó, así que el editor lo subraya en rojo y el script no se ejecuta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Libro en A1, Días en B1 y 15 en B2. En C1 no escribe nada: esa línea empieza por "
                  },
                  {
                    "type": "inlineCode",
                    "value": "//"
                  },
                  {
                    "type": "text",
                    "value": " y es una nota."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Es como las otras, con la celda D1 y el texto entre comillas:"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      },
      {
        "datos": {
          "code": "lista.getRange(\"D1\").setValue(\"devuelto\");",
          "language": "typescript",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Se detiene en la 3, la primera que usa lista. Pero hay que corregir la 2: ahí va el nombre nuevo de la pestaña (Libros prestados), entre las comillas de "
                  },
                  {
                    "type": "inlineCode",
                    "value": "getWorksheet( )"
                  },
                  {
                    "type": "text",
                    "value": "."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 3
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "TypeScript",
      "código del script",
      "código de un script",
      "function main(workbook",
      "ExcelScript",
      "getWorksheet",
      "getActiveWorksheet",
      "getRange",
      "setValue"
    ],
    "titulo": "El código de un script"
  },
  "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/definicion": {
    "anticipa": [
      "flujo-de-power-automate"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la biblioteca de la escuela entras en Excel para la web con tu cuenta y abres otro libro, inscripciones.xlsx. Imagina que miras ahí la lista de tus scripts. ¿Está Preparar informe? Y si lo ejecutas, ¿qué cambia?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "script"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una lista de instrucciones para Excel, guardada con un nombre en tu OneDrive. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Office Scripts"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es la parte de Excel que graba, guarda y ejecuta los scripts. Está en la pestaña Automatizar (Automate) de la cinta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se parece a una macro: grabas unos clics y Excel los repite. Se diferencian en esto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Dónde está."
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " La macro va dentro de un libro. El script está en tu OneDrive y sirve en cualquier libro que abras con tu cuenta."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Dónde funciona."
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " La macro necesita Excel instalado en la computadora. El script funciona ahí y también en Excel para la web, siempre con internet."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Cómo empieza."
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " Una macro puede empezar sola, por ejemplo cuando cambias una celda. Un script espera a que lo ejecutes tú o a que lo haga un flujo, sin abrir Excel. Los flujos son la otra mitad del título: los verás en «Power Automate»."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Hasta dónde llega."
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " Una macro puede tocar otros archivos de la computadora. Un script trabaja en un solo libro."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos cuidados:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Lo que hace un script no se deshace con Ctrl+Z. Para volver atrás, restaura una versión anterior con el historial de versiones."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El script que vas a grabar trabaja en la hoja que tengas delante al ejecutarlo."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Office Scripts necesita una cuenta de Microsoft 365, la suscripción de Office, que sea del trabajo o de la escuela. En las cuentas personales todavía está en prueba. Si no te aparece, sigue el grupo con las figuras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre ventas.xlsx y guárdalo con otro nombre en la nube: Archivo > Guardar como (File > Save As). Elige el OneDrive de tu trabajo o tu escuela, escribe el nombre ventas-nube y pulsa Guardar (Save). Usarás ventas-nube en todo este grupo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-guardar-como",
                "nombre": "Excel · Guardar como",
                "plantilla": "\"titulo\" \"carpeta\" \"nueva\" \"nombre\" \"tipo\" \"botones\""
              },
              "descripcion": "El cuadro Guardar como. La carpeta, resaltada, es OneDrive. El nombre de archivo, también resaltado, es ventas-nube y el tipo es Libro de Excel. Abajo están los botones Guardar y Cancelar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Guardar como"
                },
                {
                  "activa": null,
                  "area": "carpeta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Folder",
                  "es": "Carpeta",
                  "id": "carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "OneDrive"
                },
                {
                  "activa": null,
                  "area": "nueva",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la carpeta",
                  "elegido": null,
                  "en": "New folder",
                  "es": "Nueva carpeta",
                  "id": "nueva-carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la parte baja del cuadro",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre de archivo",
                  "id": "nombre-de-archivo",
                  "prefijo": "Nombre de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "ventas-nube"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre de archivo",
                  "elegido": null,
                  "en": "Save as type",
                  "es": "Tipo",
                  "id": "tipo",
                  "prefijo": "Tipo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Libro de Excel"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Guardar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en la pestaña Sales. Con el signo más que está junto a las pestañas, añade una hoja. Haz doble clic en su pestaña, escribe Informe y pulsa Entrar. Después haz clic en C5, para empezar lejos del título."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Automatizar de la cinta, pulsa Crear nuevo script (New Script) y elige A partir de grabación (Create from Recording)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "En la cinta está elegida la pestaña Automatizar. El botón Crear nuevo script tiene su lista abierta: A partir de grabación, que está elegida, y En el Editor de código.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Automatizar",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos",
                    "Automatizar"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Crear nuevo script"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "A partir de grabación",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "A partir de grabación",
                    "En el Editor de código"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A la derecha se abre un panel. Excel ya está anotando. Haz clic en A1, escribe Ventas y pulsa Entrar. Haz clic otra vez en A1 y, en la pestaña Inicio (Home), pulsa el botón de la negrita, que tiene una N (una B en inglés). El panel va anotando lo que cambias. En tu pantalla, las palabras pueden ser otras:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 4
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-grabar-acciones",
                "nombre": "Excel · Grabar acciones",
                "plantilla": "\"titulo\" \"acciones\" \"botones\""
              },
              "descripcion": "El panel Grabar acciones. La lista, resaltada, tiene dos acciones: Escribir en A1 y Negrita en A1. Debajo está el botón Detener.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Pane title",
                  "es": "Título del panel",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Grabar acciones"
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del panel",
                  "elegido": null,
                  "en": "Recorded actions",
                  "es": "Acciones grabadas",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Escribir en A1",
                    "Negrita en A1"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el panel, junto a la lista",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Detener"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Detener (Stop). Excel guarda el script en tu OneDrive y le da un nombre como Script 1. Cámbialo (Cambiar nombre, Rename) por Preparar informe."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Comprueba que el script sabe hacerlo solo. Con A1 seleccionada, pulsa el botón de la negrita para quitarla y borra el texto con la tecla de borrar (Suprimir, Delete). En el panel del script, pulsa Ejecutar (Run)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 5
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-script",
                "nombre": "Excel · Detalles del script",
                "plantilla": "\"titulo\" \"nombre\" \"botones\""
              },
              "descripcion": "El panel Detalles del script. El nombre es Preparar informe. Debajo están los botones Ejecutar y Editar, resaltados.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Pane title",
                  "es": "Título del panel",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Detalles del script"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título",
                  "elegido": null,
                  "en": "Script name",
                  "es": "Nombre del script",
                  "id": "nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Preparar informe"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Ejecutar",
                    "Editar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si cerraste el panel, ábrelo desde la cinta (Automatizar > Ver scripts; en inglés, View Scripts) y haz clic en el nombre del script."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/definicion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Informe del libro ventas-nube.xlsx. En A1 dice Ventas, en negrita. Las demás celdas están vacías. A1 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "letra": {
                  "negrita": [
                    "A1"
                  ]
                },
                "lista": null,
                "pestana": "Informe",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "letra": [
                          "negrita"
                        ],
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1",
                        "selected": true,
                        "tabla": null,
                        "value": "Ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "A1",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas-nube.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos",
                    "Automatizar"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ventas"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Informe",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "Informe",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "A1 vuelve a decir Ventas, en negrita. El libro quedó guardado con ese cambio. El script, en cambio, no está en el libro: si mandas ventas-nube por correo, llega sin él."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Escribir etiqueta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuatro personas quieren dejar de repetir clics. ¿Les conviene una macro o un script? Di por qué."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Iris usa cada día una computadora distinta de la universidad, donde Excel solo se abre en el navegador."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Bruno lleva el inventario de un barco. Tiene Excel instalado y pasa semanas sin internet."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Nora quiere que su libro escriba la fecha cada vez que alguien lo abre, sin pulsar nada."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Omar recibe cada semana un libro nuevo y siempre le da el mismo formato, a veces en casa y a veces en la oficina."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "office-script",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ejecutar un script con otra hoja delante. Tenías abierta Sales, pulsaste Ejecutar y el encabezado order_id desapareció:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "excel",
            "nombre": "Excel",
            "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
          },
          "descripcion": "La hoja Sales de ventas-nube.xlsx. En A1, donde estaba order_id, ahora dice Ventas. Los otros encabezados, order_date y customer_id, y las filas 101 y 102 siguen igual.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Sales",
            "propuesta": null,
            "relleno": null,
            "rows": [
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A1",
                    "selected": true,
                    "tabla": "encabezado",
                    "value": "Ventas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "order_date"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "customer_id"
                  }
                ],
                "fija": false,
                "number": 1
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "101"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "2026-01-05"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "C1"
                  }
                ],
                "fija": false,
                "number": 2
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "102"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "2026-01-10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "C2"
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "A1",
            "tabla": "A1:C3"
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del todo",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "ventas-nube.xlsx - Excel"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Inicio",
                "Insertar",
                "Fórmulas",
                "Datos",
                "Automatizar"
              ]
            },
            {
              "activa": null,
              "area": "nombre",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la barra de fórmulas",
              "elegido": null,
              "en": "Name Box",
              "es": "Cuadro de nombres",
              "id": "cuadro-de-nombres",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "A1"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Ventas"
            },
            {
              "activa": null,
              "area": "cuadricula",
              "boton": null,
              "columna": false,
              "cuadricula": true,
              "diagrama": false,
              "donde": "en el centro",
              "elegido": null,
              "en": "Grid",
              "es": "Cuadrícula",
              "id": "cuadricula",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": "Sales",
              "area": "pestanas",
              "boton": {
                "en": "New Sheet",
                "es": "Nueva hoja",
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula, a la izquierda",
              "elegido": null,
              "en": "Sheet Tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Sales",
                "Informe",
                "SalesCopy",
                "Customers",
                "Products",
                "Targets",
                "Leads",
                "Scratch",
                "Jan",
                "Feb"
              ]
            },
            {
              "activa": null,
              "area": "estado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del todo",
              "elegido": null,
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "barra-de-estado",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Listo"
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsas Ctrl+Z y no vuelve. El script dice «A1», pero no de qué hoja, y Excel no deshace lo que hizo un script."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Aquí basta con escribir order_id otra vez en A1. Cuando no recuerdes qué había, abre el historial de versiones. En la ficha siguiente vas a cambiar el script para que siempre busque la hoja Informe."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si pegas la receta del pan en tu refrigerador, solo sirve en tu cocina. Si la guardas en tu celular, puedes hacer ese pan en cualquier cocina donde entres. La receta no está en la cocina: va contigo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un árbol. Arriba está la receta, en tu celular. De ella salen tres cocinas donde puedes usarla: la de tu casa, la de Leo y la de la escuela.",
          "pasos": [],
          "raices": [
            {
              "hijos": [
                {
                  "hijos": [],
                  "rotulo": "La cocina de tu casa"
                },
                {
                  "hijos": [],
                  "rotulo": "La cocina de Leo"
                },
                {
                  "hijos": [],
                  "rotulo": "La cocina de la escuela"
                }
              ],
              "rotulo": "La receta, en tu celular"
            }
          ],
          "relaciones": [
            "La receta, en tu celular agrupa a La cocina de tu casa",
            "La receta, en tu celular agrupa a La cocina de Leo",
            "La receta, en tu celular agrupa a La cocina de la escuela"
          ],
          "tipo": "arbol"
        },
        "tipo": "diagrama"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si no ves la pestaña Automatizar, busca una flecha al final de la cinta: ahí quedan las pestañas que no caben. Si tampoco está, puede ser por tu cuenta, porque tu Excel instalado es antiguo o porque quien administra las cuentas de tu trabajo la apagó. Los ejercicios de este grupo se hacen en papel, así que puedes seguir sin ella."
          }
        ],
        "tipo": "texto"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A grabar unos clics de manera que Excel los repita también en el navegador."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La macro que grabaste para dar formato al título funciona en tu computadora. En el trabajo te dan otra, sin Excel instalado: ahí lo usas en el navegador. El libro se abre, pero la macro no se puede ejecutar. Necesitas unos pasos que funcionen en el navegador y que no dependan de un solo libro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ponle a cada script un nombre que diga qué hace. «Script 7» no te dirá nada dentro de un mes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/dev/scripts/overview/excel",
    "requiere": [
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion",
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/historial-de-versiones",
      "analisis-de-datos/excel/macros-y-vba/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sí está, porque se guarda en tu OneDrive y entraste con tu cuenta. Si lo ejecutas, escribe Ventas, en negrita, en A1 de la hoja de inscripciones.xlsx que tengas delante. Si A1 decía otra cosa, esa palabra se pierde."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un script. En el navegador, una macro no se puede ejecutar."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una macro. Un script necesita internet."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una macro que empiece al abrir el libro. Un script no se entera de que alguien abrió el libro."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un script. Está en su OneDrive, así que lo tiene en los dos sitios y con cada libro nuevo. Una macro tendría que copiarla en cada libro."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "Office Scripts",
      "script",
      "scripts"
    ],
    "titulo": "Office Scripts y automatización de flujos"
  },
  "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/leer-y-escribir-matrices": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En ese mismo script, ¿qué valor es "
          },
          {
            "type": "inlineCode",
            "value": "datos[4][1]"
          },
          {
            "type": "text",
            "value": "? ¿Y cómo pides el código C3?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "getValues()"
                  },
                  {
                    "type": "text",
                    "value": " lee de una vez todas las celdas de un rango. Lo que entrega es la "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "matriz de un rango"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": ": sus valores, en filas y columnas, fuera de la hoja."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "setValues()"
                  },
                  {
                    "type": "text",
                    "value": " hace lo contrario. Escribe esos valores en otro rango."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El papel de antes es la matriz. En el código se escribe con corchetes, "
          },
          {
            "type": "inlineCode",
            "value": "[ ]"
          },
          {
            "type": "text",
            "value": ". Cada fila lleva los suyos, y otros las encierran a todas. Aquí, C1 y C2 son códigos de clientes, no celdas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "[[\"C1\", \"Ana\"], [\"C2\", \"Luis\"]]",
          "language": "typescript",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para tomar un solo valor se dice su fila y su columna, contando desde 0. Si la matriz se llama datos, "
          },
          {
            "type": "inlineCode",
            "value": "datos[0][1]"
          },
          {
            "type": "text",
            "value": " es Ana: la primera fila y la segunda columna."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La matriz datos. La fila 0 tiene C1 en la columna 0 y Ana en la columna 1. La fila 1 tiene C2 y Luis. Está resaltada Ana, en la fila 0 y la columna 1.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fila",
                  "resaltada": false
                },
                {
                  "nombre": "columna 0",
                  "resaltada": false
                },
                {
                  "nombre": "columna 1",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "C1"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ]
              ],
              "nombre": "la matriz datos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos cuidados:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El rango donde escribes debe tener las mismas filas y las mismas columnas que la matriz."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Solo viajan los valores. De una fórmula llega el resultado, y de una fecha, el número con el que Excel la guarda. Los colores y la negrita se quedan donde estaban."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "En Customers, los códigos y los nombres están en A2:B6: cinco filas y dos columnas. Los quieres en Informe, a partir de A3."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre ventas-nube. En la cinta, pulsa Automatizar > Crear nuevo script y elige En el Editor de código (Create in Code Editor)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "En la cinta está elegida la pestaña Automatizar. El botón Crear nuevo script tiene su lista abierta: A partir de grabación y En el Editor de código, que está elegida.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Automatizar",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos",
                    "Automatizar"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Crear nuevo script"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "En el Editor de código",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "A partir de grabación",
                    "En el Editor de código"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El editor trae un código de muestra. Bórralo entero y escribe este:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "code": "function main(workbook: ExcelScript.Workbook) {\n  let clientes = workbook.getWorksheet(\"Customers\");\n  let informe = workbook.getWorksheet(\"Informe\");\n  let datos = clientes.getRange(\"A2:B6\").getValues();\n  informe.getRange(\"A3:B7\").setValues(datos);\n}",
              "language": "typescript",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Revisa los rangos antes de seguir. De la fila 2 a la 6 hay cinco filas; de la 3 a la 7, también cinco. En los dos casos, las columnas son A y B."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en el nombre del script, arriba del editor, y escribe Copiar clientes. Guárdalo (Guardar script, Save script) y pulsa Ejecutar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 3
            },
            "tipo": "lista"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Las líneas 2 y 3 guardan las dos hojas en las variables clientes e informe. La 4 lee las diez celdas y llama datos a la matriz. La 5 la escribe en Informe."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/leer-y-escribir-matrices/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Haz clic en la pestaña Informe:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Informe de ventas-nube.xlsx. En A1 dice Ventas, en negrita, y la fila 2 está vacía. De la fila 3 a la 7 están los cinco clientes: C1 Ana, C2 Luis, C3 Marta, C4 Leo y C5 Eva. A1 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "letra": {
                  "negrita": [
                    "A1"
                  ]
                },
                "lista": null,
                "pestana": "Informe",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "letra": [
                          "negrita"
                        ],
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1",
                        "selected": true,
                        "tabla": null,
                        "value": "Ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "C2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "C3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "Marta"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "C4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "C5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "A1",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas-nube.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos",
                    "Automatizar"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ventas"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Informe",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "Informe",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La primera fila de la matriz quedó en la fila 3, donde empieza el rango: "
              },
              {
                "type": "inlineCode",
                "value": "datos[0][0]"
              },
              {
                "type": "text",
                "value": ", en A3, y "
              },
              {
                "type": "inlineCode",
                "value": "datos[0][1]"
              },
              {
                "type": "text",
                "value": ", en B3. Customers no cambió. Si corriges un nombre ahí, ejecuta el script otra vez y aparecerá corregido en Informe."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Copiar clientes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Turnos de una cafetería, el rango C4:E5 contiene esto. En E5 hay una fórmula, "
          },
          {
            "type": "inlineCode",
            "value": "=7*2"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El rango C4:E5 de la hoja Turnos. En la fila 4: Lun, Rosa y 9. En la fila 5: Mar, Iván y 14.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "C",
                  "resaltada": false
                },
                {
                  "nombre": "D",
                  "resaltada": false
                },
                {
                  "nombre": "E",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Lun"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Mar"
                  },
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "14"
                  }
                ]
              ],
              "nombre": "Turnos, desde C4"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un script lee ese rango con "
          },
          {
            "type": "inlineCode",
            "value": "getValues()"
          },
          {
            "type": "text",
            "value": " y llama datos a la matriz. Contesta en papel:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Escribe la matriz con sus corchetes."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué valor es "
                  },
                  {
                    "type": "inlineCode",
                    "value": "datos[1][2]"
                  },
                  {
                    "type": "text",
                    "value": "? ¿Y cómo pides Rosa?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿En cuáles de estos rangos se puede escribir esa matriz: A1:C2, A1:B3, G10:I11 o D4:F6?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "matriz-de-un-rango",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la matriz en un rango de otro tamaño. Contaste mal y pusiste A3:B8 en la línea 5. Al ejecutar, Informe se queda como estaba, y en la pestaña Salida aparece esto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-editor-de-codigo",
            "nombre": "Excel · Editor de código",
            "plantilla": "\"titulo\" \"nombre\" \"botones\" \"codigo\" \"pestanas\" \"mensaje\""
          },
          "descripcion": "El Editor de código con el script Copiar clientes. La quinta línea escribe en A3:B8. Debajo está elegida la pestaña Salida, y el mensaje, resaltado, dice en inglés: Line 5: Range setValues: The number of rows or columns in the input array doesn't match the size or dimensions of the range.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del panel",
              "elegido": null,
              "en": "Pane title",
              "es": "Título del panel",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Editor de código"
            },
            {
              "activa": null,
              "area": "nombre",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título",
              "elegido": null,
              "en": "Script name",
              "es": "Nombre del script",
              "id": "nombre",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Copiar clientes"
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre",
              "elegido": null,
              "en": "Buttons",
              "es": "Botones",
              "id": "botones",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Ejecutar",
                "Guardar script"
              ]
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del panel",
              "elegido": null,
              "en": "Code",
              "es": "Código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "function main(workbook: ExcelScript.Workbook) {",
                "  let clientes = workbook.getWorksheet(\"Customers\");",
                "  let informe = workbook.getWorksheet(\"Informe\");",
                "  let datos = clientes.getRange(\"A2:B6\").getValues();",
                "  informe.getRange(\"A3:B8\").setValues(datos);",
                "}"
              ]
            },
            {
              "activa": null,
              "area": "pestanas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del código",
              "elegido": "Salida",
              "en": "Editor tabs",
              "es": "Pestañas del editor",
              "id": "pestanas-del-editor",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Problemas",
                "Salida"
              ]
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del panel",
              "elegido": null,
              "en": "Message",
              "es": "Mensaje",
              "id": "mensaje",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Line 5: Range setValues: The number of rows or columns in the input array doesn't match the size or dimensions of the range."
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dice que las filas o las columnas de la matriz no coinciden con las del rango. De la 3 a la 8 hay seis filas, y la matriz tiene cinco. Excel no recorta ni rellena: no escribe nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Resta la primera fila de la última y suma 1: 8 − 3 + 1 = 6. Aquí el rango correcto termina en la 7."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/leer-y-escribir-matrices",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres pasar la lista de la pizarra a una cartulina que está en otro salón. No vas y vienes por cada palabra. Copias la lista entera en un papel, caminas una vez y la pasas completa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres recuadros unidos por flechas. De la pizarra a un papel con la lista, copias todo. Del papel a la cartulina, pasas todo.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "La pizarra"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "La pizarra",
                  "hasta": "Un papel con la lista",
                  "rotulo": "copias todo"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Un papel con la lista"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Un papel con la lista",
                  "hasta": "La cartulina",
                  "rotulo": "pasas todo"
                }
              ],
              "nodos": [
                {
                  "rotulo": "La cartulina"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "La pizarra → Un papel con la lista: copias todo",
            "Un papel con la lista → La cartulina: pasas todo"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A copiar muchas celdas de una hoja a otra con dos instrucciones, y a pedir una de ellas por su posición."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Informe quieres el código y el nombre de cada cliente. Con lo que sabes, serían diez instrucciones, una por celda, y tendrías que escribir los nombres a mano en el código. Si alguien corrige un nombre en Customers, el script seguiría poniendo el viejo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si la lista crece, los rangos del código no crecen con ella. Revísalos cada vez que añadas filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/dev/scripts/develop/scripting-fundamentals",
    "requiere": [
      "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Eva. La fila 4 es la quinta, porque se cuenta desde 0, y la columna 1 es la de los nombres."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "C3 está en la tercera fila y la primera columna: "
          },
          {
            "type": "inlineCode",
            "value": "datos[2][0]"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "[[\"Lun\", \"Rosa\", 9], [\"Mar\", \"Iván\", 14]]"
                  },
                  {
                    "type": "text",
                    "value": ". En lugar de la fórmula llega su resultado, 14. Los números van sin comillas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Es 14: segunda fila, tercera columna. Rosa es "
                  },
                  {
                    "type": "inlineCode",
                    "value": "datos[0][1]"
                  },
                  {
                    "type": "text",
                    "value": "."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En A1:C2 y en G10:I11, que tienen dos filas y tres columnas. A1:B3 tiene tres filas y dos columnas: también son seis celdas, pero con otra forma. D4:F6 tiene una fila de más."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "getValues",
      "setValues",
      "matriz de un rango"
    ],
    "titulo": "Leer y escribir matrices"
  },
  "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/power-automate": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Diriges un club. Quieres que, cuando alguien llene el formulario de inscripción, sus datos se añadan a una lista y después reciba un correo de bienvenida. ¿Cuál es el desencadenador? ¿Qué acciones hay? ¿Qué tipo de flujo es?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "Power Automate"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un servicio de Microsoft que hace tareas entre programas. Lo usas en el navegador, en make.powerautomate.com, con la misma cuenta que en Excel. Cada tarea que preparas se llama flujo (flow) y tiene dos partes:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "desencadenador"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (trigger): lo que pone en marcha el flujo. Hay uno solo y va primero."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una o más acciones (actions): lo que hace el flujo. Van en orden, y cada una espera a que termine la anterior."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El desencadenador da nombre a los tres tipos de flujo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Instantáneo"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (instant): empieza cuando pulsas un botón."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Automatizado"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (automated): empieza cuando ocurre algo, como la llegada de un correo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Programado"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (scheduled): empieza a una hora fija. Lo verás en la ficha siguiente."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La acción que usa tus scripts se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Ejecutar script"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Run script) y está en el grupo "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Excel Online (Empresa)"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": "; en inglés, Excel Online (Business). El trabajo se hace en las computadoras de Microsoft, así que tu libro puede estar cerrado. Eso sí, debe estar en la nube del trabajo o de la escuela, por ejemplo en tu OneDrive."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre ventas-nube. En la hoja Informe, selecciona A1:B7 y borra el contenido con la tecla de borrar (Suprimir, Delete). Haz clic en A1 y cierra el libro. Así verás que lo que aparezca después lo hizo el flujo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el navegador, entra en make.powerautomate.com. En el menú de la izquierda, pulsa Crear (Create) y elige el flujo instantáneo (Flujo de nube instantáneo, Instant cloud flow)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Nombre de flujo (Flow name) escribe Informe con un botón. Debajo, elige Desencadenar manualmente un flujo (Manually trigger a flow) y pulsa Crear."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#0f5fd7",
                "columnas": "minmax(0, 1fr)",
                "id": "power-automate-crear-flujo",
                "nombre": "Power Automate · Crear un flujo",
                "plantilla": "\"titulo\" \"nombre\" \"desencadenadores\" \"inicio\" \"repetir\" \"dias\" \"botones\""
              },
              "descripcion": "El cuadro Crear un flujo de nube instantáneo. El nombre de flujo es Informe con un botón. Debajo, resaltada, está elegida la opción Desencadenar manualmente un flujo. Abajo están los botones Crear y Cancelar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Crear un flujo de nube instantáneo"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la primera casilla",
                  "elegido": null,
                  "en": "Flow name",
                  "es": "Nombre de flujo",
                  "id": "nombre-de-flujo",
                  "prefijo": "Nombre de flujo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Informe con un botón"
                },
                {
                  "activa": null,
                  "area": "desencadenadores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": "Desencadenar manualmente un flujo",
                  "en": "Choose how to trigger this flow",
                  "es": "Cómo empieza el flujo",
                  "id": "desencadenadores",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Desencadenar manualmente un flujo"
                  ]
                },
                {
                  "activa": null,
                  "area": "inicio",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Starting",
                  "es": "A partir de",
                  "id": "a-partir-de",
                  "prefijo": "A partir de:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "repetir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de A partir de",
                  "elegido": null,
                  "en": "Repeat every",
                  "es": "Repetir cada",
                  "id": "repetir-cada",
                  "prefijo": "Repetir cada:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "dias",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Repetir cada",
                  "elegido": null,
                  "en": "On these days",
                  "es": "En estos días",
                  "id": "en-estos-dias",
                  "prefijo": "En estos días:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Crear",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Se abre una página con un recuadro, el desencadenador. Debajo, pulsa el signo más y Agregar una acción (Add an action). En la casilla de búsqueda escribe Ejecutar script y busca el grupo Excel Online (Empresa). Hay dos acciones parecidas: elige la del nombre corto. La otra es para scripts guardados en la carpeta de un equipo. Si te pide entrar con tu cuenta, hazlo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Llena los cuatro campos como en la figura. En los dos primeros elige las opciones que dicen OneDrive. En Archivo (File), usa el botón de la carpeta para buscar ventas-nube.xlsx."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 4
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#0f5fd7",
                "columnas": "minmax(0, 1fr)",
                "id": "power-automate-ejecutar-script",
                "nombre": "Power Automate · Ejecutar script",
                "plantilla": "\"titulo\" \"ubicacion\" \"biblioteca\" \"archivo\" \"script\""
              },
              "descripcion": "El panel de la acción Ejecutar script. La ubicación es OneDrive para la Empresa y la biblioteca de documentos, OneDrive. El archivo, resaltado, es ventas-nube.xlsx. El script, también resaltado, es Preparar informe.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Action",
                  "es": "Acción",
                  "id": "titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ejecutar script"
                },
                {
                  "activa": null,
                  "area": "ubicacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el primer campo",
                  "elegido": null,
                  "en": "Location",
                  "es": "Ubicación",
                  "id": "ubicacion",
                  "prefijo": "Ubicación:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "OneDrive para la Empresa"
                },
                {
                  "activa": null,
                  "area": "biblioteca",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Ubicación",
                  "elegido": null,
                  "en": "Document Library",
                  "es": "Biblioteca de documentos",
                  "id": "biblioteca",
                  "prefijo": "Biblioteca de documentos:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "OneDrive"
                },
                {
                  "activa": null,
                  "area": "archivo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la biblioteca",
                  "elegido": null,
                  "en": "File",
                  "es": "Archivo",
                  "id": "archivo",
                  "prefijo": "Archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "/ventas-nube.xlsx"
                },
                {
                  "activa": null,
                  "area": "script",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el último campo",
                  "elegido": null,
                  "en": "Script",
                  "es": "Script",
                  "id": "script",
                  "prefijo": "Script:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Preparar informe"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Debajo de esa acción, agrega otra igual, con el mismo archivo y el script Copiar clientes."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Guardar (Save) y luego Probar (Test). Elige la prueba manual (Manualmente, Manually) y sigue los botones hasta que el flujo empiece (Continuar, Ejecutar flujo y Listo; en inglés, Continue, Run flow y Done)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 6
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/power-automate/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "En unos segundos, cada paso queda marcado como correcto:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#0f5fd7",
                "columnas": "minmax(0, 1fr)",
                "id": "power-automate-flujo",
                "nombre": "Power Automate · flujo",
                "plantilla": "\"nombre\" \"botones\" \"desencadenador\" \"acciones\" \"estado\""
              },
              "descripcion": "El flujo Informe con un botón. Arriba, el desencadenador: Desencadenar manualmente un flujo. Debajo, dos acciones: Ejecutar script, con Preparar informe, y Ejecutar script, con Copiar clientes. Los tres tienen una marca de correcto. El aviso, resaltado, dice que el flujo se ejecutó correctamente.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, a la izquierda",
                  "elegido": null,
                  "en": "Flow name",
                  "es": "Nombre de flujo",
                  "id": "nombre-de-flujo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Informe con un botón"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, a la derecha",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Guardar",
                    "Probar"
                  ]
                },
                {
                  "activa": null,
                  "area": "desencadenador",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el primer recuadro",
                  "elegido": null,
                  "en": "Trigger",
                  "es": "Desencadenador",
                  "id": "desencadenador",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "✓ Desencadenar manualmente un flujo"
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del desencadenador, en orden",
                  "elegido": null,
                  "en": "Actions",
                  "es": "Acciones",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "✓ Ejecutar script: Preparar informe",
                    "✓ Ejecutar script: Copiar clientes"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en un aviso, al terminar",
                  "elegido": null,
                  "en": "Run status",
                  "es": "Estado de la prueba",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "El flujo se ejecutó correctamente."
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Abre ventas-nube y ve a Informe:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Informe de ventas-nube.xlsx. En A1 dice Ventas, en negrita. La fila 2 está vacía. De la fila 3 a la 7 están los clientes: C1 Ana, C2 Luis, C3 Marta, C4 Leo y C5 Eva. A1 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "letra": {
                  "negrita": [
                    "A1"
                  ]
                },
                "lista": null,
                "pestana": "Informe",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "letra": [
                          "negrita"
                        ],
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1",
                        "selected": true,
                        "tabla": null,
                        "value": "Ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "C2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "C3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "Marta"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "C4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "C5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "A1",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas-nube.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos",
                    "Automatizar"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ventas"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Informe",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "Informe",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Está todo, y nadie abrió Excel. Para la próxima vez, búscalo en la lista de tus flujos (Mis flujos, My flows) y ejecútalo desde ahí."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ejecutar script de prueba"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una panadería anota los pedidos de cada mañana en la hoja Entrada. Tres scripts preparan otra hoja del mismo libro, Pedidos, que lleva los títulos en la fila 1:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres scripts de la hoja Pedidos. Vaciar hoja borra A2:B100 y D1. Copiar pedidos los trae de Entrada a A2:B100. Contar escribe en D1 cuántos hay.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "script",
                  "resaltada": false
                },
                {
                  "nombre": "qué hace",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Vaciar hoja"
                  },
                  {
                    "resaltada": false,
                    "valor": "borra A2:B100 y D1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Copiar pedidos"
                  },
                  {
                    "resaltada": false,
                    "valor": "los trae a A2:B100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Contar"
                  },
                  {
                    "resaltada": false,
                    "valor": "los cuenta en D1"
                  }
                ]
              ],
              "nombre": "los scripts de la hoja Pedidos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Esta mañana hay tres pedidos en Entrada. Alguien armó un flujo instantáneo con las acciones en este orden: Copiar pedidos, Contar, Vaciar hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué queda en A2:B100 y en D1 de Pedidos cuando el flujo termina?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿En qué orden deben ir? ¿Qué queda entonces en D1?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La panadera quiere que empiece solo en cuanto su ayudante marque como terminada, en la lista de tareas, la de anotar los pedidos. ¿Qué parte del flujo hay que cambiar, y de qué tipo será?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "flujo-de-power-automate",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar en un flujo un script que trabaja en la hoja activa. Ana grabó un script que escribe Ventas en A1 y no le cambió nada. En Excel lo probó con Informe delante, y funcionó. El flujo también termina bien, pero Informe sigue vacía y en Sales pasó esto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "excel",
            "nombre": "Excel",
            "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
          },
          "descripcion": "La hoja Sales de ventas-nube.xlsx. En A1, donde estaba order_id, ahora dice Ventas. Los otros encabezados y las filas 101 y 102 siguen igual.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Sales",
            "propuesta": null,
            "relleno": null,
            "rows": [
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A1",
                    "selected": true,
                    "tabla": "encabezado",
                    "value": "Ventas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "order_date"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "customer_id"
                  }
                ],
                "fija": false,
                "number": 1
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "101"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "2026-01-05"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "C1"
                  }
                ],
                "fija": false,
                "number": 2
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "102"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "2026-01-10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "C2"
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "A1",
            "tabla": "A1:C3"
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del todo",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "ventas-nube.xlsx - Excel"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Inicio",
                "Insertar",
                "Fórmulas",
                "Datos",
                "Automatizar"
              ]
            },
            {
              "activa": null,
              "area": "nombre",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la barra de fórmulas",
              "elegido": null,
              "en": "Name Box",
              "es": "Cuadro de nombres",
              "id": "cuadro-de-nombres",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "A1"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Ventas"
            },
            {
              "activa": null,
              "area": "cuadricula",
              "boton": null,
              "columna": false,
              "cuadricula": true,
              "diagrama": false,
              "donde": "en el centro",
              "elegido": null,
              "en": "Grid",
              "es": "Cuadrícula",
              "id": "cuadricula",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": "Sales",
              "area": "pestanas",
              "boton": {
                "en": "New Sheet",
                "es": "Nueva hoja",
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula, a la izquierda",
              "elegido": null,
              "en": "Sheet Tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Sales",
                "Informe",
                "SalesCopy",
                "Customers",
                "Products",
                "Targets",
                "Leads",
                "Scratch",
                "Jan",
                "Feb"
              ]
            },
            {
              "activa": null,
              "area": "estado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del todo",
              "elegido": null,
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "barra-de-estado",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Listo"
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En Power Automate nadie tiene una hoja delante. Ahí, "
          },
          {
            "type": "inlineCode",
            "value": "getActiveWorksheet()"
          },
          {
            "type": "text",
            "value": " entrega la primera del libro, que es Sales. No sale ningún aviso, porque para el flujo todo fue bien."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de poner un script en un flujo, busca esa parte en su código y cámbiala por "
          },
          {
            "type": "inlineCode",
            "value": "getWorksheet( )"
          },
          {
            "type": "text",
            "value": " con el nombre de la hoja. Por eso Preparar informe no falla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/power-automate",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Algo pone en marcha la alarma de una casa: se abre una ventana. Entonces la alarma hace varias cosas, siempre en el mismo orden: suena la sirena y te llega un mensaje. Nadie tiene que estar ahí."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres recuadros unidos por flechas. Se abre una ventana; entonces suena la sirena; después te llega un mensaje.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Se abre una ventana"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Se abre una ventana",
                  "hasta": "Suena la sirena",
                  "rotulo": "entonces"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Suena la sirena"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Suena la sirena",
                  "hasta": "Te llega un mensaje",
                  "rotulo": "después"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Te llega un mensaje"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Se abre una ventana → Suena la sirena: entonces",
            "Suena la sirena → Te llega un mensaje: después"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para usar scripts en Power Automate hace falta una cuenta del trabajo o de la escuela. Con una personal no podrás usar la acción Ejecutar script."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En diciembre de 2026, Microsoft marca esa acción como en desuso (deprecated) en su documentación, sin decir cuál la reemplaza. Si en tu pantalla tiene otro nombre, busca la palabra script: necesitas la acción que te pida un libro y uno de tus scripts."
          }
        ],
        "tipo": "texto"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A hacer que otro servicio ejecute tus scripts, sin abrir el libro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada vez que alguien te pide el informe, abres ventas-nube, buscas el panel de los scripts, ejecutas Preparar informe y luego Copiar clientes. Quieres pedirlo con un botón, aunque Excel esté cerrado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Que un flujo termine sin errores no prueba que haya hecho lo que querías. La primera vez, abre el libro y míralo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/dev/scripts/tutorials/excel-power-automate-manual",
    "requiere": [
      "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/codigo-de-un-script",
      "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/leer-y-escribir-matrices"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El desencadenador es que alguien llene el formulario. Hay dos acciones, en este orden: añadir los datos a la lista y mandar el correo. Como empieza cuando ocurre algo, y no con un botón ni a una hora, es automatizado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Nada: esas celdas quedan vacías. Los pedidos se copian y se cuentan, pero la última acción borra las dos cosas. Y el flujo termina sin errores."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Vaciar hoja, Copiar pedidos y Contar. En D1 queda 3. Contar va al final, porque necesita los pedidos ya escritos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El desencadenador: en lugar del botón, que esa tarea quede terminada. Las acciones se quedan igual. Será un flujo automatizado."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "Power Automate",
      "desencadenador",
      "desencadenadores",
      "Ejecutar script",
      "Excel Online (Empresa)"
    ],
    "titulo": "Power Automate"
  },
  "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/programar-un-flujo": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otro flujo tiene En estos días: lunes y jueves. A estas horas: 9 y 17. En estos minutos: 30. ¿A qué horas empieza? ¿Cuántas veces por semana?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "flujo programado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (scheduled cloud flow) empieza a una hora, sin botón. Su desencadenador se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Periodicidad"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Recurrence) y tiene estos campos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Intervalo y Frecuencia (Interval, Frequency): cada cuánto se repite. Con 1 y Semana, todas las semanas. Con 2 y Semana, una sí y otra no."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En estos días (On these days): qué días de la semana."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "A estas horas (At these hours): de 0 a 23. Las 17 son las 5 de la tarde."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En estos minutos (At these minutes): de 0 a 59. Se combina con cada hora que hayas puesto."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Zona horaria (Time zone): a qué reloj hace caso."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Hora de inicio (Start time): desde qué día cuenta. Se llena sola al crear el flujo."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "zona horaria"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es el conjunto de lugares que tienen la misma hora. Para compararlas se usa la hora UTC, que es igual para todo el mundo. Ciudad de México está en UTC−6: su reloj va seis horas por detrás."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuando en UTC son las 14:00, en Ciudad de México, UTC−6, son las 8:00. En Bogotá, UTC−5, son las 9:00. En Buenos Aires, UTC−3, son las 11:00.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "ciudad",
                  "resaltada": false
                },
                {
                  "nombre": "zona",
                  "resaltada": false
                },
                {
                  "nombre": "su hora",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ciudad de México"
                  },
                  {
                    "resaltada": false,
                    "valor": "UTC−6"
                  },
                  {
                    "resaltada": false,
                    "valor": "8:00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Bogotá"
                  },
                  {
                    "resaltada": false,
                    "valor": "UTC−5"
                  },
                  {
                    "resaltada": false,
                    "valor": "9:00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Buenos Aires"
                  },
                  {
                    "resaltada": false,
                    "valor": "UTC−3"
                  },
                  {
                    "resaltada": false,
                    "valor": "11:00"
                  }
                ]
              ],
              "nombre": "cuando en UTC son las 14:00"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si no eliges zona horaria, Power Automate usa la hora UTC."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "La tienda está en Ciudad de México y quiere el informe cada lunes a las 8 de la mañana."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En make.powerautomate.com, pulsa Crear y elige el flujo programado (Flujo de nube programado, Scheduled cloud flow)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe el nombre, Informe de los lunes. En A partir de (Starting) va el día desde el que cuenta: en la figura es el domingo 1 de marzo de 2026. Si lo estás haciendo de verdad, deja la fecha de hoy. No cambies la hora que trae al lado: la del informe se pone en el paso 4. En Repetir cada (Repeat every) elige 1 y Semana (Week), y deja marcado solo el lunes. Pulsa Crear."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#0f5fd7",
                "columnas": "minmax(0, 1fr)",
                "id": "power-automate-crear-flujo",
                "nombre": "Power Automate · Crear un flujo",
                "plantilla": "\"titulo\" \"nombre\" \"desencadenadores\" \"inicio\" \"repetir\" \"dias\" \"botones\""
              },
              "descripcion": "El cuadro Crear un flujo de nube programado. El nombre de flujo es Informe de los lunes. A partir de: 1 de marzo de 2026, a las 8:00. Repetir cada: 1 semana, resaltado. En estos días: L, de lunes, resaltado. Abajo están los botones Crear y Cancelar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Crear un flujo de nube programado"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la primera casilla",
                  "elegido": null,
                  "en": "Flow name",
                  "es": "Nombre de flujo",
                  "id": "nombre-de-flujo",
                  "prefijo": "Nombre de flujo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Informe de los lunes"
                },
                {
                  "activa": null,
                  "area": "desencadenadores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Choose how to trigger this flow",
                  "es": "Cómo empieza el flujo",
                  "id": "desencadenadores",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "inicio",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Starting",
                  "es": "A partir de",
                  "id": "a-partir-de",
                  "prefijo": "A partir de:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "1 mar 2026, 8:00"
                },
                {
                  "activa": null,
                  "area": "repetir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de A partir de",
                  "elegido": null,
                  "en": "Repeat every",
                  "es": "Repetir cada",
                  "id": "repetir-cada",
                  "prefijo": "Repetir cada:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "1 Semana"
                },
                {
                  "activa": null,
                  "area": "dias",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Repetir cada",
                  "elegido": null,
                  "en": "On these days",
                  "es": "En estos días",
                  "id": "en-estos-dias",
                  "prefijo": "En estos días:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "L"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Crear",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El flujo se abre con un recuadro, Periodicidad. Haz clic en él. Si no ves todos los campos, pide que muestre el resto (Mostrar todo o Mostrar opciones avanzadas; en inglés, Show all)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Elige la zona horaria de la tienda. En A estas horas elige 8, y en En estos minutos escribe 0. Después mira Hora de inicio: es la fecha del cuadro anterior, escrita con el año delante. Si termina en Z, borra esa letra. Z significa UTC, y con ella Power Automate no hace caso de la zona que elegiste."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 3
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#0f5fd7",
                "columnas": "minmax(0, 1fr)",
                "id": "power-automate-periodicidad",
                "nombre": "Power Automate · Periodicidad",
                "plantilla": "\"titulo\" \"intervalo\" \"frecuencia\" \"zona\" \"inicio\" \"dias\" \"horas\" \"minutos\""
              },
              "descripcion": "El panel del desencadenador Periodicidad. Intervalo: 1. Frecuencia: Semana. Zona horaria, resaltada: UTC-06:00, Guadalajara, Ciudad de México, Monterrey. Hora de inicio, también resaltada: 2026-03-01T08:00:00, sin Z al final. En estos días: lunes. A estas horas, resaltado: 8. En estos minutos: 0.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Trigger",
                  "es": "Desencadenador",
                  "id": "titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Periodicidad"
                },
                {
                  "activa": null,
                  "area": "intervalo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el primer campo",
                  "elegido": null,
                  "en": "Interval",
                  "es": "Intervalo",
                  "id": "intervalo",
                  "prefijo": "Intervalo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "1"
                },
                {
                  "activa": null,
                  "area": "frecuencia",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del intervalo",
                  "elegido": null,
                  "en": "Frequency",
                  "es": "Frecuencia",
                  "id": "frecuencia",
                  "prefijo": "Frecuencia:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Semana"
                },
                {
                  "activa": null,
                  "area": "zona",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la frecuencia",
                  "elegido": null,
                  "en": "Time zone",
                  "es": "Zona horaria",
                  "id": "zona-horaria",
                  "prefijo": "Zona horaria:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "(UTC-06:00) Guadalajara, Ciudad de México, Monterrey"
                },
                {
                  "activa": null,
                  "area": "inicio",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la zona horaria",
                  "elegido": null,
                  "en": "Start time",
                  "es": "Hora de inicio",
                  "id": "hora-de-inicio",
                  "prefijo": "Hora de inicio:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "2026-03-01T08:00:00"
                },
                {
                  "activa": null,
                  "area": "dias",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la hora de inicio",
                  "elegido": null,
                  "en": "On these days",
                  "es": "En estos días",
                  "id": "en-estos-dias",
                  "prefijo": "En estos días:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "lunes"
                },
                {
                  "activa": null,
                  "area": "horas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los días",
                  "elegido": null,
                  "en": "At these hours",
                  "es": "A estas horas",
                  "id": "a-estas-horas",
                  "prefijo": "A estas horas:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "8"
                },
                {
                  "activa": null,
                  "area": "minutos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el último campo",
                  "elegido": null,
                  "en": "At these minutes",
                  "es": "En estos minutos",
                  "id": "en-estos-minutos",
                  "prefijo": "En estos minutos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "0"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Debajo, agrega las mismas dos acciones que en «Power Automate» (Ejecutar script con Preparar informe y, después, con Copiar clientes). Guarda el flujo (Guardar, Save)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 5
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/programar-un-flujo/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Nadie tiene que pulsar nada. El flujo empieza por su cuenta en estas fechas, y sigue igual cada semana:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Las tres primeras veces que empieza el flujo Informe de los lunes, a las 8:00 de la tienda. La primera, el 2 de marzo de 2026; la segunda, el 9 de marzo; la tercera, el 16 de marzo.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "vez",
                      "resaltada": false
                    },
                    {
                      "nombre": "fecha",
                      "resaltada": false
                    },
                    {
                      "nombre": "hora de la tienda",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "2026-03-02"
                      },
                      {
                        "resaltada": false,
                        "valor": "8:00"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "2026-03-09"
                      },
                      {
                        "resaltada": false,
                        "valor": "8:00"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "2026-03-16"
                      },
                      {
                        "resaltada": false,
                        "valor": "8:00"
                      }
                    ]
                  ],
                  "nombre": "Informe de los lunes"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Para ver cómo le fue, haz clic en su nombre en la lista de tus flujos (Mis flujos, My flows). El historial de ejecuciones (Run history) tiene una línea por cada vez, con la hora y si terminó bien."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si solo era una prueba, apágalo ahí mismo (Desactivar, Turn off). Si no, seguirá ejecutándose cada lunes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El informe de los lunes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una escuela de Bogotá quiere que un script prepare la lista de asistencia los martes y los viernes a las 6:30 de la mañana. Quien armó el flujo puso Intervalo: 1. Frecuencia: Semana. En estos días: martes y viernes. A estas horas: 6. En estos minutos: 30. La zona horaria está vacía. Bogotá está en UTC−5."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿A qué hora de Bogotá empieza el flujo tal como está?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien propone poner 11 en lugar de 6. ¿Empezaría a la hora que quiere la escuela? ¿Qué cambiarías tú?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Ya corregido, ¿cuántas veces se ejecuta en cuatro semanas?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El curso siguiente, la lista solo hace falta cada tres semanas, los mismos dos días. ¿Qué campo cambias, y qué escribes?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "flujo-programado",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar vacía la zona horaria. La tienda pidió el informe a las 8, y el historial de ejecuciones dice que empezó a las 2 de la madrugada. A las 7 alguien corrigió el nombre de un cliente, y el informe salió con el equivocado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#0f5fd7",
            "columnas": "minmax(0, 1fr)",
            "id": "power-automate-periodicidad",
            "nombre": "Power Automate · Periodicidad",
            "plantilla": "\"titulo\" \"intervalo\" \"frecuencia\" \"zona\" \"inicio\" \"dias\" \"horas\" \"minutos\""
          },
          "descripcion": "El panel del desencadenador Periodicidad. El campo Zona horaria, resaltado, está vacío. Los demás dicen: Intervalo: 1. Frecuencia: Semana. Hora de inicio: 2026-03-01T08:00:00Z. En estos días: lunes. A estas horas: 8. En estos minutos: 0.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del panel",
              "elegido": null,
              "en": "Trigger",
              "es": "Desencadenador",
              "id": "titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Periodicidad"
            },
            {
              "activa": null,
              "area": "intervalo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el primer campo",
              "elegido": null,
              "en": "Interval",
              "es": "Intervalo",
              "id": "intervalo",
              "prefijo": "Intervalo:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "1"
            },
            {
              "activa": null,
              "area": "frecuencia",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del intervalo",
              "elegido": null,
              "en": "Frequency",
              "es": "Frecuencia",
              "id": "frecuencia",
              "prefijo": "Frecuencia:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Semana"
            },
            {
              "activa": null,
              "area": "zona",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la frecuencia",
              "elegido": null,
              "en": "Time zone",
              "es": "Zona horaria",
              "id": "zona-horaria",
              "prefijo": "Zona horaria:",
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "inicio",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la zona horaria",
              "elegido": null,
              "en": "Start time",
              "es": "Hora de inicio",
              "id": "hora-de-inicio",
              "prefijo": "Hora de inicio:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "2026-03-01T08:00:00Z"
            },
            {
              "activa": null,
              "area": "dias",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la hora de inicio",
              "elegido": null,
              "en": "On these days",
              "es": "En estos días",
              "id": "en-estos-dias",
              "prefijo": "En estos días:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "lunes"
            },
            {
              "activa": null,
              "area": "horas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de los días",
              "elegido": null,
              "en": "At these hours",
              "es": "A estas horas",
              "id": "a-estas-horas",
              "prefijo": "A estas horas:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "8"
            },
            {
              "activa": null,
              "area": "minutos",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el último campo",
              "elegido": null,
              "en": "At these minutes",
              "es": "En estos minutos",
              "id": "en-estos-minutos",
              "prefijo": "En estos minutos:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "0"
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El flujo hizo lo que decía: empezó a las 8 de la hora UTC. En Ciudad de México son seis horas menos: 8 − 6 = 2."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Elige la zona, quita la Z de Hora de inicio y guarda. También podrías poner 14 en lugar de 8, pero quien lea el flujo después creerá que es para las 2 de la tarde. Y si tu ciudad cambia de hora en verano, la cuenta dejará de servir. Con la zona elegida, Power Automate hace ese cambio por ti."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/programar-un-flujo",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El riego automático abre el agua a las 6, haya alguien en casa o no. Solo mira su propio reloj. Si ese reloj tiene la hora de otra ciudad, riega a las 6 de allá."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El riego está puesto a las 6:00. Si su reloj y el tuyo marcan las 6:00, riega a tiempo. Si su reloj marca las 6:00 y el tuyo las 0:00, riega de noche.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "su reloj",
                  "resaltada": false
                },
                {
                  "nombre": "tu reloj",
                  "resaltada": false
                },
                {
                  "nombre": "qué pasa",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "6:00"
                  },
                  {
                    "resaltada": false,
                    "valor": "6:00"
                  },
                  {
                    "resaltada": false,
                    "valor": "riega a tiempo"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "6:00"
                  },
                  {
                    "resaltada": true,
                    "valor": "0:00"
                  },
                  {
                    "resaltada": true,
                    "valor": "riega de noche"
                  }
                ]
              ],
              "nombre": "riego puesto a las 6:00"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A hacer que un flujo empiece solo, el día y a la hora que elijas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El informe tiene que estar listo los lunes a las 8 de la mañana. El botón funciona, pero alguien tiene que acordarse de pulsarlo, y este lunes estás de vacaciones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un flujo programado sigue en marcha aunque ya nadie use el informe. Anota quién lo creó y cuándo hay que apagarlo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/power-automate/run-scheduled-tasks",
    "requiere": [
      "analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/power-automate"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A las 9:30 y a las 17:30, porque los minutos se combinan con cada hora. Son dos veces al día en dos días: cuatro por semana."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "A la 1:30 de la madrugada. Son las 6:30 en UTC, y Bogotá va cinco horas por detrás: 6 − 5 = 1."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sí: 11 − 5 = 6. Pero quien lea el flujo creerá que empieza a las 11:30. Es mejor elegir la zona de Bogotá, comprobar que Hora de inicio no termine en Z y dejar el 6 y el 30."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Ocho: dos por semana durante cuatro semanas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Intervalo: 3. La frecuencia sigue siendo Semana."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "flujo programado",
      "flujos programados",
      "Periodicidad",
      "zona horaria",
      "zonas horarias"
    ],
    "titulo": "Programar un flujo"
  }
};
