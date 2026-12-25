// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué línea cambiarías para que la macro le diera formato a B1 en lugar de A1? ¿Qué pasaría si pusieras un apóstrofo delante de "
          },
          {
            "type": "inlineCode",
            "value": "Selection.Font.Bold = True"
          },
          {
            "type": "text",
            "value": "?"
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
                "value": "VBA"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Visual Basic for Applications, Visual Basic para Aplicaciones) es el lenguaje en que Excel escribe los pasos de una macro. Lo escrito en ese lenguaje es el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "código de la macro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", y se lee y se cambia en una ventana aparte: el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Editor de Visual Basic"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Visual Basic Editor)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El código se lee así:"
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
                    "value": "De arriba abajo, una instrucción en cada línea."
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
                    "value": "Empieza en la línea con la palabra Sub y el nombre de la macro, seguido de dos paréntesis que por ahora van vacíos. Termina en la línea End Sub."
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
                    "value": "Una línea que empieza con un apóstrofo, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "'"
                  },
                  {
                    "type": "text",
                    "value": ", es una nota para las personas. Excel se la salta."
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
                    "value": "Range"
                  },
                  {
                    "type": "text",
                    "value": " (rango) nombra una celda o un grupo de celdas. Su dirección va entre paréntesis y comillas."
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
                    "value": "El punto une una cosa con algo suyo, y se puede leer de derecha a izquierda diciendo «de»."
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
                    "value": "En estas líneas, el signo igual da un valor: lo de la izquierda pasa a ser lo que dice a la derecha. True es sí y False es no."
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
        "datos": {
          "descripcion": "Siete trozos de código y su significado. Range(\"A1\") es la celda A1. .Select es seleccionar. Selection es lo que está seleccionado. .Font es su tipo de letra. .Bold = True significa negrita, sí. .Italic = True, cursiva, sí. .Italic = False, cursiva, no.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "significa",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Range(\"A1\")"
                  },
                  {
                    "resaltada": false,
                    "valor": "la celda A1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Select"
                  },
                  {
                    "resaltada": false,
                    "valor": "seleccionar"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Selection"
                  },
                  {
                    "resaltada": false,
                    "valor": "lo seleccionado"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Font"
                  },
                  {
                    "resaltada": false,
                    "valor": "su tipo de letra"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Bold = True"
                  },
                  {
                    "resaltada": false,
                    "valor": "negrita: sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Italic = True"
                  },
                  {
                    "resaltada": false,
                    "valor": "cursiva: sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Italic = False"
                  },
                  {
                    "resaltada": false,
                    "valor": "cursiva: no"
                  }
                ]
              ],
              "nombre": "de VBA al español"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Así, "
          },
          {
            "type": "inlineCode",
            "value": "Selection.Font.Bold = True"
          },
          {
            "type": "text",
            "value": " se lee: la negrita del tipo de letra de lo seleccionado, sí."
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
                        "value": "En ventas-macros, abre el cuadro de las macros (Vista > Macros > Ver macros). Elige FormatearTitulo y pulsa Modificar (Edit)."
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
                "id": "excel-macro",
                "nombre": "Excel · Macro",
                "plantilla": "\"titulo\" \"nombre\" \"lista\" \"botones\" \"macros\""
              },
              "descripcion": "El cuadro Macro. En la lista está elegida FormatearTitulo. A su lado están los botones Ejecutar, Paso a paso, Modificar, Crear, Eliminar y Opciones.",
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
                  "valor": "Macro"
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
                  "en": "Macro name",
                  "es": "Nombre de la macro",
                  "id": "nombre",
                  "prefijo": "Nombre de la macro:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "FormatearTitulo"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": "FormatearTitulo",
                  "en": "Macro list",
                  "es": "Lista de macros",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "FormatearTitulo"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro",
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
                    "Paso a paso",
                    "Modificar",
                    "Crear",
                    "Eliminar",
                    "Opciones..."
                  ]
                },
                {
                  "activa": null,
                  "area": "macros",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la lista",
                  "elegido": null,
                  "en": "Macros in",
                  "es": "Macros en",
                  "id": "macros-en",
                  "prefijo": "Macros en:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Todos los libros abiertos"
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
                        "value": "Se abre el Editor de Visual Basic. El teclado también lo abre (Alt+F11; en Mac, Opción+F11). En algunas laptops hay que mantener pulsada además otra tecla (Fn). A la izquierda está la lista de lo que contiene el libro. Debajo de Módulos (Modules) está Módulo1 (Module1), donde Excel guardó la macro. A la derecha está el código:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-editor-de-vba",
                "nombre": "Excel · Editor de Visual Basic",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
              },
              "descripcion": "El Editor de Visual Basic. A la izquierda, el proyecto ventas-macros.xlsm tiene dos carpetas, Microsoft Excel Objetos y Módulos, y Módulo1 está elegido. A la derecha está el código, resaltado. Empieza con Sub FormatearTitulo(). Siguen cinco líneas de notas y espacios. Después, Range(\"A1\").Select, Selection.Font.Bold = True y Selection.Font.Italic = True. Termina con End Sub.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Menu Bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Edición",
                    "Ver",
                    "Insertar",
                    "Depuración",
                    "Ejecutar"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del menú, al pulsarlo",
                  "elegido": null,
                  "en": "Menu list",
                  "es": "Lista del menú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "proyecto",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": "    Módulo1",
                  "en": "Project Explorer",
                  "es": "Explorador de proyectos",
                  "id": "proyecto",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "VBAProject (ventas-macros.xlsm)",
                    "  Microsoft Excel Objetos",
                    "  Módulos",
                    "    Módulo1"
                  ]
                },
                {
                  "activa": null,
                  "area": "ventana",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código",
                  "elegido": null,
                  "en": "Code window title",
                  "es": "Título de la ventana de código",
                  "id": "ventana",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Módulo1 (Código)"
                },
                {
                  "activa": null,
                  "area": "objeto",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la izquierda",
                  "elegido": null,
                  "en": "Object box",
                  "es": "Cuadro Objeto",
                  "id": "objeto",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "procedimiento",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la derecha",
                  "elegido": null,
                  "en": "Procedure box",
                  "es": "Cuadro Procedimiento",
                  "id": "procedimiento",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "codigo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la ventana",
                  "elegido": null,
                  "en": "Code window",
                  "es": "Ventana de código",
                  "id": "codigo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Sub FormatearTitulo()",
                    "'",
                    "' FormatearTitulo Macro",
                    "'",
                    " ",
                    "'",
                    "    Range(\"A1\").Select",
                    "    Selection.Font.Bold = True",
                    "    Selection.Font.Italic = True",
                    "End Sub"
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
                "value": "Si no ves la lista de la izquierda, ábrela desde el menú (Ver > Explorador de proyectos; en inglés, View > Project Explorer). Si hay varios libros abiertos, usa la parte que dice ventas-macros.xlsm. Si no ves Módulo1, pulsa el signo más que está junto a Módulos."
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
                        "value": "Busca tus tres clics. Son las tres líneas que están justo antes de End Sub: selecciona A1, pone la negrita y pone la cursiva. Las líneas con apóstrofo son notas que Excel añadió. Si tienes alguna línea de más, diste algún clic de más mientras grababas."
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
                        "value": "En la línea que termina en "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Italic = True"
                      },
                      {
                        "type": "text",
                        "value": ", borra True y escribe False. En la hoja no pasa nada: el código solo actúa cuando se ejecuta."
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
                        "value": "Vuelve a la ventana de Excel (otra vez Alt+F11). Guarda el libro y ejecuta FormatearTitulo."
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
        "id": "analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro/1",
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
              "descripcion": "La hoja Panel. En A1 dice Ventas, en negrita y sin cursiva. A1 está seleccionada.",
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
                "pestana": "Panel",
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "La cursiva se quitó. Esa línea no significa «pulsa el botón de la cursiva», sino «cursiva: no». Por eso da igual cómo estuviera antes el título: después de ejecutar la macro, siempre queda en negrita y sin cursiva."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La macro completa, con la corrección, quedó así:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "Sub FormatearTitulo()\n'\n' FormatearTitulo Macro\n'\n\n'\n    Range(\"A1\").Select\n    Selection.Font.Bold = True\n    Selection.Font.Italic = False\nEnd Sub",
              "language": "vba",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Quitar la cursiva sin volver a grabar"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una tienda usan esta macro. Contesta en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Sub MarcarTotal()\n' Se usa al cerrar la caja\n    Range(\"D10\").Select\n    Selection.Font.Bold = True\n    Range(\"D11\").Select\n    Selection.Font.Italic = True\nEnd Sub",
          "language": "vba",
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
                    "value": "¿Qué formato queda en D10 y cuál en D11?"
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
                    "value": "La dueña quiere D11 en cursiva y también en negrita. ¿Qué línea añades, y dónde?"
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
                    "value": "Alguien pone un apóstrofo delante de "
                  },
                  {
                    "type": "inlineCode",
                    "value": "Range(\"D11\").Select"
                  },
                  {
                    "type": "text",
                    "value": ". ¿Qué pasa con cada celda al ejecutar la macro?"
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
    "ensena": "vba",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Borrar un signo al corregir. Cambias A1 por B1 y, sin querer, te llevas el paréntesis: "
          },
          {
            "type": "inlineCode",
            "value": "Range(\"B1\".Select"
          },
          {
            "type": "text",
            "value": ". Al pasar a otra línea, esa se pone roja y sale un aviso como este:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-aviso",
            "nombre": "Excel · aviso",
            "plantilla": "\"titulo\" \"mensaje\" \"botones\""
          },
          "descripcion": "Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación. Se esperaba: separador de lista o paréntesis de cierre. Abajo están los botones Aceptar y Ayuda.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del aviso",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones"
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del aviso",
              "elegido": null,
              "en": "Message",
              "es": "Mensaje",
              "id": "mensaje",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Error de compilación: Se esperaba: separador de lista o )"
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del aviso",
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
                "Aceptar",
                "Ayuda"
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
            "value": "Compilar es revisar que el código esté bien escrito antes de ejecutarlo. En VBA, los paréntesis y las comillas van siempre en pareja: si se abre uno, hay que cerrarlo. El aviso dice qué signo falta. Sus palabras pueden cambiar un poco según tu versión."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsa Aceptar, escribe el paréntesis que falta, "
          },
          {
            "type": "inlineCode",
            "value": "Range(\"B1\").Select"
          },
          {
            "type": "text",
            "value": ", y pasa a otra línea. El rojo desaparece."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El piano que grabó tu canción también puede imprimir la partitura: cada renglón dice qué nota tocar. Si en el tercero hay un fa y querías un mi, corriges ese renglón. No tocas la canción de nuevo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una partitura con tres renglones. El 1 dice do y el 2, re, y no cambian. El 3, resaltado, decía fa y ahora dice mi.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "renglón",
                  "resaltada": false
                },
                {
                  "nombre": "grabado",
                  "resaltada": false
                },
                {
                  "nombre": "corregido",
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
                    "valor": "do"
                  },
                  {
                    "resaltada": false,
                    "valor": "do"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "re"
                  },
                  {
                    "resaltada": false,
                    "valor": "re"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "fa"
                  },
                  {
                    "resaltada": true,
                    "valor": "mi"
                  }
                ]
              ],
              "nombre": "la partitura"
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
            "value": "A leer lo que Excel escribió al grabar una macro, y a corregir una línea sin grabarla otra vez."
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
            "value": "FormatearTitulo pone negrita y cursiva. Ahora quieres solo la negrita. Podrías borrar la macro y grabar otra. Con tres pasos no cuesta nada. Con treinta, volver a grabar por una sola letra inclinada es mucho trabajo."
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
            "value": "Lee una macro ajena antes de ejecutarla. Si no entiendes una línea, pregunta a quien la escribió."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/library-reference/concepts/getting-started-with-vba-in-office",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/habilitar-contenido"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La que dice "
          },
          {
            "type": "inlineCode",
            "value": "Range(\"A1\").Select"
          },
          {
            "type": "text",
            "value": ". Quedaría "
          },
          {
            "type": "inlineCode",
            "value": "Range(\"B1\").Select"
          },
          {
            "type": "text",
            "value": ". Las otras dos hablan de lo seleccionado, así que siguen a la primera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con el apóstrofo, esa línea pasa a ser una nota, y la macro ya no toca la negrita: si la celda la tenía, la conserva; si no, sigue sin ella. Quitas un paso sin borrarlo."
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
                    "value": "D10 queda en negrita y D11, en cursiva."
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
                    "value": "Selection.Font.Bold = True"
                  },
                  {
                    "type": "text",
                    "value": ", en cualquier línea después de la que selecciona D11 y antes de End Sub. Más arriba, lo seleccionado sería otra celda."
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
                    "value": "D11 ya no se selecciona, así que lo seleccionado sigue siendo D10. D10 queda en negrita y cursiva, y D11 no cambia."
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
      "VBA",
      "Editor de Visual Basic",
      "código de la macro",
      "Sub",
      "End Sub",
      "range",
      "True",
      "False"
    ],
    "titulo": "El código de una macro"
  },
  "analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambia tres cosas, en papel: el rango pasa a ser E2:E9, las cantidades; se borran las líneas If y End If; y dentro del bucle queda "
          },
          {
            "type": "inlineCode",
            "value": "n = n + celda.Value"
          },
          {
            "type": "text",
            "value": ". ¿Qué número escribe la macro? Las cantidades son 2, 1, 2, 3, 2, 4, 1 y 2."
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
                "value": "bucle"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (loop) es un grupo de líneas que se repite. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "For Each"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " repite las suyas una vez por cada celda de un rango. En cada vuelta, una variable guarda la celda que toca."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "El esqueleto de un bucle, en cuatro líneas. Dim celda As Range. For Each celda In Range(\"A1:A3\"). Más adentro, las líneas que se repiten. Next celda.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "    Dim celda As Range",
                "    For Each celda In Range(\"A1:A3\")",
                "        (las líneas que se repiten)",
                "    Next celda"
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
                    "type": "inlineCode",
                    "value": "Dim celda As Range"
                  },
                  {
                    "type": "text",
                    "value": " crea una variable llamada celda, que guardará una celda en lugar de un número."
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
                    "value": "For Each celda In"
                  },
                  {
                    "type": "text",
                    "value": ", seguido de un rango, empieza el bucle. Se lee «por cada celda de este rango»."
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
                    "value": "celda.Value"
                  },
                  {
                    "type": "text",
                    "value": ", en las líneas que se repiten, es el contenido de la celda que toca."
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
                    "value": "Next celda"
                  },
                  {
                    "type": "text",
                    "value": " pasa a la siguiente."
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
            "value": "Cuando ya no quedan celdas, la macro sigue debajo de Next."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para contar hace falta otra variable, el papel de las rayas. La línea "
          },
          {
            "type": "inlineCode",
            "value": "n = n + 1"
          },
          {
            "type": "text",
            "value": " se lee de derecha a izquierda: toma lo que vale n, súmale 1 y guárdalo otra vez en n. Si n valía 4, pasa a valer 5."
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
                "value": "El estado de cada pedido está en la columna G de Sales, en G2:G9."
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
                        "value": "En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Debajo del último End Sub, escribe:"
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
              "code": "Sub ContarCompletados()\n    Dim celda As Range\n    Dim n As Long\n    n = 0\n    For Each celda In ThisWorkbook.Worksheets(\"Sales\").Range(\"G2:G9\")\n        If celda.Value = \"completed\" Then\n            n = n + 1\n        End If\n    Next celda\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"A6\").Value = \"Completados\"\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"B6\").Value = n\nEnd Sub",
              "language": "vba",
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
                        "value": "Con el cursor dentro, pulsa F5. En la hoja Panel, haz clic en B6."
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
            "datos": [
              {
                "type": "text",
                "value": "Esto pasa en cada vuelta. En la columna n está lo que vale al terminar la vuelta:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Las ocho vueltas del bucle. G2, completed, n vale 1. G3, completed, 2. G4, cancelled, sigue en 2. G5, completed, 3. G6, completed, 4. G7, completed, 5. G8, pending, sigue en 5. G9, completed, 6. Las dos vueltas en que n no cambia están resaltadas.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
                      "resaltada": false
                    },
                    {
                      "nombre": "contenido",
                      "resaltada": false
                    },
                    {
                      "nombre": "n",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "G2"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "G3"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "G4"
                      },
                      {
                        "resaltada": true,
                        "valor": "cancelled"
                      },
                      {
                        "resaltada": true,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "G5"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "G6"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "4"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "G7"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "5"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "G8"
                      },
                      {
                        "resaltada": true,
                        "valor": "pending"
                      },
                      {
                        "resaltada": true,
                        "valor": "5"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "G9"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "6"
                      }
                    ]
                  ],
                  "nombre": "las ocho vueltas"
                }
              ]
            },
            "tipo": "datos"
          }
        ],
        "id": "analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles/1",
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
              "descripcion": "La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. Completados, 6. B6 está seleccionada.",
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
                "pestana": "Panel",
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
                        "selected": false,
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
                        "value": "Total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                        "value": "Valor medio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "262.5"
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
                        "value": "Meta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "cumplida"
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
                        "value": "Completados"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": true,
                        "tabla": null,
                        "value": "6"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "B6",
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "valor": "B6"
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
                  "valor": "6"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "Hay 6 pedidos completados. Las líneas que escriben en Panel están debajo de Next, así que se hacen una sola vez, al final. Guarda el libro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El rango está escrito en el código y no crece solo. Si añades un pedido en la fila 10, la macro no lo cuenta hasta que cambies G9 por G10."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Para contar así ya tenías COUNTIF, y es más corta. Un bucle hace falta cuando, con cada celda, quieres hacer algo que una fórmula no puede: cambiar un color, escribir en otra hoja o crear un archivo. Contar es la manera más sencilla de ver cómo funciona."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar completados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un maestro tiene cinco calificaciones en A1:A5. Se aprueba con 6. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "A1 tiene 4; A2, 9; A3, 6; A4, 8 y A5, 5.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "contenido",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A1"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A2"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A3"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A4"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A5"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "calificaciones"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "code": "Sub ContarAprobados()\n    Dim celda As Range\n    Dim n As Long\n    n = 0\n    For Each celda In Range(\"A1:A5\")\n        If celda.Value >= 6 Then\n            n = n + 1\n        End If\n    Next celda\n    Range(\"C1\").Value = n\nEnd Sub",
          "language": "vba",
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
                    "value": "¿Cuánto vale n al terminar cada vuelta? ¿Qué queda en C1?"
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
                    "value": "Alguien mueve la línea "
                  },
                  {
                    "type": "inlineCode",
                    "value": "n = 0"
                  },
                  {
                    "type": "text",
                    "value": " dentro del bucle, justo debajo de For Each. ¿Qué queda en C1?"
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
                    "value": "Escribe un procedimiento que sume 1 punto a cada calificación, en su misma celda."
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
    "ensena": "for-each",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir "
          },
          {
            "type": "inlineCode",
            "value": "n = 1"
          },
          {
            "type": "text",
            "value": " dentro del If, en lugar de "
          },
          {
            "type": "inlineCode",
            "value": "n = n + 1"
          },
          {
            "type": "text",
            "value": ". La macro termina sin avisos, y Completados dice 1."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con n = 1, después de G2 n vale 1; después de G3 sigue en 1; después de G5 sigue en 1.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "contenido",
                  "resaltada": false
                },
                {
                  "nombre": "n",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "G2"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "G3"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "G5"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "con n = 1"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La línea no suma: guarda un 1 encima del que ya había, vuelta tras vuelta. Es como borrar la raya anterior antes de hacer la nueva. Escribe n a los dos lados del signo igual."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes un montón de cartas y quieres saber cuántas son facturas. Tomas la primera, la miras y, si es una factura, haces una raya en un papel. Tomas la siguiente y repites. Cuando se acaba el montón, cuentas las rayas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres cartas. La primera es una factura: hay 1 raya. La segunda es una postal: sigue habiendo 1. La tercera es una factura: hay 2 rayas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "carta",
                  "resaltada": false
                },
                {
                  "nombre": "es",
                  "resaltada": false
                },
                {
                  "nombre": "rayas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1ª"
                  },
                  {
                    "resaltada": false,
                    "valor": "factura"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2ª"
                  },
                  {
                    "resaltada": false,
                    "valor": "postal"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3ª"
                  },
                  {
                    "resaltada": false,
                    "valor": "factura"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "el montón de cartas"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En VBA, las mayúsculas cuentan al comparar textos. "
          },
          {
            "type": "inlineCode",
            "value": "\"Completed\""
          },
          {
            "type": "text",
            "value": " no es igual a "
          },
          {
            "type": "inlineCode",
            "value": "\"completed\""
          },
          {
            "type": "text",
            "value": ", y con la C mayúscula el resultado sería 0. En las fórmulas de Excel no pasa: "
          },
          {
            "type": "inlineCode",
            "value": "=G2=\"Completed\""
          },
          {
            "type": "text",
            "value": " da TRUE."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "Una línea de código en que Completed está escrito con mayúscula.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "        If celda.Value = \"Completed\" Then"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A repetir las mismas líneas con cada celda de un rango."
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
            "value": "Quieres saber cuántos pedidos de Sales están completados (completed). Un If revisa una celda. Hay ocho pedidos: harían falta ocho If, y el mes que viene, veinte. En lugar de copiar las líneas, le pides a la macro que las repita."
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
            "value": "Antes de ejecutar un bucle, sigue en papel las dos primeras vueltas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/using-for-eachnext-statements",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/if-then-else",
      "analisis-de-datos/excel/agregaciones-condicionales/countif"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "17, la suma de las cantidades. En cada vuelta se añade a n el contenido de la celda, no 1. Sin el If, todas las celdas cuentan."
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
                    "value": "Vale 0, 1, 2, 3 y 3. En C1 queda 3."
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
                    "value": "Queda 0. En cada vuelta n vuelve a empezar, así que solo cuenta la última celda, y 5 no llega a 6."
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
                    "value": "La celda está a los dos lados del signo igual, como n. Quedan 5, 10, 7, 9 y 6:"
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
          "code": "Sub SumarPunto()\n    Dim celda As Range\n    For Each celda In Range(\"A1:A5\")\n        celda.Value = celda.Value + 1\n    Next celda\nEnd Sub",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "For Each",
      "bucle",
      "bucles"
    ],
    "titulo": "Repetir con For Each"
  },
  "analisis-de-datos/excel/macros-y-vba/definicion": {
    "anticipa": [
      "vba"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin hacerlo, que haces clic en la pestaña Targets y ejecutas FormatearTitulo. ¿Qué celda cambia? ¿Cambia algo en Panel?"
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
            "value": "Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "macro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una lista de pasos guardada con un nombre dentro de un libro. Cuando la ejecutas (Run), es decir, cuando le pides a Excel que la haga, Excel da esos pasos uno detrás de otro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La manera más corta de crear una es "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Grabar macro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Record Macro). Desde ese momento hasta que detienes la grabación, Excel anota lo que haces:"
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
                    "value": "Anota lo que cambia en el libro, no el tiempo. A diferencia del piano, no repite las pausas."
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
                    "value": "Anota en qué celda haces clic. Si no cambias de hoja mientras grabas, no anota la hoja: al ejecutarla, trabaja en la que tengas delante."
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
            "value": "Tres cuidados:"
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
                    "value": "El libro tiene que guardarse en formato XLSM. En XLSX, la macro se pierde."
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
                    "value": "Lo que hace una macro no se puede deshacer con Ctrl+Z, y a menudo tampoco lo que hiciste a mano justo antes. Guarda el libro antes de ejecutarla. Si algo sale mal, ciérralo sin guardar y ábrelo de nuevo."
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
                    "value": "Ese remedio falla si arriba, en la barra del título, está activado Autoguardado (AutoSave), porque Excel ya habrá guardado el cambio. Apágalo antes de ejecutar una macro."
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
            "value": "Excel escribe esos pasos en un lenguaje llamado VBA, la otra palabra del título. Primero vas a grabar sin mirarlo. Lo verás más adelante, en este mismo grupo."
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
                        "value": "Abre ventas.xlsx. Pulsa Archivo > Guardar como (File > Save As) y busca tu carpeta de documentos. Escribe el nombre ventas-macros, elige el tipo Libro de Excel habilitado para macros (Excel Macro-Enabled Workbook) y guarda. Usarás ventas-macros en todo este grupo. Si Autoguardado está activado, apágalo."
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
              "descripcion": "El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo es ventas-macros y el tipo es Libro de Excel habilitado para macros. El nombre y el tipo están resaltados. Abajo están los botones Guardar y Cancelar.",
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Documentos"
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
                  "valor": "ventas-macros"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Libro de Excel habilitado para macros"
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
                        "value": "Haz clic en la pestaña Sales. Con el signo más que está junto a las pestañas, añade una hoja. Haz doble clic en su pestaña, escribe Panel y pulsa Entrar. En A1 escribe Ventas y pulsa Entrar. Después haz clic en C5, para empezar lejos del título."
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
                        "value": "Abre la pestaña Vista (View) de la cinta. Pulsa la flecha del botón Macros y, en la lista, Grabar macro (Record Macro)."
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
              "descripcion": "En la cinta está elegida la pestaña Vista. El botón Macros tiene su lista abierta: Ver macros, Grabar macro, que está elegida, y Usar referencias relativas.",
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
                  "elegido": "Vista",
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
                    "Vista"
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
                  "valor": "Macros"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Grabar macro...",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Ver macros",
                    "Grabar macro...",
                    "Usar referencias relativas"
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
                        "value": "En el cuadro, escribe el nombre FormatearTitulo. Un nombre de macro empieza con una letra y no lleva espacios. Deja lo demás como está y pulsa Aceptar (OK)."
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
                "id": "excel-grabar-macro",
                "nombre": "Excel · Grabar macro",
                "plantilla": "\"titulo\" \"nombre\" \"tecla\" \"guardar\" \"descripcion\" \"botones\""
              },
              "descripcion": "El cuadro Grabar macro. El nombre de la macro, resaltado, es FormatearTitulo. La tecla de método abreviado está sin escribir y la macro se guarda en Este libro. Abajo están los botones Aceptar y Cancelar.",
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
                  "valor": "Grabar macro"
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
                  "en": "Macro name",
                  "es": "Nombre de la macro",
                  "id": "nombre",
                  "prefijo": "Nombre de la macro:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "FormatearTitulo"
                },
                {
                  "activa": null,
                  "area": "tecla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Shortcut key",
                  "es": "Tecla de método abreviado",
                  "id": "tecla",
                  "prefijo": "Tecla de método abreviado:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "CTRL+"
                },
                {
                  "activa": null,
                  "area": "guardar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la tecla",
                  "elegido": null,
                  "en": "Store macro in",
                  "es": "Guardar macro en",
                  "id": "guardar-en",
                  "prefijo": "Guardar macro en:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Este libro"
                },
                {
                  "activa": null,
                  "area": "descripcion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Guardar macro en",
                  "elegido": null,
                  "en": "Description",
                  "es": "Descripción",
                  "id": "descripcion",
                  "prefijo": "Descripción:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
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
                    "Aceptar",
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
                        "value": "Excel ya está anotando. Haz clic en A1. En la pestaña Inicio (Home) de la cinta, pulsa el botón de la negrita (Negrita, Bold), que tiene una N, y después el de la cursiva (Cursiva, Italic), que tiene una K. En inglés son una B y una I."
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
                        "value": "Vuelve a Vista, pulsa la flecha de Macros y elige Detener grabación (Stop Recording). Está donde antes decía Grabar macro."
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
                        "value": "Ahora comprueba que la macro sabe hacerlo sola. Con A1 seleccionada, pulsa otra vez esos dos botones: los dos formatos se quitan. Haz clic en C5 y guarda el libro (Archivo > Guardar; en inglés, Save)."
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
                        "value": "Pulsa la flecha de Macros y elige Ver macros (View Macros). En la lista, elige FormatearTitulo y pulsa Ejecutar (Run). El mismo cuadro se abre con el teclado (Alt+F8)."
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
                "id": "excel-macro",
                "nombre": "Excel · Macro",
                "plantilla": "\"titulo\" \"nombre\" \"lista\" \"botones\" \"macros\""
              },
              "descripcion": "El cuadro Macro. En la lista solo está FormatearTitulo, que está elegida. A su lado están los botones Ejecutar, Paso a paso, Modificar, Crear, Eliminar y Opciones.",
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
                  "valor": "Macro"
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
                  "en": "Macro name",
                  "es": "Nombre de la macro",
                  "id": "nombre",
                  "prefijo": "Nombre de la macro:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "FormatearTitulo"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": "FormatearTitulo",
                  "en": "Macro list",
                  "es": "Lista de macros",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "FormatearTitulo"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro",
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
                    "Paso a paso",
                    "Modificar",
                    "Crear",
                    "Eliminar",
                    "Opciones..."
                  ]
                },
                {
                  "activa": null,
                  "area": "macros",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la lista",
                  "elegido": null,
                  "en": "Macros in",
                  "es": "Macros en",
                  "id": "macros-en",
                  "prefijo": "Macros en:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Todos los libros abiertos"
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/macros-y-vba/definicion/1",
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
              "descripcion": "La hoja Panel del libro ventas-macros.xlsm. En A1 dice Ventas, en negrita y cursiva. Las demás celdas están vacías. A1 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "letra": {
                  "cursiva": [
                    "A1"
                  ],
                  "negrita": [
                    "A1"
                  ]
                },
                "lista": null,
                "pestana": "Panel",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "letra": [
                          "negrita",
                          "cursiva"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "El título vuelve a estar en negrita y cursiva. La macro hizo tres cosas: seleccionó A1, puso la negrita y puso la cursiva. Guarda el libro otra vez."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Grabar formato"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Grabas una macro con los pasos de la primera tabla. Después la ejecutas en la hoja de Rosa, que es la segunda. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los cuatro pasos de la grabación. Haces clic en B2. En B2 escribes Fecha y pulsas Entrar. En B3 esperas 20 segundos, porque suena el teléfono. En B3 escribes Firma y pulsas Entrar.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "qué haces",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "haces clic"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "escribes Fecha y Entrar"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "esperas 20 segundos"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "escribes Firma y Entrar"
                  }
                ]
              ],
              "nombre": "lo que haces al grabar"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "descripcion": "La hoja de Rosa. B1 dice Rosa. B2 tiene el número 45. B3 está vacía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "contenido",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "45"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ]
              ],
              "nombre": "la hoja de Rosa"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué dicen B1, B2 y B3 después de ejecutar la macro?"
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
                    "value": "¿Tarda la macro 20 segundos?"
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
                    "value": "Rosa necesita el 45. ¿Cómo lo recupera, si Autoguardado está apagado y guardó el libro justo antes de ejecutar la macro?"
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
    "ensena": "macro",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hacer clic en la celda antes de empezar a grabar. Seleccionas A1, pulsas Grabar macro, pones la negrita y detienes la grabación. El lunes siguiente escribes el título en una hoja nueva, haces clic en D7 y ejecutas la macro. El título sigue sin negrita: se la llevó D7."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El clic en A1 fue antes de la grabación, así que Excel no lo anotó. La macro solo dice «negrita», y la pone en lo que esté seleccionado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Selecciona cualquier otra celda, empieza a grabar y entonces haz clic en A1. Por eso el paso 2 terminaba en C5."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Algunos pianos eléctricos tienen un botón para grabar. Lo pulsas, tocas una canción y lo pulsas otra vez. Desde entonces el piano toca solo la canción cuando se lo pides, con las mismas teclas y en el mismo orden. Si te equivocaste en una nota, también la repite."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro pasos unidos por flechas: empiezas a grabar, tocas la canción, paras la grabación y el piano la repite.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Empiezas a grabar"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Empiezas a grabar",
                  "hasta": "Tocas la canción",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "Tocas la canción"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Tocas la canción",
                  "hasta": "Paras la grabación",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "Paras la grabación"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Paras la grabación",
                  "hasta": "El piano la repite",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "El piano la repite"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Empiezas a grabar → Tocas la canción",
            "Tocas la canción → Paras la grabación",
            "Paras la grabación → El piano la repite"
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
            "value": "Las macros necesitan Excel instalado en una computadora. Excel para la web abre el libro, pero no graba ni ejecuta macros."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En Mac, los botones para grabar y para detener la grabación están en la pestaña para programadores (Programador, Developer). Si no la ves, actívala en la configuración de Excel (Excel > Preferencias > Cinta de opciones y barra de herramientas; en inglés, Preferences > Ribbon & Toolbar)."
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
            "value": "A grabar unos clics para que Excel los repita por ti."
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
            "value": "Cada lunes preparas la misma hoja: escribes el título, lo pones en negrita y lo pones en cursiva. Son siempre los mismos clics. Un lunes tienes prisa, te saltas uno, y la hoja sale distinta."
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
            "value": "Ensaya los clics una vez antes de grabarlos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/automate-tasks-with-the-macro-recorder",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/definicion",
      "analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambia A1 de Targets: su texto queda en negrita y cursiva. En Panel no cambia nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mientras grababas no cambiaste de hoja, así que la macro dice «A1», pero no de qué hoja."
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
                    "value": "B1 sigue diciendo Rosa, porque la macro no la toca. B2 dice Fecha y B3 dice Firma. El 45 ya no está: la macro escribe encima sin preguntar."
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
                    "value": "No. La espera no cambió nada en el libro."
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
                    "value": "Con Ctrl+Z no puede. Cierra el libro sin guardar los cambios y lo abre otra vez: B2 vuelve a tener 45."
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
      "macro",
      "macros",
      "Grabar macro"
    ],
    "titulo": "Macros y VBA"
  },
  "analisis-de-datos/excel/macros-y-vba/editor-vba-y-procedimientos": {
    "anticipa": [
      "userform"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un módulo hay dos procedimientos, y el cursor está dentro del segundo. Pulsas F5. ¿Cuáles se ejecutan? El segundo tiene estas dos líneas seguidas. ¿Qué queda en B3?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "    Range(\"B3\").Value = 5\n    Range(\"B3\").Value = 8",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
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
                "value": "procedimiento"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (procedure) es un grupo de instrucciones con nombre. Empieza en la línea "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Sub"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " y termina en la línea "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "End Sub"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ". Al ejecutarlo, Excel sigue sus líneas en orden, de la primera a la última. La macro que grabaste es un procedimiento que escribió Excel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los procedimientos se escriben en un módulo (module), una página para escribir código que se guarda dentro del libro. En un módulo caben varios, uno debajo de otro, cada uno con su nombre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La línea que escribe en una celda tiene tres piezas: la celda, su contenido y lo que le das, que puede ser un texto o un número:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las piezas de la línea. Range(\"A3\") es la celda. .Value es su contenido. = \"Total\" le da un texto, que va entre comillas. = 2100 le da un número, que va sin comillas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pieza",
                  "resaltada": false
                },
                {
                  "nombre": "qué es",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Range(\"A3\")"
                  },
                  {
                    "resaltada": false,
                    "valor": "la celda"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Value"
                  },
                  {
                    "resaltada": false,
                    "valor": "su contenido"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "= \"Total\""
                  },
                  {
                    "resaltada": false,
                    "valor": "texto, con comillas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "= 2100"
                  },
                  {
                    "resaltada": false,
                    "valor": "número, sin comillas"
                  }
                ]
              ],
              "nombre": "las piezas de una línea"
            }
          ]
        },
        "tipo": "datos"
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
                        "value": "Abre ventas-macros, haz clic en la pestaña Panel y guarda el libro. La pestaña es importante: el código no dice en qué hoja escribe, así que usará la que esté delante."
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
                        "value": "Abre el editor (Alt+F11). En el menú Insertar (Insert), elige Módulo (Module). A la izquierda aparece Módulo2 (Module2). Si el tuyo lleva otro número, usa ese en todo el grupo. A la derecha se abre su página, en blanco."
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-editor-de-vba",
                "nombre": "Excel · Editor de Visual Basic",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
              },
              "descripcion": "El Editor de Visual Basic. En la barra de menús está abierto Insertar, con la lista Procedimiento, UserForm, Módulo, que está elegido, Módulo de clase y Archivo. A la izquierda, dentro de Módulos, están Módulo1 y Módulo2.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Insertar",
                  "en": "Menu Bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Edición",
                    "Ver",
                    "Insertar",
                    "Depuración",
                    "Ejecutar"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del menú, al pulsarlo",
                  "elegido": "Módulo",
                  "en": "Menu list",
                  "es": "Lista del menú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Procedimiento...",
                    "UserForm",
                    "Módulo",
                    "Módulo de clase",
                    "Archivo..."
                  ]
                },
                {
                  "activa": null,
                  "area": "proyecto",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Project Explorer",
                  "es": "Explorador de proyectos",
                  "id": "proyecto",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "VBAProject (ventas-macros.xlsm)",
                    "  Microsoft Excel Objetos",
                    "  Módulos",
                    "    Módulo1",
                    "    Módulo2"
                  ]
                },
                {
                  "activa": null,
                  "area": "ventana",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código",
                  "elegido": null,
                  "en": "Code window title",
                  "es": "Título de la ventana de código",
                  "id": "ventana",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "objeto",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la izquierda",
                  "elegido": null,
                  "en": "Object box",
                  "es": "Cuadro Objeto",
                  "id": "objeto",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "procedimiento",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la derecha",
                  "elegido": null,
                  "en": "Procedure box",
                  "es": "Cuadro Procedimiento",
                  "id": "procedimiento",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "codigo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la ventana",
                  "elegido": null,
                  "en": "Code window",
                  "es": "Ventana de código",
                  "id": "codigo",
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
                        "value": "En esa página escribe la primera línea, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Sub EscribirIndicador()"
                      },
                      {
                        "type": "text",
                        "value": ", y pulsa Entrar. El editor añade por su cuenta la línea End Sub. Si la página ya traía alguna línea, déjala y escribe debajo."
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
                        "value": "Entre las dos escribe las otras dos líneas. Al principio de la primera pulsa la tecla del tabulador (Tab); el editor repite esos espacios en la siguiente. No cambian nada para Excel, pero dejan ver qué hay dentro de cada procedimiento."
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
              "code": "Sub EscribirIndicador()\n    Range(\"A3\").Value = \"Total\"\n    Range(\"B3\").Value = 2100\nEnd Sub",
              "language": "vba",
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
                        "value": "Haz clic en cualquier línea del procedimiento. El cursor, la raya que parpadea donde escribes, tiene que quedar entre Sub y End Sub. Pulsa F5. También puedes elegir Ejecutar > Ejecutar Sub/UserForm (Run > Run Sub/UserForm). Si en lugar de ejecutarse se abre la lista de macros, el cursor estaba fuera."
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
                        "value": "Vuelve a la ventana de Excel."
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
        "id": "analisis-de-datos/excel/macros-y-vba/editor-vba-y-procedimientos/1",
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
              "descripcion": "La hoja Panel. A1 dice Ventas, en negrita. A3 dice Total y B3 tiene el número 2100. A1 sigue seleccionada.",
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
                "pestana": "Panel",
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
                        "value": "Total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "La segunda línea escribió la palabra Total en A3, y la tercera, el número 2100 en B3. A1 sigue seleccionada, porque el código escribe en una celda sin hacer clic en ella."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Por ahora 2100 es un número que escribiste tú en el código. En la ficha siguiente, la macro lo calculará."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la lista de macros (Vista > Macros > Ver macros) hay ahora dos nombres: el de la que grabaste y el de la que acabas de escribir. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Escribir indicador"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un cine guarda en un módulo estos dos procedimientos. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Sub AbrirTaquilla()\n    Range(\"A1\").Value = \"Sala\"\n    Range(\"B1\").Value = 3\n    Range(\"B1\").Value = 4\nEnd Sub\n\nSub CerrarTaquilla()\n    Range(\"A2\").Value = \"Cerrado\"\nEnd Sub",
          "language": "vba",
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
                    "value": "Con el cursor en el primero, pulsan F5. ¿Qué dicen A1, B1 y A2?"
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
                    "value": "Escribe un tercer procedimiento con lo que dice esta tabla."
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
                    "value": "Alguien empieza ese tercer procedimiento justo encima del End Sub del segundo. ¿Qué regla se rompe?"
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
          "descripcion": "El tercer procedimiento se llama PonerPrecio. En A3 escribe Precio, que es un texto. En B3 escribe 12, que es un número.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué",
                  "resaltada": false
                },
                {
                  "nombre": "valor",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "nombre"
                  },
                  {
                    "resaltada": false,
                    "valor": "PonerPrecio"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "en A3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Precio, un texto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "en B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "12, un número"
                  }
                ]
              ],
              "nombre": "el tercer procedimiento"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "procedimiento-sub",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir una instrucción debajo de End Sub. Quieres añadir otro rótulo y lo escribes al final del módulo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "El módulo Módulo2. Después de End Sub hay una línea más, resaltada: Range(\"A4\").Value = \"Pedidos\".",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": "    Range(\"A4\").Value = \"Pedidos\"",
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Sub EscribirIndicador()",
                "    Range(\"A3\").Value = \"Total\"",
                "    Range(\"B3\").Value = 2100",
                "End Sub",
                "    Range(\"A4\").Value = \"Pedidos\""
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
            "value": "Al ejecutar EscribirIndicador sale un aviso, y en la hoja no cambia nada:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-aviso",
            "nombre": "Excel · aviso",
            "plantilla": "\"titulo\" \"mensaje\" \"botones\""
          },
          "descripcion": "Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación, no válido fuera de procedimiento. Abajo están los botones Aceptar y Ayuda.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del aviso",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones"
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del aviso",
              "elegido": null,
              "en": "Message",
              "es": "Mensaje",
              "id": "mensaje",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Error de compilación: No válido fuera de procedimiento"
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del aviso",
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
                "Aceptar",
                "Ayuda"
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
            "value": "Esa línea no pertenece a ninguna receta. Excel no sabe cuándo tendría que hacerla."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsa Aceptar, corta la línea y pégala encima de End Sub."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/editor-vba-y-procedimientos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un cuaderno de cocina, cada receta tiene un título, sus pasos y un final. Si alguien pide «sopa», abres el cuaderno, buscas ese título y sigues sus pasos hasta el final. No cocinas el cuaderno entero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un cuaderno con dos recetas. Sopa, resaltada, tiene tres pasos: hervir, salar y servir. Ensalada tiene otros tres: lavar, cortar y mezclar.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "título",
                  "resaltada": false
                },
                {
                  "nombre": "pasos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Sopa"
                  },
                  {
                    "resaltada": true,
                    "valor": "hervir, salar, servir"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ensalada"
                  },
                  {
                    "resaltada": false,
                    "valor": "lavar, cortar, mezclar"
                  }
                ]
              ],
              "nombre": "el cuaderno"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A veces, después de un error, el editor deja una línea marcada en amarillo y no permite seguir. Sal de esa pausa (Ejecutar > Restablecer; en inglés, Run > Reset), corrige el código y ejecútalo otra vez."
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
            "value": "A escribir una macro a mano, sin grabarla."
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
            "value": "Grabar macro solo repite clics que ya hiciste. Pronto querrás pedir cosas que no se pueden grabar, como «si el total llega a la meta, escribe cumplida». Eso se escribe. Para empezar, vas a escribir dos líneas que ponen un rótulo y un número."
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
            "value": "¿Quieres que una palabra aparezca tal cual en la celda? Entonces lleva comillas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/writing-a-sub-procedure",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo el segundo, el que tiene el cursor."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En B3 queda 8. Las líneas se siguen en orden: la primera escribe 5, y la segunda escribe 8 encima."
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
                    "value": "A1 dice la palabra que va entre comillas (Sala). B1 dice 4, porque la última línea escribe encima del 3. A2 queda vacía: el segundo procedimiento no se ejecutó."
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
                    "value": "El procedimiento es:"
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
          "code": "Sub PonerPrecio()\n    Range(\"A3\").Value = \"Precio\"\n    Range(\"B3\").Value = 12\nEnd Sub",
          "language": "vba",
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
                    "value": "Cada procedimiento va de su Sub a su End Sub. No se puede empezar uno dentro de otro: hay que cerrar el primero y escribir el nuevo debajo."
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
      "procedimiento",
      "procedimientos"
    ],
    "titulo": "Escribir un procedimiento Sub"
  },
  "analisis-de-datos/excel/macros-y-vba/eventos-y-formularios": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Le mandas el libro a una compañera. Lo abre, sale la barra amarilla y no pulsa Habilitar contenido. ¿Qué dice B7? Otro día lo abres tú a las 9:00 y otra vez a las 11:00, guardando las dos veces. ¿Qué dice?"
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
                "value": "evento"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (event) es algo que ocurre en Excel y que puede poner en marcha un procedimiento: abrir un libro, cambiar una celda, pulsar un botón. El procedimiento se ejecuta sin que nadie lo pida."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para que funcione, tiene que cumplir dos cosas:"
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
                    "value": "Llevar el nombre exacto que Excel espera."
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
                    "value": "Estar en el lugar de aquello que se vigila, no en un módulo como Módulo2."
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
        "datos": {
          "descripcion": "Workbook_Open se ejecuta al abrir el libro, y se escribe en el lugar del libro. Worksheet_Change se ejecuta al cambiar una celda, y se escribe en el lugar de esa hoja.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "procedimiento",
                  "resaltada": false
                },
                {
                  "nombre": "cuándo",
                  "resaltada": false
                },
                {
                  "nombre": "dónde",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Workbook_Open"
                  },
                  {
                    "resaltada": false,
                    "valor": "apertura"
                  },
                  {
                    "resaltada": false,
                    "valor": "libro"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Worksheet_Change"
                  },
                  {
                    "resaltada": false,
                    "valor": "cambio"
                  },
                  {
                    "resaltada": false,
                    "valor": "hoja"
                  }
                ]
              ],
              "nombre": "dos eventos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El libro y cada hoja tienen su lugar en el editor, en la lista de la izquierda, dentro de Microsoft Excel Objetos (Microsoft Excel Objects). El del libro se llama ThisWorkbook (en algunos Excel en español, EsteLibro)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Estos procedimientos empiezan con Private, una palabra que los deja fuera de la lista de macros. No hace falta elegirlos ahí, porque nadie tiene que ejecutarlos."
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
                        "value": "En ventas-macros, abre el editor (Alt+F11). A la izquierda, dentro de Microsoft Excel Objetos, haz doble clic en ThisWorkbook. A la derecha se abre una página en blanco: es el lugar del libro. Si ya trae alguna línea, escribe debajo."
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
                        "value": "Encima de esa página hay dos listas. En la de la izquierda, donde dice (General), elige Workbook. El editor escribe por su cuenta la primera línea y la última."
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
                        "value": "Entre las dos, escribe las líneas que faltan. Debe quedar así:"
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
              "code": "Private Sub Workbook_Open()\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"A7\").Value = \"Abierto\"\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"B7\").Value = Now\nEnd Sub",
              "language": "vba",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "inlineCode",
                "value": "Now"
              },
              {
                "type": "text",
                "value": " es la función NOW, en la versión de VBA: da la fecha y la hora de ese momento. Se escribe sola, sin paréntesis y sin nada delante. Como aquí se escribe el valor y no una fórmula, no cambiará hasta la próxima apertura."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-editor-de-vba",
                "nombre": "Excel · Editor de Visual Basic",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
              },
              "descripcion": "El Editor de Visual Basic. A la izquierda está elegido ThisWorkbook, dentro de Microsoft Excel Objetos, donde también están las hojas. Encima del código hay dos listas: la de la izquierda dice Workbook, y la de la derecha, Open. El código es el procedimiento Workbook_Open.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Menu Bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Edición",
                    "Ver",
                    "Insertar",
                    "Depuración",
                    "Ejecutar"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del menú, al pulsarlo",
                  "elegido": null,
                  "en": "Menu list",
                  "es": "Lista del menú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "proyecto",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": "    ThisWorkbook",
                  "en": "Project Explorer",
                  "es": "Explorador de proyectos",
                  "id": "proyecto",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "VBAProject (ventas-macros.xlsm)",
                    "  Microsoft Excel Objetos",
                    "    Hoja1 (Sales)",
                    "    Hoja10 (Panel)",
                    "    ThisWorkbook",
                    "  Módulos",
                    "    Módulo1",
                    "    Módulo2"
                  ]
                },
                {
                  "activa": null,
                  "area": "ventana",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código",
                  "elegido": null,
                  "en": "Code window title",
                  "es": "Título de la ventana de código",
                  "id": "ventana",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ThisWorkbook (Código)"
                },
                {
                  "activa": null,
                  "area": "objeto",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la izquierda",
                  "elegido": null,
                  "en": "Object box",
                  "es": "Cuadro Objeto",
                  "id": "objeto",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Workbook"
                },
                {
                  "activa": null,
                  "area": "procedimiento",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la derecha",
                  "elegido": null,
                  "en": "Procedure box",
                  "es": "Cuadro Procedimiento",
                  "id": "procedimiento",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Open"
                },
                {
                  "activa": null,
                  "area": "codigo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la ventana",
                  "elegido": null,
                  "en": "Code window",
                  "es": "Ventana de código",
                  "id": "codigo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Private Sub Workbook_Open()",
                    "    ThisWorkbook.Worksheets(\"Panel\").Range(\"A7\").Value = \"Abierto\"",
                    "    ThisWorkbook.Worksheets(\"Panel\").Range(\"B7\").Value = Now",
                    "End Sub"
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
                        "value": "Todavía no ha pasado nada en Panel. Guarda el libro, ciérralo y ábrelo otra vez. Si sale la barra amarilla, pulsa Habilitar contenido. Haz clic en la pestaña Panel y después en B7."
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
        "id": "analisis-de-datos/excel/macros-y-vba/eventos-y-formularios/1",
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
              "descripcion": "La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. Completados, 6. Abierto, 2/16/2026 9:05. B7 está seleccionada.",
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
                "pestana": "Panel",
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
                        "selected": false,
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
                        "value": "Total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                        "value": "Valor medio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "262.5"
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
                        "value": "Meta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "cumplida"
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
                        "value": "Completados"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "Abierto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": true,
                        "tabla": null,
                        "value": "2/16/2026 9:05"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "B7",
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "valor": "B7"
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
                  "valor": "2/16/2026 9:05"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "Nadie ejecutó la macro: la puso en marcha abrir el libro. En tu hoja verás la fecha y la hora de hoy; según tu computadora, el día puede ir antes que el mes. Si solo ves signos #, ensancha la columna B, arrastrando la línea que la separa de la C. Guarda el libro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Desde ahora, al cerrar, Excel te preguntará si quieres guardar aunque no hayas tocado nada: abrir el libro ya cambió B7."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Registrar apertura"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El dueño de un taller quiere tres cosas en su libro. Contesta en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres deseos. A, al abrir el libro, ver la hoja Citas. B, que algo avise cuando cambie un precio en la hoja Precios. C, borrar las citas del mes pasado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "letra",
                  "resaltada": false
                },
                {
                  "nombre": "deseo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "al abrir, ver la hoja Citas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "avisar si cambia un precio"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C"
                  },
                  {
                    "resaltada": false,
                    "valor": "borrar las citas viejas"
                  }
                ]
              ],
              "nombre": "lo que quiere el dueño"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Para A y B, ¿qué evento sirve, y en qué lugar se escribe? Los precios están en la hoja Precios."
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
                    "value": "¿Por qué C no debería ser un evento de apertura?"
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
                    "value": "Escribe el procedimiento de A. Para pasar a una hoja se usa la misma acción que para seleccionar una celda (Select)."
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
    "ensena": "evento",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir Workbook_Open en Módulo2, junto a las demás macros. El editor no protesta. Pero al abrir el libro, B7 no cambia, y ningún aviso dice por qué."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "El código de Workbook_Open escrito en un lugar equivocado: a la izquierda está elegido Módulo2, dentro de Módulos.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": "    Módulo2",
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "VBAProject (ventas-macros.xlsm)",
                "  Microsoft Excel Objetos",
                "    Hoja1 (Sales)",
                "    Hoja10 (Panel)",
                "    ThisWorkbook",
                "  Módulos",
                "    Módulo1",
                "    Módulo2"
              ]
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Private Sub Workbook_Open()",
                "    ThisWorkbook.Worksheets(\"Panel\").Range(\"A7\").Value = \"Abierto\"",
                "    ThisWorkbook.Worksheets(\"Panel\").Range(\"B7\").Value = Now",
                "End Sub"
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
            "value": "Es el interruptor puesto en otra pared. En un módulo, Workbook_Open es un procedimiento cualquiera que nadie llama. Al abrir el libro, Excel busca Workbook_Open solo en ThisWorkbook."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Corta el procedimiento de Módulo2 y pégalo en ThisWorkbook."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/eventos-y-formularios",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La luz del refrigerador se enciende sola al abrir la puerta. Nadie pulsa un interruptor: lo tiene la propia puerta, en el marco. Si el interruptor estuviera en otra pared, abrir la puerta no encendería nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres pasos unidos por flechas: abres la puerta, el interruptor del marco lo nota y se enciende la luz.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Abres la puerta"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Abres la puerta",
                  "hasta": "El interruptor del marco lo nota",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "El interruptor del marco lo nota"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "El interruptor del marco lo nota",
                  "hasta": "Se enciende la luz",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "Se enciende la luz"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Abres la puerta → El interruptor del marco lo nota",
            "El interruptor del marco lo nota → Se enciende la luz"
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
            "value": "Worksheet_Change se escribe en el lugar de la hoja que quieres vigilar. Ten cuidado si su código escribe en esa misma hoja: esa escritura también es un cambio, así que lo vuelve a poner en marcha, una vez y otra. Para evitarlo, se apagan los eventos mientras escribe y se encienden al terminar:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Application.EnableEvents = False\n' aquí, la línea que escribe\nApplication.EnableEvents = True",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el código falla entre las dos líneas, los eventos se quedan apagados en todos los libros. Cierra Excel por completo y ábrelo otra vez."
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
            "value": "A hacer que un procedimiento se ponga en marcha por su cuenta cuando pasa algo en el libro."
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
            "value": "Quieres que en Panel se vea cuándo se abrió el libro por última vez. Podrías hacer una macro que escriba la hora, pero habría que acordarse de ejecutarla cada vez. Justo lo que se olvida."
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
            "value": "Si compartes un libro con eventos, cuenta qué hacen: quien lo abre no los ve trabajar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/api/excel.workbook.open",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles",
      "analisis-de-datos/excel/fechas-y-horas/today-y-now"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dice la hora de la última vez que se abrió con las macros habilitadas y se guardó. Con las macros apagadas, el procedimiento no se ejecuta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dice las 11:00. Siempre se escribe en la misma celda, encima de lo anterior."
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
                    "value": "A: Workbook_Open, en ThisWorkbook. B: Worksheet_Change, en el lugar de la hoja Precios."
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
                    "value": "Porque borraría cada vez que alguien abre el libro, sin preguntar, y lo que hace una macro no se deshace. Es mejor un procedimiento normal, que se ejecuta cuando uno decide."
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
                    "value": "Queda así:"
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
          "code": "Private Sub Workbook_Open()\n    ThisWorkbook.Worksheets(\"Citas\").Select\nEnd Sub",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "evento",
      "eventos",
      "Workbook_Open",
      "Worksheet_Change"
    ],
    "titulo": "Eventos"
  },
  "analisis-de-datos/excel/macros-y-vba/for-next-y-cells": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué celda es "
          },
          {
            "type": "inlineCode",
            "value": "Cells(3, 5)"
          },
          {
            "type": "text",
            "value": "? ¿Cuántas vueltas da "
          },
          {
            "type": "inlineCode",
            "value": "For fila = 2 To 9"
          },
          {
            "type": "text",
            "value": "? El mes que viene habrá 20 pedidos, en las filas 2 a 21. ¿Qué cambias en el código?"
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
            "value": "For repite unas líneas con un número que va subiendo. "
          },
          {
            "type": "inlineCode",
            "value": "For fila = 2 To 9"
          },
          {
            "type": "text",
            "value": " se lee «para fila, desde 2 hasta 9»: la variable fila vale 2 en la primera vuelta, 3 en la segunda, y así hasta 9. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Next fila"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " pasa al número siguiente."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "Cells"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " nombra una celda con dos números: primero la fila y después la columna. La columna A es la 1, la B es la 2, y la G es la 7."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cells(2, 7) es la misma celda que Range(\"G2\"). Cells(9, 7) es Range(\"G9\"). Cells(9, 1) es Range(\"A9\").",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "con Cells",
                  "resaltada": false
                },
                {
                  "nombre": "con Range",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Cells(2, 7)"
                  },
                  {
                    "resaltada": false,
                    "valor": "Range(\"G2\")"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cells(9, 7)"
                  },
                  {
                    "resaltada": false,
                    "valor": "Range(\"G9\")"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cells(9, 1)"
                  },
                  {
                    "resaltada": false,
                    "valor": "Range(\"A9\")"
                  }
                ]
              ],
              "nombre": "una celda, dos maneras"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Como fila es un número, puede ir dentro de Cells. En la vuelta en que fila vale 4, "
          },
          {
            "type": "inlineCode",
            "value": "Cells(fila, 7)"
          },
          {
            "type": "text",
            "value": " es G4 y "
          },
          {
            "type": "inlineCode",
            "value": "Cells(fila, 1)"
          },
          {
            "type": "text",
            "value": " es A4."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "Tres líneas de código: For fila = 2 To 9; If Cells(fila, 7).Value = \"pending\" Then; y Cells(fila, 1).Interior.Color = vbYellow.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "    For fila = 2 To 9",
                "        If Cells(fila, 7).Value = \"pending\" Then",
                "            Cells(fila, 1).Interior.Color = vbYellow"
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
            "value": "Para pintar, "
          },
          {
            "type": "inlineCode",
            "value": "Interior.Color"
          },
          {
            "type": "text",
            "value": " es el color del fondo de una celda, y "
          },
          {
            "type": "inlineCode",
            "value": "vbYellow"
          },
          {
            "type": "text",
            "value": " es el amarillo."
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
                        "value": "En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Debajo del último End Sub, escribe:"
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
              "code": "Sub MarcarPendientes()\n    Dim fila As Long\n    For fila = 2 To 9\n        If ThisWorkbook.Worksheets(\"Sales\").Cells(fila, 7).Value = \"pending\" Then\n            ThisWorkbook.Worksheets(\"Sales\").Cells(fila, 1).Interior.Color = vbYellow\n        End If\n    Next fila\nEnd Sub",
              "language": "vba",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El recorrido empieza en 2 porque la fila 1 tiene los títulos. Acaba en 9 porque ahí está el último pedido."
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
                        "value": "Con el cursor dentro, pulsa F5. Vuelve a Excel, haz clic en la pestaña Sales y después en A8."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/macros-y-vba/for-next-y-cells/1",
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
              "descripcion": "Las tres primeras columnas de la hoja Sales. A8, con el pedido 107, tiene el fondo amarillo. Los otros siete pedidos no están en amarillo. A8 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "formato": {
                  "amarillo": [
                    "A8"
                  ]
                },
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
                        "selected": false,
                        "tabla": null,
                        "value": "order_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "order_date"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-05"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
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
                        "tabla": null,
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "C2"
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
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "C1"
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
                        "value": "104"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-02"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "C3"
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
                        "value": "105"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-05"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "C2"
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
                        "value": "106"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-05"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "C1"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "formato": "amarillo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "A8",
                        "selected": true,
                        "tabla": null,
                        "value": "107"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": "C4"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A9",
                        "selected": false,
                        "tabla": null,
                        "value": "108"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C9",
                        "selected": false,
                        "tabla": null,
                        "value": "C3"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "A8",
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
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
                  "valor": "A8"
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
                  "valor": "107"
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
                    "Panel",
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
                "value": "El único pedido pendiente es el 107, en la fila 8. Esto hizo la macro en cada vuelta:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Las ocho vueltas del bucle. En las filas 2, 3, 5, 6, 7 y 9, la columna G dice completed y la celda de A se queda igual. En la fila 4 dice cancelled, y tampoco cambia. En la fila 8, resaltada, dice pending y la celda de A queda amarilla.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "fila",
                      "resaltada": false
                    },
                    {
                      "nombre": "mira G",
                      "resaltada": false
                    },
                    {
                      "nombre": "deja A",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "igual"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "igual"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "cancelled"
                      },
                      {
                        "resaltada": false,
                        "valor": "igual"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "5"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "igual"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "6"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "igual"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "7"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "igual"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "8"
                      },
                      {
                        "resaltada": true,
                        "valor": "pending"
                      },
                      {
                        "resaltada": true,
                        "valor": "amarilla"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "9"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "igual"
                      }
                    ]
                  ],
                  "nombre": "las ocho vueltas"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la vuelta en que fila valía 8, la macro miró G8 y pintó A8. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Marcar los pedidos pendientes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una papelería, esta tabla dice cuánto queda de cada producto y el mínimo que debe haber. Los títulos están en la fila 1 y «lápiz» está en A2. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La tabla de existencias. Lápiz, quedan 12 y el mínimo es 10. Goma, quedan 3, mínimo 8. Regla, quedan 6, mínimo 6. Tijera, quedan 1, mínimo 4. La columna aviso está vacía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "quedan",
                  "resaltada": false
                },
                {
                  "nombre": "mínimo",
                  "resaltada": false
                },
                {
                  "nombre": "aviso",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lápiz"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "goma"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "regla"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tijera"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ]
              ],
              "nombre": "existencias, desde A1"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Escribe un procedimiento que ponga la palabra pedir en la columna aviso cuando quede menos del mínimo."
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
                    "value": "¿En qué celdas aparece?"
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
                    "value": "¿Por qué aquí no basta con For Each sobre la columna B?"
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
    "ensena": "for-next",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la columna antes que la fila, como en A1. Escribes "
          },
          {
            "type": "inlineCode",
            "value": "Cells(7, fila)"
          },
          {
            "type": "text",
            "value": " en lugar de "
          },
          {
            "type": "inlineCode",
            "value": "Cells(fila, 7)"
          },
          {
            "type": "text",
            "value": ":"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "La línea del If con los números cambiados: dice Cells(7, fila) en lugar de Cells(fila, 7).",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "        If ThisWorkbook.Worksheets(\"Sales\").Cells(7, fila).Value = \"pending\" Then"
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
            "value": "La macro termina sin avisos y no pinta nada. Con los números al revés recorre la fila 7, de la columna 2 a la 9: B7, C7, D7… hasta I7. Esas celdas existen, así que VBA no ve ningún error, pero ninguna dice pending."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pon primero la fila. En "
          },
          {
            "type": "inlineCode",
            "value": "Range(\"G8\")"
          },
          {
            "type": "text",
            "value": " va antes la letra, y en Cells, al contrario."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/for-next-y-cells",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El vigilante de un hotel recorre las habitaciones de la 2 a la 9. En cada una mira la cama y, si no hay nadie, apaga la lámpara. No le basta con «la siguiente cama». Con el número de la habitación encuentra las dos cosas: la cama de la 4 y la lámpara de la 4."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La ronda del vigilante. En la habitación 2 la cama está ocupada y la lámpara sigue encendida. En la 3, igual. En la 4, resaltada, la cama está vacía y la lámpara se apaga.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "habitación",
                  "resaltada": false
                },
                {
                  "nombre": "cama",
                  "resaltada": false
                },
                {
                  "nombre": "lámpara",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "ocupada"
                  },
                  {
                    "resaltada": false,
                    "valor": "encendida"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "ocupada"
                  },
                  {
                    "resaltada": false,
                    "valor": "encendida"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4"
                  },
                  {
                    "resaltada": true,
                    "valor": "vacía"
                  },
                  {
                    "resaltada": true,
                    "valor": "se apaga"
                  }
                ]
              ],
              "nombre": "la ronda"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La macro pinta, pero no despinta. Si el pedido 107 se completa, ejecutarla de nuevo no quita el amarillo. Para quitarlo a mano, selecciona A8 y elige que no tenga relleno (Inicio > Color de relleno > Sin relleno; en inglés, Home > Fill Color > No Fill). Un formato condicional sí se quita solo. La macro conviene cuando, además de pintar, hay que hacer otra cosa con cada fila."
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
            "value": "A recorrer una tabla fila por fila, mirando una columna y cambiando otra."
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
            "value": "Quieres que en Sales se vea de lejos qué pedidos están pendientes (pending). El estado está en la columna G, pero lo que quieres pintar es el número de pedido, en la A. For Each te da la celda de G, pero no te dice en qué fila estás. Con el número de la fila llegarías a las dos."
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
            "value": "Antes de escribir el código, anota el número de cada columna que vas a usar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/excel/concepts/cells-and-ranges/refer-to-cells-by-using-index-numbers",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "E3: fila 3, columna 5."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 8 vueltas, porque el 2 y el 9 también cuentan."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El 9, que pasa a ser 21. Si no, los pedidos nuevos se quedan sin revisar."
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
                    "value": "Quedan está en la columna 2, el mínimo en la 3 y el aviso en la 4:"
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
          "code": "Sub AvisarFaltas()\n    Dim fila As Long\n    For fila = 2 To 5\n        If Cells(fila, 2).Value < Cells(fila, 3).Value Then\n            Cells(fila, 4).Value = \"pedir\"\n        End If\n    Next fila\nEnd Sub",
          "language": "vba",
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
                    "value": "En D3, la goma, y en D5, la tijera. La regla no lleva aviso: 6 no es menor que 6."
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
                    "value": "Porque en cada vuelta hay que comparar con la columna C y escribir en la D de la misma fila. Con el número de fila se llega a las tres."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 2
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "For fila",
      "Next fila",
      "Cells(fila"
    ],
    "titulo": "Recorrer filas con For y Cells"
  },
  "analisis-de-datos/excel/macros-y-vba/habilitar-contenido": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Le pasas ventas-macros a una amiga en una memoria (USB). En tu computadora ya no sale la barra. ¿Le saldrá a ella? Tu amiga solo quiere leer la hoja Panel. ¿Tiene que pulsar Habilitar contenido?"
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
            "value": "Excel abre un libro con las macros apagadas. Si el libro tiene alguna, lo avisa en una barra debajo de la cinta. Hay dos barras de este tipo:"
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
                        "value": "Advertencia de seguridad"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Security Warning), en amarillo. Tiene el botón "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Habilitar contenido"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Enable Content). Al pulsarlo, las macros de ese libro funcionan. Excel recuerda tu respuesta en esa computadora y no vuelve a preguntar por ese archivo, salvo que lo cambies de carpeta."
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
                        "value": "Riesgo de seguridad"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Security Risk), en rojo. Sale cuando el archivo llegó de internet. No tiene ese botón: Excel no te deja decir que sí con un solo clic."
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
            "value": "Con cualquiera de las dos, puedes leer todas las celdas y escribir en ellas. Lo único que espera son las macros."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No las confundas con otra barra amarilla, la de Vista protegida (Protected View). Sale en archivos que llegaron de internet o por correo, tengan macros o no. Su botón es Habilitar edición (Enable Editing), y permite escribir en las celdas. Para leer no hace falta pulsarlo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de habilitar, tres preguntas: ¿sé quién hizo este libro?, ¿lo estaba esperando?, ¿sé qué hacen sus macros? Si una respuesta es no, no lo habilites."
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
                        "value": "Guarda ventas-macros y ciérralo. Ábrelo de nuevo (Archivo > Abrir; en inglés, File > Open)."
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
                        "value": "Mira debajo de la cinta. Si no sale ninguna barra, Excel ya confía en este libro: lee los pasos 3 y 4 y sigue en el 5. En Mac no hay barra: un cuadro te lo pregunta al abrir el libro."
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
                "id": "excel-barra-de-mensajes",
                "nombre": "Excel · barra de mensajes",
                "plantilla": "\"titulo\" \"cinta\" \"mensaje\" \"boton\""
              },
              "descripcion": "La ventana de ventas-macros.xlsm. Debajo de la cinta, resaltada, hay una barra que dice: Advertencia de seguridad, las macros se han deshabilitado. A su derecha está el botón Habilitar contenido.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana de Excel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas-macros.xlsm - Excel"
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
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de la barra de fórmulas",
                  "elegido": null,
                  "en": "Message Bar",
                  "es": "Barra de mensajes",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "ADVERTENCIA DE SEGURIDAD: Las macros se han deshabilitado."
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del mensaje",
                  "elegido": null,
                  "en": "Message Bar button",
                  "es": "Botón de la barra",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Habilitar contenido"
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
                        "value": "Hazte las tres preguntas. El libro es tuyo, lo esperabas, porque lo acabas de guardar, y su única macro la grabaste tú."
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
                        "value": "Pulsa Habilitar contenido. La barra desaparece."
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
                        "value": "En la hoja Panel, quita la negrita y la cursiva de A1 con sus dos botones. Haz clic en otra celda, guarda el libro y ejecuta la macro (Vista > Macros > Ver macros > FormatearTitulo > Ejecutar)."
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
        "id": "analisis-de-datos/excel/macros-y-vba/habilitar-contenido/1",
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
              "descripcion": "La hoja Panel del libro ventas-macros.xlsm. En A1 dice Ventas, en negrita y cursiva. A1 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "letra": {
                  "cursiva": [
                    "A1"
                  ],
                  "negrita": [
                    "A1"
                  ]
                },
                "lista": null,
                "pestana": "Panel",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "letra": [
                          "negrita",
                          "cursiva"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "El título vuelve a estar en negrita y cursiva: la macro funciona. Esto es lo que cambió al pulsar el botón Habilitar contenido:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Antes de pulsar Habilitar contenido se pueden leer las celdas y escribir en ellas, pero no ejecutar macros. Después se pueden hacer las tres cosas. La fila de ejecutar macros está resaltada.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "qué puedes hacer",
                      "resaltada": false
                    },
                    {
                      "nombre": "antes",
                      "resaltada": false
                    },
                    {
                      "nombre": "después",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "leer las celdas"
                      },
                      {
                        "resaltada": false,
                        "valor": "sí"
                      },
                      {
                        "resaltada": false,
                        "valor": "sí"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "escribir en ellas"
                      },
                      {
                        "resaltada": false,
                        "valor": "sí"
                      },
                      {
                        "resaltada": false,
                        "valor": "sí"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "ejecutar macros"
                      },
                      {
                        "resaltada": true,
                        "valor": "no"
                      },
                      {
                        "resaltada": true,
                        "valor": "sí"
                      }
                    ]
                  ],
                  "nombre": "ventas-macros"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Volver a abrir ventas-macros"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hoy abres cuatro libros, y en los cuatro Excel avisa de que las macros están apagadas. Decide en papel si dejarías funcionar las de cada uno, y por qué."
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
                    "value": "Libro A: lo hiciste tú. Ayer lo habilitaste y después lo cambiaste de carpeta."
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
                    "value": "Libro B: se llama premio.xlsm. Llegó en un correo de alguien que no conoces."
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
                    "value": "Libro C: es de un compañero. Solo quieres leer un total."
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
                    "value": "Libro D: es del mismo compañero. Te avisó de que lo mandaba y te contó qué hace su macro. La necesitas para tu trabajo."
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
            "value": "En el libro A, además, di por qué vuelve a salir el aviso, si ayer lo habilitaste."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "habilitar-contenido",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Habilitar porque el propio libro lo pide. Llega un correo de alguien que no conoces, con una factura. La abres y ves esto:"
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
          "descripcion": "Un libro llamado factura-pendiente.xlsm. En la hoja Factura, A1 dice: Factura protegida. Las tres celdas siguientes dicen: Para ver el importe, pulsa Habilitar edición y Habilitar contenido.",
          "hoja": {
            "columns": [
              "A"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Factura",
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
                    "tabla": null,
                    "value": "Factura protegida"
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
                    "value": "Para ver el importe,"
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
                    "value": "pulsa Habilitar edición"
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
                    "value": "y Habilitar contenido."
                  }
                ],
                "fija": false,
                "number": 4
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
              "valor": "factura-pendiente.xlsm - Excel"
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
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Inicio",
                "Insertar",
                "Fórmulas",
                "Datos"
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
              "valor": "Factura protegida"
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
              "activa": "Factura",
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
                "Factura"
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
            "value": "Las celdas de un libro se leen sin habilitar nada, así que ese mensaje miente. Quien lo escribió necesita que pulses, porque lo que quiere poner en marcha son sus macros. Es una manera conocida de robar contraseñas o borrar archivos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cierra el libro sin pulsar nada. Si crees que la factura puede ser verdadera, llama a la empresa a un teléfono que ya tengas, no al que viene en el correo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/habilitar-contenido",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tocan a la puerta: «Vengo a revisar el gas». Si llamaste tú al técnico, abres. Si no esperabas a nadie, no abres, por mucho que insista. Primero llamas a la compañía y preguntas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Al técnico que llamaste le abres la puerta. A un desconocido que no esperabas no le abres: antes preguntas a la compañía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién toca",
                  "resaltada": false
                },
                {
                  "nombre": "¿abres?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "el que llamaste"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "un desconocido"
                  },
                  {
                    "resaltada": false,
                    "valor": "no, preguntas"
                  }
                ]
              ],
              "nombre": "¿abres la puerta?"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si la barra es roja y las tres respuestas son sí, puedes desbloquear el archivo en Windows. Cierra el libro, búscalo en su carpeta, haz clic derecho sobre él y abre sus propiedades (Propiedades, Properties). En la primera pestaña (General), marca la casilla de abajo (Desbloquear, Unblock) y acepta (Aceptar, OK)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una computadora del trabajo, las macros pueden estar apagadas sin que salga ninguna barra. Si una macro tuya no funciona ahí, pregunta a quien administra las computadoras."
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
            "value": "A decidir si dejas funcionar las macros de un libro que acabas de abrir."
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
            "value": "Al día siguiente abres ventas-macros. Debajo de la cinta hay una barra amarilla, y la macro no funciona. No se rompió. Una macro puede hacer casi todo lo que haces tú en la computadora, incluso borrar archivos. Por eso Excel espera a que tú digas que sí."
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
            "value": "Un libro que insiste en que lo habilites da un motivo más para no hacerlo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/vba/enable-or-disable-macros-in-microsoft-365-files",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sí le saldrá. Excel recordó tu respuesta en tu computadora, no en la de tu amiga."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No tiene que pulsarlo. Las celdas se leen con las macros apagadas."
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
                    "value": "A: sí. Es tuyo y sabes qué hace. El aviso vuelve a salir porque el archivo cambió de carpeta."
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
                    "value": "B: no. No conoces a quien lo manda ni lo esperabas."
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
                    "value": "C: no hace falta. El total se lee sin habilitar nada."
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
                    "value": "D: sí. Sabes quién lo hizo, lo esperabas y sabes qué hace. Si la barra fuera roja, antes tendrías que desbloquear el archivo."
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
    "terminos": [
      "Habilitar contenido",
      "Advertencia de seguridad",
      "Riesgo de seguridad"
    ],
    "titulo": "Abrir un libro con macros"
  },
  "analisis-de-datos/excel/macros-y-vba/if-then-else": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué escribiría la macro si el total fuera exactamente 2000? ¿Y si la condición dijera "
          },
          {
            "type": "inlineCode",
            "value": "total > 2000"
          },
          {
            "type": "text",
            "value": "?"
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
                "value": "If"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " revisa una condición y elige qué líneas se siguen. Se escribe en varias líneas, siempre en este orden:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "If, una condición y Then significan: si se cumple, haz esto. Siguen las líneas que se hacen en ese caso. Else significa: si no se cumple, haz esto otro. Siguen las otras líneas. End If marca dónde acaba la elección.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "significa",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "If (condición) Then"
                  },
                  {
                    "resaltada": false,
                    "valor": "si se cumple…"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(unas líneas)"
                  },
                  {
                    "resaltada": false,
                    "valor": "…haz esto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Else"
                  },
                  {
                    "resaltada": false,
                    "valor": "si no…"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(otras líneas)"
                  },
                  {
                    "resaltada": false,
                    "valor": "…haz esto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "End If"
                  },
                  {
                    "resaltada": false,
                    "valor": "fin"
                  }
                ]
              ],
              "nombre": "las piezas de If"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que está después de "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "End If"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " se hace siempre."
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
                    "value": "Las condiciones usan los signos que ya conoces de las fórmulas: "
                  },
                  {
                    "type": "inlineCode",
                    "value": "="
                  },
                  {
                    "type": "text",
                    "value": ", "
                  },
                  {
                    "type": "inlineCode",
                    "value": "<>"
                  },
                  {
                    "type": "text",
                    "value": ", "
                  },
                  {
                    "type": "inlineCode",
                    "value": ">"
                  },
                  {
                    "type": "text",
                    "value": ", "
                  },
                  {
                    "type": "inlineCode",
                    "value": "<"
                  },
                  {
                    "type": "text",
                    "value": ", "
                  },
                  {
                    "type": "inlineCode",
                    "value": ">="
                  },
                  {
                    "type": "text",
                    "value": " y "
                  },
                  {
                    "type": "inlineCode",
                    "value": "<="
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
                    "value": "Entre If y Then, el signo "
                  },
                  {
                    "type": "inlineCode",
                    "value": "="
                  },
                  {
                    "type": "text",
                    "value": " no da ningún valor: pregunta si los dos lados son iguales. "
                  },
                  {
                    "type": "inlineCode",
                    "value": "If Range(\"A1\").Value = \"sí\" Then"
                  },
                  {
                    "type": "text",
                    "value": " se lee «si A1 dice sí, entonces», y A1 no cambia."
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
                    "value": "Else (si no) y sus líneas se pueden quitar. Entonces, si la condición no se cumple, no se hace nada."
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
            "value": "No es la función IF. La función da un valor, en su celda. El If de VBA elige entre líneas de código, y esas líneas pueden escribir en varias celdas, cambiar un formato o cualquier otra cosa."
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
                        "value": "En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Debajo del último End Sub, escribe:"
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
              "code": "Sub EscribirMeta()\n    Dim total As Double\n    total = ThisWorkbook.Worksheets(\"Panel\").Range(\"B3\").Value\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"A5\").Value = \"Meta\"\n    If total >= 2000 Then\n        ThisWorkbook.Worksheets(\"Panel\").Range(\"B5\").Value = \"cumplida\"\n    Else\n        ThisWorkbook.Worksheets(\"Panel\").Range(\"B5\").Value = \"por cumplir\"\n    End If\nEnd Sub",
              "language": "vba",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La macro lee en B3 el total que dejó la macro anterior, la del valor medio, y lo guarda en una variable. Después compara. Si cambian las ventas, ejecuta antes la del valor medio, porque B3 no se actualiza sola. Las líneas de dentro del If llevan una sangría más, es decir, más espacios al principio, para ver cuáles dependen de él."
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
                        "value": "Con el cursor dentro, pulsa F5. En la hoja Panel, haz clic en B5."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/macros-y-vba/if-then-else/1",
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
              "descripcion": "La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. B5 está seleccionada.",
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
                "pestana": "Panel",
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
                        "selected": false,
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
                        "value": "Total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                        "value": "Valor medio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "262.5"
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
                        "value": "Meta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": true,
                        "tabla": null,
                        "value": "cumplida"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "B5",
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "valor": "B5"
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
                  "valor": "cumplida"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "2100 es mayor que 2000, así que se siguió la línea de «cumplida» y se saltó la de «por cumplir». La línea que escribe Meta está antes del If, y se hace en los dos casos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Prueba ahora el otro camino. En el código cambia 2000 por 2500 y ejecuta otra vez: B5 dice «por cumplir». Vuelve a escribir 2000, ejecuta de nuevo y guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comparar el total con la meta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda calcula el costo de un envío. El peso del paquete, en kilos, está en B1. Contesta en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Sub CalcularEnvio()\n    Dim peso As Double\n    Dim costo As Double\n    peso = Range(\"B1\").Value\n    If peso > 5 Then\n        costo = 12\n    Else\n        costo = 7\n    End If\n    Range(\"B2\").Value = costo\n    Range(\"B3\").Value = costo + 1\nEnd Sub",
          "language": "vba",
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
                    "value": "¿Qué dicen B2 y B3 con un peso de 5? ¿Y con uno de 8?"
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
                    "value": "Alguien mueve la línea de B3 dentro del Else, debajo de "
                  },
                  {
                    "type": "inlineCode",
                    "value": "costo = 7"
                  },
                  {
                    "type": "text",
                    "value": ". Antes de ejecutar, B3 está vacía. ¿Qué hay en ella después, con un peso de 8?"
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
                    "value": "Escribe un If sin Else: si A1 dice vidrio, B4 debe decir frágil."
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
          "descripcion": "B1 es el peso en kilos. B2 es el costo. B3 es el costo más 1, por la caja.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "qué es",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "peso, en kilos"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "costo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "costo + 1, por la caja"
                  }
                ]
              ],
              "nombre": "las celdas"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "if-vba",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar End If. Escribes las líneas del If y pasas directo a End Sub:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "El final de un procedimiento. Hay una línea If total >= 2000 Then y otra que escribe cumplida en B5. Después viene End Sub, sin End If.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "    If total >= 2000 Then",
                "        ThisWorkbook.Worksheets(\"Panel\").Range(\"B5\").Value = \"cumplida\"",
                "End Sub"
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
            "value": "Al ejecutar sale este aviso:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-aviso",
            "nombre": "Excel · aviso",
            "plantilla": "\"titulo\" \"mensaje\" \"botones\""
          },
          "descripcion": "Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación, bloque If sin End If. Abajo están los botones Aceptar y Ayuda.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del aviso",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones"
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del aviso",
              "elegido": null,
              "en": "Message",
              "es": "Mensaje",
              "id": "mensaje",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Error de compilación: Bloque If sin End If"
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del aviso",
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
                "Aceptar",
                "Ayuda"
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
            "value": "Sin End If, VBA no sabe qué líneas dependen de la condición y cuáles se hacen siempre. Pulsa Aceptar y escribe End If donde termina la elección, antes de End Sub."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/if-then-else",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la entrada del metro acercas la tarjeta. Si tiene saldo, la puerta se abre. Si no, se enciende una luz roja. Pasa una cosa o la otra, nunca las dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un árbol con una pregunta arriba, ¿la tarjeta tiene saldo?, y dos ramas. Si la respuesta es sí, se abre la puerta. Si es no, se enciende la luz roja.",
          "pasos": [],
          "raices": [
            {
              "hijos": [
                {
                  "hijos": [],
                  "rotulo": "Sí: se abre la puerta"
                },
                {
                  "hijos": [],
                  "rotulo": "No: luz roja"
                }
              ],
              "rotulo": "¿La tarjeta tiene saldo?"
            }
          ],
          "relaciones": [
            "¿La tarjeta tiene saldo? agrupa a Sí: se abre la puerta",
            "¿La tarjeta tiene saldo? agrupa a No: luz roja"
          ],
          "tipo": "arbol"
        },
        "tipo": "diagrama"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A hacer que una macro siga unas líneas u otras según un dato."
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
            "value": "La meta de ventas es 2000. En Panel quieres leer «cumplida» o «por cumplir», según el total. Una macro que siempre hace lo mismo no puede contestar eso: tiene que mirar el total y elegir."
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
            "value": "Al escribir If, escribe enseguida su End If y rellena después lo de en medio."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/language/reference/user-interface-help/ifthenelse-statement",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/variables",
      "analisis-de-datos/excel/funciones-logicas/if",
      "analisis-de-datos/excel/formulas-y-operadores/comparaciones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con "
          },
          {
            "type": "inlineCode",
            "value": ">="
          },
          {
            "type": "text",
            "value": " escribe «cumplida», porque 2000 es igual a 2000. Con "
          },
          {
            "type": "inlineCode",
            "value": ">"
          },
          {
            "type": "text",
            "value": " escribe «por cumplir», porque 2000 no es mayor que 2000."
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
                    "value": "Con 5: B2 dice 7 y B3, 8, porque 5 no es mayor que 5. Con 8: B2 dice 12 y B3, 13."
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
                    "value": "Sigue vacía. Con 8 se hacen las líneas de arriba del Else, y esa ya no está ahí."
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
                    "value": "Los textos van entre comillas:"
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
          "code": "If Range(\"A1\").Value = \"vidrio\" Then\n    Range(\"B4\").Value = \"frágil\"\nEnd If",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "End If"
    ],
    "titulo": "Decidir con If"
  },
  "analisis-de-datos/excel/macros-y-vba/objetos-rangos-y-variables": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Lee esta línea. ¿Qué celda cambia, y con qué contenido? ¿Importa qué hoja esté delante?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "ThisWorkbook.Worksheets(\"Panel\").Range(\"C3\").Value = ThisWorkbook.Worksheets(\"Panel\").Range(\"B3\").Value",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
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
                    "type": "text",
                    "value": "Un objeto (object) es cada cosa de Excel que el código puede nombrar: un libro, una hoja, un rango, el tipo de letra de una celda. Unos están dentro de otros, como la puerta en la casa."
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
                    "value": "Una "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "propiedad de un objeto"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (property) es un dato suyo que se puede leer o cambiar: el contenido de una celda, la negrita de un tipo de letra."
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
            "value": "En VBA se escriben de fuera hacia dentro, unidos por puntos. La propiedad va al final:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las cuatro piezas de una dirección completa. ThisWorkbook es el libro que contiene el código. .Worksheets(\"Panel\") es su hoja Panel. .Range(\"B3\") es la celda B3 de esa hoja. .Value es el contenido de esa celda.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "significa",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ThisWorkbook"
                  },
                  {
                    "resaltada": false,
                    "valor": "este libro"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Worksheets(\"Panel\")"
                  },
                  {
                    "resaltada": false,
                    "valor": "hoja Panel"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Range(\"B3\")"
                  },
                  {
                    "resaltada": false,
                    "valor": "celda B3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ".Value"
                  },
                  {
                    "resaltada": false,
                    "valor": "contenido"
                  }
                ]
              ],
              "nombre": "una dirección completa"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "ThisWorkbook es siempre el libro donde está escrito el código, aunque haya otro libro delante. Sin las dos primeras piezas, "
          },
          {
            "type": "inlineCode",
            "value": "Range(\"B3\")"
          },
          {
            "type": "text",
            "value": " es la celda B3 de la hoja que esté delante."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una línea que da un valor, cambia lo que está a la izquierda del signo igual. Lo de la derecha se lee y se queda como estaba."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Después de un punto también puede ir una acción, como la de seleccionar (Select), que viste en la macro grabada. En la ayuda de Excel, a esas acciones las llaman métodos (methods)."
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
                "value": "Hasta ahora el 2100 de Panel lo escribiste tú. Esta macro lo calcula con los importes de Sales y lo copia en Panel."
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
                        "value": "En ventas-macros, borra el 2100 de B3 de Panel. Después haz clic en la pestaña Sales, para que Panel no esté delante."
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
                        "value": "Abre el editor (Alt+F11) y haz doble clic en Módulo2. Borra el procedimiento que hay, de Sub a End Sub: ya no hace falta, y con otra hoja delante estropearía datos. En su lugar escribe:"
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
              "code": "Sub CopiarTotal()\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"B3\").Value = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets(\"Sales\").Range(\"I2:I9\"))\nEnd Sub",
              "language": "vba",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La línea del medio es una sola, aunque aquí se vea partida. Tiene dos lados:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "A la izquierda del signo igual está el contenido de B3, en la hoja Panel. A la derecha, la suma de I2:I9, en la hoja Sales.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "lado",
                      "resaltada": false
                    },
                    {
                      "nombre": "qué dice",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "izquierda"
                      },
                      {
                        "resaltada": false,
                        "valor": "B3, en Panel"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "derecha"
                      },
                      {
                        "resaltada": false,
                        "valor": "suma de I2:I9, en Sales"
                      }
                    ]
                  ],
                  "nombre": "la línea del medio"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La función SUM también se escribe con su dirección:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Application es Excel. .WorksheetFunction son sus funciones. .Sum es SUM, la suma, y entre los paréntesis va lo que se suma.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "código",
                      "resaltada": false
                    },
                    {
                      "nombre": "qué es",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "Application"
                      },
                      {
                        "resaltada": false,
                        "valor": "Excel"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": ".WorksheetFunction"
                      },
                      {
                        "resaltada": false,
                        "valor": "sus funciones"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": ".Sum( )"
                      },
                      {
                        "resaltada": false,
                        "valor": "SUM, la suma"
                      }
                    ]
                  ],
                  "nombre": "SUM desde una macro"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En VBA los nombres de las funciones van siempre en inglés, aunque tu Excel esté en español. Entre los paréntesis va el rango que se suma, también con su dirección completa."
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
                        "value": "Con el cursor dentro de CopiarTotal, pulsa F5. Vuelve a Excel y haz clic en la pestaña Panel."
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
        "id": "analisis-de-datos/excel/macros-y-vba/objetos-rangos-y-variables/1",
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
              "descripcion": "La hoja Panel. A3 dice Total y B3 tiene 2100. B3 está seleccionada, y la barra de fórmulas muestra 2100, sin fórmula.",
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
                "pestana": "Panel",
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
                        "selected": false,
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
                        "value": "Total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": true,
                        "tabla": null,
                        "value": "2100"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "B3",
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "valor": "B3"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "2100"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "La macro escribió en Panel aunque delante estaba Sales, donde no cambió nada. Mira la barra de fórmulas: hay un número, no una fórmula. La macro sumó una vez y dejó el resultado. Si cambia un importe, hay que ejecutarla de nuevo. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Copiar total"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El libro de una tienda tiene dos hojas: Caja, vacía, y Ventas. En Ventas, C2:C5 tiene 20, 35, 15 y 30. El código está en ese mismo libro. Contesta en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna C de la hoja Ventas. C1 dice importe. C2 tiene 20; C3, 35; C4, 15 y C5, 30.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "contenido",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  },
                  {
                    "resaltada": false,
                    "valor": "importe"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C4"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C5"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "Ventas, la columna C"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué celda cambia esta línea, y qué número deja?"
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
          "code": "ThisWorkbook.Worksheets(\"Caja\").Range(\"B1\").Value = Application.WorksheetFunction.Max(ThisWorkbook.Worksheets(\"Ventas\").Range(\"C2:C5\"))",
          "language": "vba",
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
                    "value": "Con Ventas delante ejecutan "
                  },
                  {
                    "type": "inlineCode",
                    "value": "Range(\"C1\").Value = 0"
                  },
                  {
                    "type": "text",
                    "value": ". ¿Qué se pierde? Escribe la línea para que ese 0 vaya siempre a la hoja Caja."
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
                    "value": "Escribe una línea que copie en B2 de Caja el contenido de C5 de Ventas."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 2
        },
        "tipo": "lista"
      }
    ],
    "ensena": "objeto-y-propiedad",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el nombre de una hoja que no existe. El libro se llama ventas-macros, así que escribes "
          },
          {
            "type": "inlineCode",
            "value": "Worksheets(\"Ventas\")"
          },
          {
            "type": "text",
            "value": ". El editor no protesta, pero al ejecutar sale esto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-aviso",
            "nombre": "Excel · aviso",
            "plantilla": "\"titulo\" \"mensaje\" \"botones\""
          },
          "descripcion": "Un aviso de Microsoft Visual Basic. Dice: Se ha producido el error 9 en tiempo de ejecución, subíndice fuera del intervalo. Tiene cuatro botones: Continuar, que está apagado, Finalizar, Depurar y Ayuda.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del aviso",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic"
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del aviso",
              "elegido": null,
              "en": "Message",
              "es": "Mensaje",
              "id": "mensaje",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Se ha producido el error '9' en tiempo de ejecución: Subíndice fuera del intervalo"
            },
            {
              "activa": null,
              "apagados": [
                "Continuar"
              ],
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del aviso",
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
                "Continuar",
                "Finalizar",
                "Depurar",
                "Ayuda"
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
            "value": "«En tiempo de ejecución» quiere decir que el código está bien escrito, pero algo falló al hacerlo. El subíndice es lo que va entre los paréntesis de Worksheets, y «fuera del intervalo» significa que ninguna hoja se llama así. La hoja se llama Sales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsa Depurar (Debug). El editor marca en amarillo la línea que falló:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "El módulo Módulo2 con el procedimiento CopiarTotal. La línea del medio está marcada. En ella dice Worksheets(\"Ventas\") en lugar de Worksheets(\"Sales\").",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": "    ThisWorkbook.Worksheets(\"Panel\").Range(\"B3\").Value = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets(\"Ventas\").Range(\"I2:I9\"))",
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Sub CopiarTotal()",
                "    ThisWorkbook.Worksheets(\"Panel\").Range(\"B3\").Value = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets(\"Ventas\").Range(\"I2:I9\"))",
                "End Sub"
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
            "value": "Sal de esa pausa (Ejecutar > Restablecer; en inglés, Run > Reset). Copia el nombre tal como está en la pestaña, con sus espacios, y ejecuta otra vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/objetos-rangos-y-variables",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "«Pinta la puerta de rojo», te dicen por teléfono. ¿Qué puerta? Pintarías la que tienes delante. «Pinta de rojo la puerta de la casa 5 de la calle Luna» no deja dudas, estés en la calle que estés."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro cajas, una dentro de otra. Dentro de la calle Luna está la casa 5. Dentro de la casa está la puerta. Dentro de la puerta está su color, que es rojo.",
          "pasos": [],
          "raices": [
            {
              "hijos": [
                {
                  "hijos": [
                    {
                      "hijos": [
                        {
                          "hijos": [],
                          "rotulo": "color: rojo"
                        }
                      ],
                      "rotulo": "puerta"
                    }
                  ],
                  "rotulo": "casa 5"
                }
              ],
              "rotulo": "calle Luna"
            }
          ],
          "relaciones": [
            "calle Luna contiene casa 5",
            "casa 5 contiene puerta",
            "puerta contiene color: rojo"
          ],
          "tipo": "contenedor"
        },
        "tipo": "diagrama"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A decirle a una macro en qué libro, en qué hoja y en qué celda debe trabajar."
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
            "value": "EscribirIndicador escribe en la hoja que esté delante. Si un día la ejecutas con Sales delante, escribe Total y 2100 en la fila 3 de Sales, encima del número y la fecha del pedido 102, y no se puede deshacer. La macro debería escribir en Panel, estés donde estés."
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
            "value": "Si una línea no dice la hoja, pregúntate cuál estará delante el día que se ejecute."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/understanding-objects-properties-methods-and-events",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/editor-vba-y-procedimientos",
      "analisis-de-datos/excel/agregaciones/sum"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambia C3 de Panel, que recibe el contenido de B3, 2100. B3 está a la derecha del signo igual: solo se lee."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No importa. Las dos direcciones están completas."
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
                    "value": "B1 de Caja recibe 35, el mayor de los cuatro."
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
                    "value": "El título importe, porque la hoja que está delante es Ventas. La línea correcta es:"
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
          "code": "ThisWorkbook.Worksheets(\"Caja\").Range(\"C1\").Value = 0",
          "language": "vba",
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
                    "value": "Caja va a la izquierda, porque es lo que cambia. Quedará un 30:"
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
          "code": "ThisWorkbook.Worksheets(\"Caja\").Range(\"B2\").Value = ThisWorkbook.Worksheets(\"Ventas\").Range(\"C5\").Value",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "propiedad de un objeto",
      "propiedades de un objeto",
      "ThisWorkbook",
      "Worksheets"
    ],
    "titulo": "Objetos y propiedades"
  },
  "analisis-de-datos/excel/macros-y-vba/userform": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alguien abre la ventana y pulsa Guardar sin escribir nada. ¿Qué queda en B8? ¿Con qué pieza de VBA, que ya conoces, lo evitarías?"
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
                "value": "UserForm"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una ventana que diseñas tú y que se guarda en el libro, junto a los módulos. Encima se colocan controles (controls), las piezas con las que trabaja quien lo usa:"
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
                    "value": "Etiqueta (Label): un texto que solo se lee."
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
                    "value": "Cuadro de texto (TextBox): un hueco para escribir."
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
                    "value": "Botón de comando (CommandButton): se pulsa. El clic es un evento, y pone en marcha el código que le escribas."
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
            "value": "La etiqueta y el botón tienen dos nombres, y conviene no confundirlos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El botón tiene dos propiedades con nombre. (Name) es el que usa el código. Caption es el que leen las personas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "propiedad",
                  "resaltada": false
                },
                {
                  "nombre": "quién lo usa",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "(Name)"
                  },
                  {
                    "resaltada": false,
                    "valor": "el código"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Caption"
                  },
                  {
                    "resaltada": false,
                    "valor": "las personas"
                  }
                ]
              ],
              "nombre": "los dos nombres del botón"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al crear el botón, los dos dicen lo mismo: CommandButton1. El cuadro de texto solo tiene (Name), porque no lleva nada escrito."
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
                "value": "Necesitas Excel para Windows. En Mac puedes usar un UserForm que ya esté en el libro, pero no diseñarlo: en ese caso, sigue el ejemplo con las figuras."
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
                        "value": "En ventas-macros, abre el editor (Alt+F11). En el menú Insertar (Insert), elige UserForm. Aparece una ventana vacía, UserForm1, y al lado un cuadro pequeño, el Cuadro de herramientas (Toolbox)."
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
                        "value": "En el Cuadro de herramientas, haz clic en la etiqueta, el botón con una A. Después haz clic arriba, dentro de la ventana vacía. Repite con el cuadro de texto, debajo de la etiqueta, y con el botón de comando, debajo de los dos. Si dejas el mouse quieto sobre cada botón, sale su nombre."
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
                        "value": "Pulsa F4 para ver la ventana Propiedades (Properties). Haz clic en el botón que acabas de colocar. En Propiedades, busca Caption, borra lo que dice y escribe Guardar."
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
                "id": "excel-disenador-de-formularios",
                "nombre": "Excel · diseño de un UserForm",
                "plantilla": "\"titulo\" \"formulario\" \"herramientas\" \"elegido\" \"propiedades\""
              },
              "descripcion": "El UserForm1 en el editor. Encima tiene tres controles: una etiqueta que dice Label1, un cuadro de texto y un botón que ya dice Guardar y que está elegido. En la ventana Propiedades, (Name) dice CommandButton1 y Caption, resaltada, dice Guardar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana del formulario",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "UserForm1 (UserForm)"
                },
                {
                  "activa": null,
                  "area": "formulario",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": "Guardar",
                  "en": "Form",
                  "es": "Formulario",
                  "id": "formulario",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Label1",
                    "(cuadro de texto)",
                    "Guardar"
                  ]
                },
                {
                  "activa": null,
                  "area": "herramientas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en una ventana pequeña junto al formulario",
                  "elegido": null,
                  "en": "Toolbox",
                  "es": "Cuadro de herramientas",
                  "id": "herramientas",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Etiqueta",
                    "Cuadro de texto",
                    "Botón de comando"
                  ]
                },
                {
                  "activa": null,
                  "area": "elegido",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la ventana, encima de las propiedades",
                  "elegido": null,
                  "en": "Properties window title",
                  "es": "Título de la ventana Propiedades",
                  "id": "elegido",
                  "prefijo": "Propiedades:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "CommandButton1"
                },
                {
                  "activa": null,
                  "area": "propiedades",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": "Caption: Guardar",
                  "en": "Properties window",
                  "es": "Ventana Propiedades",
                  "id": "propiedades",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "(Name): CommandButton1",
                    "Caption: Guardar"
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
                        "value": "Haz lo mismo con la etiqueta: su Caption será ¿Quién revisó las ventas? Si no cabe, ensancha la etiqueta arrastrando su borde."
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
                        "value": "Haz doble clic en el botón Guardar. El editor escribe la primera línea y la última del procedimiento de su clic. Completa las de en medio:"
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
              "code": "Private Sub CommandButton1_Click()\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"A8\").Value = \"Revisado por\"\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"B8\").Value = TextBox1.Value\n    Unload Me\nEnd Sub",
              "language": "vba",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "inlineCode",
                "value": "TextBox1.Value"
              },
              {
                "type": "text",
                "value": " es lo que la persona escribió. Si borraste un control y pusiste otro, su número puede ser distinto: usa el nombre que veas en (Name). "
              },
              {
                "type": "inlineCode",
                "value": "Unload Me"
              },
              {
                "type": "text",
                "value": " cierra la ventana: Me quiere decir «esta»."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-editor-de-vba",
                "nombre": "Excel · Editor de Visual Basic",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
              },
              "descripcion": "Dos líneas de código que se escriben en lugares distintos: Unload Me, que cierra la ventana, y UserForm1.Show, que la abre.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Menu Bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Edición",
                    "Ver",
                    "Insertar",
                    "Depuración",
                    "Ejecutar"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del menú, al pulsarlo",
                  "elegido": null,
                  "en": "Menu list",
                  "es": "Lista del menú",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "proyecto",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Project Explorer",
                  "es": "Explorador de proyectos",
                  "id": "proyecto",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "ventana",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código",
                  "elegido": null,
                  "en": "Code window title",
                  "es": "Título de la ventana de código",
                  "id": "ventana",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "objeto",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la izquierda",
                  "elegido": null,
                  "en": "Object box",
                  "es": "Cuadro Objeto",
                  "id": "objeto",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "procedimiento",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del código, a la derecha",
                  "elegido": null,
                  "en": "Procedure box",
                  "es": "Cuadro Procedimiento",
                  "id": "procedimiento",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "codigo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la ventana",
                  "elegido": null,
                  "en": "Code window",
                  "es": "Ventana de código",
                  "id": "codigo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "    Unload Me",
                    "    UserForm1.Show"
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
                        "value": "Falta la macro que abre la ventana. Haz doble clic en Módulo2 y, debajo del último End Sub, escribe:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 6
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "code": "Sub PedirRevision()\n    UserForm1.Show\nEnd Sub",
              "language": "vba",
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
                        "value": "Vuelve a Excel y ejecuta la macro nueva (Vista > Macros > Ver macros > PedirRevision > Ejecutar). Escribe Ana en la ventana:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 7
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-formulario",
                "nombre": "Excel · formulario",
                "plantilla": "\"titulo\" \"etiqueta\" \"cuadro\" \"boton\""
              },
              "descripcion": "La ventana UserForm1 abierta. Pregunta: ¿Quién revisó las ventas? En el cuadro de texto, resaltado, dice Ana. Debajo está el botón Guardar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del formulario",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "UserForm1"
                },
                {
                  "activa": null,
                  "area": "etiqueta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Label",
                  "es": "Etiqueta",
                  "id": "etiqueta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "¿Quién revisó las ventas?"
                },
                {
                  "activa": null,
                  "area": "cuadro",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la etiqueta",
                  "elegido": null,
                  "en": "Text box",
                  "es": "Cuadro de texto",
                  "id": "cuadro-de-texto",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Ana"
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del cuadro de texto",
                  "elegido": null,
                  "en": "Command button",
                  "es": "Botón de comando",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Guardar"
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
                        "value": "Pulsa Guardar y haz clic en B8."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 8
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/macros-y-vba/userform/1",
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
              "descripcion": "La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. Completados, 6. Abierto, 2/16/2026 9:05. Revisado por, Ana. B8 está seleccionada.",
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
                "pestana": "Panel",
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
                        "selected": false,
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
                        "value": "Total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                        "value": "Valor medio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "262.5"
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
                        "value": "Meta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "cumplida"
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
                        "value": "Completados"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "Abierto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2/16/2026 9:05"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "Revisado por"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": true,
                        "tabla": null,
                        "value": "Ana"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "B8",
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "valor": "B8"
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
                  "valor": "Ana"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "La ventana se cerró y el nombre está en B8. Quien revisó no tuvo que buscar la celda ni pudo equivocarse de fila. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Pedir el nombre de quien revisa"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un museo quiere anotar cada grupo que llega: el nombre de la escuela y cuántos niños vienen. Contesta en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la hoja Visitas, B1 es para la escuela y B2, para los niños. El cuadro de texto de la escuela se llama TextBox1 y el de los niños, TextBox2: los dos empiezan vacíos. El botón se llama CommandButton1 y dirá Anotar.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "dato",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "la escuela"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "los niños"
                  }
                ]
              ],
              "nombre": "la hoja Visitas"
            },
            {
              "columnas": [
                {
                  "nombre": "pieza",
                  "resaltada": false
                },
                {
                  "nombre": "(Name)",
                  "resaltada": false
                },
                {
                  "nombre": "dirá",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "escuela"
                  },
                  {
                    "resaltada": false,
                    "valor": "TextBox1"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "niños"
                  },
                  {
                    "resaltada": false,
                    "valor": "TextBox2"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "botón"
                  },
                  {
                    "resaltada": false,
                    "valor": "CommandButton1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Anotar"
                  }
                ]
              ],
              "nombre": "las piezas con nombre"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En la tabla de las piezas faltan los controles que hacen las preguntas. ¿Cuáles son, y cuántos hacen falta?"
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
                    "value": "Escribe el código del clic del botón, que también debe cerrar la ventana."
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
                    "value": "El botón debe decir Anotar. ¿En qué propiedad lo escribes?"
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
                    "value": "Una maestra rellena la ventana y pulsa el botón. Después lo hace otra. ¿Qué dice la hoja al final?"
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
          "descripcion": "La primera maestra escribe Escuela Sol y 24. La segunda escribe Escuela Luna y 30.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "orden",
                  "resaltada": false
                },
                {
                  "nombre": "escuela",
                  "resaltada": false
                },
                {
                  "nombre": "niños",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1ª"
                  },
                  {
                    "resaltada": false,
                    "valor": "Escuela Sol"
                  },
                  {
                    "resaltada": false,
                    "valor": "24"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2ª"
                  },
                  {
                    "resaltada": false,
                    "valor": "Escuela Luna"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "las dos maestras"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "userform",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir Guardar en (Name) y no en Caption. El botón sigue diciendo CommandButton1. Y si ya habías escrito el código de su clic, al pulsarlo no pasa nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-disenador-de-formularios",
            "nombre": "Excel · diseño de un UserForm",
            "plantilla": "\"titulo\" \"formulario\" \"herramientas\" \"elegido\" \"propiedades\""
          },
          "descripcion": "El UserForm1 en el editor. El botón todavía dice CommandButton1. En la ventana Propiedades, (Name), resaltada, dice Guardar y Caption dice CommandButton1.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana del formulario",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "UserForm1 (UserForm)"
            },
            {
              "activa": null,
              "area": "formulario",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro de la ventana",
              "elegido": "CommandButton1",
              "en": "Form",
              "es": "Formulario",
              "id": "formulario",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "¿Quién revisó las ventas?",
                "(cuadro de texto)",
                "CommandButton1"
              ]
            },
            {
              "activa": null,
              "area": "herramientas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en una ventana pequeña junto al formulario",
              "elegido": null,
              "en": "Toolbox",
              "es": "Cuadro de herramientas",
              "id": "herramientas",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Etiqueta",
                "Cuadro de texto",
                "Botón de comando"
              ]
            },
            {
              "activa": null,
              "area": "elegido",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana, encima de las propiedades",
              "elegido": null,
              "en": "Properties window title",
              "es": "Título de la ventana Propiedades",
              "id": "elegido",
              "prefijo": "Propiedades:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Guardar"
            },
            {
              "activa": null,
              "area": "propiedades",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": "(Name): Guardar",
              "en": "Properties window",
              "es": "Ventana Propiedades",
              "id": "propiedades",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "(Name): Guardar",
                "Caption: CommandButton1"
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
            "value": "El nombre del código del clic se forma con el nombre del botón, un guion bajo y la palabra clic en inglés (Click). Al cambiar (Name), ese procedimiento se quedó sin botón:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El botón se llama ahora Guardar, así que Excel busca un procedimiento llamado Guardar_Click. Tu código se llama CommandButton1_Click, y no lo encuentra.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "el botón"
                  },
                  {
                    "resaltada": false,
                    "valor": "Guardar"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Excel busca"
                  },
                  {
                    "resaltada": false,
                    "valor": "Guardar_Click"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tu código"
                  },
                  {
                    "resaltada": false,
                    "valor": "CommandButton1_Click"
                  }
                ]
              ],
              "nombre": "el clic que no se oye"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En (Name) vuelve a escribir CommandButton1, y escribe Guardar en Caption."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/userform",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la recepción de un hospital no te dejan escribir en el libro de visitas. Te dan un papel con un renglón: «Nombre». Lo rellenas y lo entregas. La persona de recepción copia el dato en la línea correcta y tira el papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las piezas de la recepción y las de una ventana de Excel. La pregunta impresa es la etiqueta. El renglón vacío es el cuadro de texto. Entregar el papel es pulsar el botón.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "en papel",
                  "resaltada": false
                },
                {
                  "nombre": "en la ventana",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "pregunta impresa"
                  },
                  {
                    "resaltada": false,
                    "valor": "etiqueta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "renglón vacío"
                  },
                  {
                    "resaltada": false,
                    "valor": "cuadro de texto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "entregar el papel"
                  },
                  {
                    "resaltada": false,
                    "valor": "pulsar el botón"
                  }
                ]
              ],
              "nombre": "en la recepción"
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
            "value": "A hacer una ventana que pide un dato y lo escribe en la celda que le toca."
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
            "value": "Cada semana, quien revisa las ventas debe escribir su nombre en B8 de Panel. Unos lo escriben en B7, otros en A8, y alguien borró el total sin querer. Sería más fácil contestar una pregunta en una ventana, sin tocar la hoja."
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
            "value": "Pide en la ventana solo lo que Excel no pueda averiguar por su cuenta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/excel/concepts/controls-dialogboxes-forms/create-a-user-form",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/eventos-y-formularios"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Queda vacía, y el nombre que había se pierde: la macro escribe el contenido del cuadro, que no tiene nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con un If: escribir en B8 solo si "
          },
          {
            "type": "inlineCode",
            "value": "TextBox1.Value"
          },
          {
            "type": "text",
            "value": " es distinto de un texto vacío, "
          },
          {
            "type": "inlineCode",
            "value": "\"\""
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
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "Un If que comprueba que TextBox1.Value es distinto de un texto vacío antes de escribirlo en B8.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "UserForm1 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "    If TextBox1.Value <> \"\" Then",
                "        ThisWorkbook.Worksheets(\"Panel\").Range(\"B8\").Value = TextBox1.Value",
                "    End If"
              ]
            }
          ]
        },
        "tipo": "interfaz"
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
                    "value": "Las etiquetas. Hacen falta dos: una pregunta por la escuela y la otra, por los niños."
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
                    "value": "El código del clic:"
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
          "code": "Private Sub CommandButton1_Click()\n    ThisWorkbook.Worksheets(\"Visitas\").Range(\"B1\").Value = TextBox1.Value\n    ThisWorkbook.Worksheets(\"Visitas\").Range(\"B2\").Value = TextBox2.Value\n    Unload Me\nEnd Sub",
          "language": "vba",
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
                    "value": "En Caption. (Name) se queda como está, para que el código siga funcionando."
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
                    "value": "Escuela Luna en B1 y 30 en B2. Los datos de la primera se perdieron, porque se escribe siempre en las mismas celdas. Para guardar todas las visitas haría falta una fila nueva cada vez."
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
      "UserForm",
      "UserForm1",
      "TextBox1",
      "CommandButton1",
      "Caption"
    ],
    "titulo": "Un formulario propio con UserForm"
  },
  "analisis-de-datos/excel/macros-y-vba/variables": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las líneas Dim de precio y copia ya están escritas más arriba. ¿Cuánto vale copia después de estas tres líneas?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "    precio = 5\n    copia = precio\n    precio = 7",
          "language": "vba",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora, con celdas: A1 tiene un 5 y B1, la fórmula "
          },
          {
            "type": "inlineCode",
            "value": "=A1"
          },
          {
            "type": "text",
            "value": ". Escribes 7 en A1. ¿Qué muestra B1?"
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
            "value": "Una variable (variable) es un nombre que guarda un valor mientras se ejecuta el procedimiento. Al llegar a End Sub, el valor se olvida."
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
                        "value": "Dim"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " crea la variable, y As dice qué va a guardar. "
                  },
                  {
                    "type": "inlineCode",
                    "value": "Dim total As Double"
                  },
                  {
                    "type": "text",
                    "value": " crea una que se llama total y guarda un número, con decimales o sin ellos. Con "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "As Long"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " guarda un número entero. Con As String, un texto."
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
                    "value": "El signo igual guarda un valor en ella: "
                  },
                  {
                    "type": "inlineCode",
                    "value": "total = 2100"
                  },
                  {
                    "type": "text",
                    "value": ". Si guardas otro, sustituye al anterior."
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
                    "value": "Su nombre va sin comillas. En el código, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "total"
                  },
                  {
                    "type": "text",
                    "value": " es el valor guardado, 2100; "
                  },
                  {
                    "type": "inlineCode",
                    "value": "\"total\""
                  },
                  {
                    "type": "text",
                    "value": " sería solo esa palabra."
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
                    "value": "Una variable no es una fórmula. Guarda el valor de ese momento y no cambia aunque después cambie la celda de donde salió."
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
            "children": [
              {
                "type": "text",
                "value": "Option Explicit"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una línea que se escribe arriba del todo en el módulo. Con ella, VBA solo acepta las variables creadas con Dim. Si te equivocas en una letra, te avisa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "Un módulo. Arriba del todo está la línea Option Explicit. Debajo, entre Sub Ejemplo() y End Sub, están Dim total As Double, Dim nombre As String y total = 2100.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": null,
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Option Explicit",
                " ",
                "Sub Ejemplo()",
                "    Dim total As Double",
                "    Dim nombre As String",
                "    total = 2100",
                "End Sub"
              ]
            }
          ]
        },
        "tipo": "interfaz"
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
                        "value": "En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Haz clic delante de la primera línea, escribe Option Explicit y pulsa Entrar. Si el módulo ya empieza con esa línea, no la repitas."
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
                        "value": "Ve al final del módulo y, debajo del último End Sub, escribe:"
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
              "code": "Sub EscribirValorMedio()\n    Dim total As Double\n    Dim pedidos As Long\n    total = Application.WorksheetFunction.Sum(ThisWorkbook.Worksheets(\"Sales\").Range(\"I2:I9\"))\n    pedidos = Application.WorksheetFunction.CountA(ThisWorkbook.Worksheets(\"Sales\").Range(\"A2:A9\"))\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"B3\").Value = total\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"A4\").Value = \"Valor medio\"\n    ThisWorkbook.Worksheets(\"Panel\").Range(\"B4\").Value = total / pedidos\nEnd Sub",
              "language": "vba",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la línea de los pedidos está la función COUNTA ("
              },
              {
                "type": "inlineCode",
                "value": "CountA"
              },
              {
                "type": "text",
                "value": "), que cuenta las celdas con algo escrito. En la columna A de Sales hay un número por pedido."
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
                        "value": "Con el cursor dentro, pulsa F5. En la hoja Panel, haz clic en B4. Si algún rótulo sale cortado, ensancha la columna A: arrastra hacia la derecha la línea que separa las letras A y B."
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
                "value": "Esto guarda cada variable a medida que avanzan las líneas:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Después de las dos líneas Dim, total y pedidos valen 0. Después de guardar el total, total vale 2100. Después de contar, pedidos vale 8. Al llegar a End Sub, las dos se olvidan.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "línea",
                      "resaltada": false
                    },
                    {
                      "nombre": "total",
                      "resaltada": false
                    },
                    {
                      "nombre": "pedidos",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "las dos Dim"
                      },
                      {
                        "resaltada": false,
                        "valor": "0"
                      },
                      {
                        "resaltada": false,
                        "valor": "0"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "total = …"
                      },
                      {
                        "resaltada": false,
                        "valor": "2100"
                      },
                      {
                        "resaltada": false,
                        "valor": "0"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "pedidos = …"
                      },
                      {
                        "resaltada": false,
                        "valor": "2100"
                      },
                      {
                        "resaltada": false,
                        "valor": "8"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "End Sub"
                      },
                      {
                        "resaltada": false,
                        "valor": "se olvida"
                      },
                      {
                        "resaltada": false,
                        "valor": "se olvida"
                      }
                    ]
                  ],
                  "nombre": "después de cada línea"
                }
              ]
            },
            "tipo": "datos"
          }
        ],
        "id": "analisis-de-datos/excel/macros-y-vba/variables/1",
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
              "descripcion": "La hoja Panel. Total, 2100. Valor medio, 262.5. B4 está seleccionada.",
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
                "pestana": "Panel",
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
                        "selected": false,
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
                        "value": "Total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                        "value": "Valor medio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": true,
                        "tabla": null,
                        "value": "262.5"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "B4",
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
                  "valor": "ventas-macros.xlsm - Excel"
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
                    "Vista"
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
                  "valor": "B4"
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
                  "valor": "262.5"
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
                  "activa": "Panel",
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
                    "Panel",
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
                "value": "2100 entre 8 son 262.5. El total se sumó una sola vez y se usó dos: para escribirlo en B3 y para dividirlo. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular el valor medio por pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una hoja, B1 tiene el precio, 25, y B2 tiene la cantidad, 4. Ejecutan este procedimiento. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "Sub CalcularCuenta()\n    Dim precio As Double\n    Dim cantidad As Long\n    Dim cuenta As Double\n    precio = Range(\"B1\").Value\n    cantidad = Range(\"B2\").Value\n    cuenta = precio * cantidad\n    precio = 30\n    Range(\"B3\").Value = cuenta\nEnd Sub",
          "language": "vba",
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
                    "value": "¿Qué número queda en B3?"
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
                    "value": "El precio nuevo es 30. ¿A qué lugar moverías la línea "
                  },
                  {
                    "type": "inlineCode",
                    "value": "precio = 30"
                  },
                  {
                    "type": "text",
                    "value": " para que B3 diga 120?"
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
                    "value": "En la línea de la cuenta, alguien escribe cantidda en lugar de cantidad. ¿Qué queda en B3 si el módulo no tiene Option Explicit? ¿Y si lo tiene?"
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
          "descripcion": "B1 es el precio, 25. B2 es la cantidad, 4. B3 es la cuenta y está vacía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "qué es",
                  "resaltada": false
                },
                {
                  "nombre": "contenido",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "precio"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "cantidad"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "cuenta"
                  },
                  {
                    "resaltada": false,
                    "valor": "(vacío)"
                  }
                ]
              ],
              "nombre": "las celdas"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "variable-vba",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir mal el nombre de una variable en un módulo sin Option Explicit. En la línea que escribe en B4, en vez de total dice totl:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-editor-de-vba",
            "nombre": "Excel · Editor de Visual Basic",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"lista lista\" \"proyecto proyecto\" \"ventana ventana\" \"objeto procedimiento\" \"codigo codigo\""
          },
          "descripcion": "La línea que escribe en B4, con un error: dice totl / pedidos en lugar de total / pedidos.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Menu Bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Edición",
                "Ver",
                "Insertar",
                "Depuración",
                "Ejecutar"
              ]
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del menú, al pulsarlo",
              "elegido": null,
              "en": "Menu list",
              "es": "Lista del menú",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "proyecto",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Project Explorer",
              "es": "Explorador de proyectos",
              "id": "proyecto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "ventana",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código",
              "elegido": null,
              "en": "Code window title",
              "es": "Título de la ventana de código",
              "id": "ventana",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Módulo2 (Código)"
            },
            {
              "activa": null,
              "area": "objeto",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la izquierda",
              "elegido": null,
              "en": "Object box",
              "es": "Cuadro Objeto",
              "id": "objeto",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "procedimiento",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima del código, a la derecha",
              "elegido": null,
              "en": "Procedure box",
              "es": "Cuadro Procedimiento",
              "id": "procedimiento",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la ventana",
              "elegido": "    ThisWorkbook.Worksheets(\"Panel\").Range(\"B4\").Value = totl / pedidos",
              "en": "Code window",
              "es": "Ventana de código",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "    ThisWorkbook.Worksheets(\"Panel\").Range(\"B4\").Value = totl / pedidos"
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
            "value": "La macro termina sin avisar, y el valor medio es 0. VBA no conocía totl, así que creó otra variable, vacía. En una división, vacía cuenta como 0, y 0 entre 8 es 0."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con Option Explicit arriba del módulo no llega a ejecutarse nada. Sale este aviso, y el editor marca la palabra totl:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-aviso",
            "nombre": "Excel · aviso",
            "plantilla": "\"titulo\" \"mensaje\" \"botones\""
          },
          "descripcion": "Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación, no se ha definido la variable. Abajo están los botones Aceptar y Ayuda.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del aviso",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Microsoft Visual Basic para Aplicaciones"
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del aviso",
              "elegido": null,
              "en": "Message",
              "es": "Mensaje",
              "id": "mensaje",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Error de compilación: No se ha definido la variable"
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del aviso",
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
                "Aceptar",
                "Ayuda"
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
            "value": "Corrige el nombre. Si lo que falta es la línea Dim, añádela."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/macros-y-vba/variables",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Preparas una cena. Cuentas a los invitados una sola vez y lo anotas en un papelito: «invitados: 6». Miras el papelito para saber cuántos platos poner y otra vez para saber cuántos panes comprar, dos por persona. Al terminar la cena, tiras el papelito."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el papelito que dice invitados, 6. Platos, uno por invitado, son 6. Panes, invitados por 2, son 12.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué",
                  "resaltada": false
                },
                {
                  "nombre": "cuenta",
                  "resaltada": false
                },
                {
                  "nombre": "cuántos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "platos"
                  },
                  {
                    "resaltada": false,
                    "valor": "invitados"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "panes"
                  },
                  {
                    "resaltada": false,
                    "valor": "invitados × 2"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ]
              ],
              "nombre": "con el papelito delante"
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
            "value": "A guardar un valor con un nombre para usarlo varias veces en el mismo procedimiento."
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
            "value": "En Panel quieres el total y, debajo, el valor medio por pedido: el total entre los pedidos. El total hace falta dos veces. Podrías escribir dos veces la línea larga que suma. Si después corriges el rango en una y olvidas la otra, los dos números dejan de cuadrar."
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
            "value": "Elige nombres que digan qué guardan: total, no t."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/declaring-variables",
    "requiere": [
      "analisis-de-datos/excel/macros-y-vba/objetos-rangos-y-variables",
      "analisis-de-datos/excel/agregaciones/counta-y-countblank"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vale 5. En la segunda línea, precio valía 5, y ese valor se quedó en copia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "B1 muestra 7. La fórmula se calcula de nuevo cuando cambia A1; la variable, no."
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
                    "value": "Queda 100. Cuando se hizo la cuenta, precio valía 25. El 30 llegó después y ya no la cambia."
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
                    "value": "Encima de la línea que multiplica, y debajo de la que lee B1. Así 30 × 4 = 120. Si la pones antes de leer B1, el 25 de la celda la sustituye."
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
                    "value": "Sin Option Explicit, 0, porque cantidda es una variable nueva y vacía: 25 × 0 = 0. Con Option Explicit sale un aviso, no se ejecuta nada, y B3 sigue vacía."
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
      "Dim",
      "Option Explicit",
      "As Double",
      "As Long"
    ],
    "titulo": "Variables con Dim y Option Explicit"
  }
};
