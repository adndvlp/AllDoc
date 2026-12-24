// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/nulos-tipos-y-errores/definicion": {
    "anticipa": [
      "funcion-isblank"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué respondería la misma prueba si alguien escribiera 0 en C5? ¿Sería válido ese país?"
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
                "value": "dato ausente"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " o nulo expresa que desconoces el valor. En este libro dejamos la celda vacía para representarlo. La función ISBLANK (ESBLANCO) devuelve TRUE para una referencia a una celda sin contenido y FALSE si hay algo escrito."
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
              "descripcion": "En Customers la fila 4 muestra a Marta con país Spain. En la fila 5 resaltada, a la derecha de Leo, C5 está vacía.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "fila",
                      "resaltada": false
                    },
                    {
                      "nombre": "nombre",
                      "resaltada": false
                    },
                    {
                      "nombre": "país",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "Marta"
                      },
                      {
                        "resaltada": false,
                        "valor": "Spain"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "5"
                      },
                      {
                        "resaltada": true,
                        "valor": "Leo"
                      },
                      {
                        "resaltada": true,
                        "valor": ""
                      }
                    ]
                  ],
                  "nombre": "clientes"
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
                        "value": "En Customers, la hoja de clientes, busca a Leo en B5. Mira la celda de país en C5, bajo el encabezado country."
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
                        "value": "En A301 de Scratch escribe la fórmula. El signo de admiración separa la hoja de la dirección. Pulsa Entrar y selecciona A301."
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
              "code": "=ISBLANK(Customers!C5)",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/definicion/1",
              "exampleTitle": "Detectar un país sin registrar",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "TRUE",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A301 muestra TRUE. Con A301 seleccionada, la barra de fórmulas muestra =ISBLANK(Customers!C5).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A301",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B301",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 301
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A302",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B302",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 302
                  }
                ],
                "selection": "A301",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A301"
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
                  "valor": "=ISBLANK(Customers!C5)"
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
                  "activa": "Scratch",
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
                "value": "La celda de Leo no tiene contenido. ISBLANK devuelve TRUE, es decir, falta registrar el país."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Detectar un país sin registrar"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la fila 4 de Customers, Marta tiene Spain (España) en C4. ¿Cómo compruebas si le falta el país?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "dato-ausente",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un espacio parece un hueco, pero "
          },
          {
            "type": "inlineCode",
            "value": "=ISBLANK(\" \")"
          },
          {
            "type": "text",
            "value": " da FALSE. Si confirmas que ese espacio sobra, selecciona la celda y borra su contenido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una encuesta, dejar en blanco el número de visitas significa «sin respuesta». Escribir 0 significa que no hubo visitas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Solo falta el dato de la primera fila, resaltada. Cero y cuatro son respuestas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "casilla",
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
                    "resaltada": true,
                    "valor": "sin llenar"
                  },
                  {
                    "resaltada": true,
                    "valor": "falta el dato"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "ninguna visita"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "cuatro visitas"
                  }
                ]
              ],
              "nombre": "encuesta"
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
            "value": "La práctica web coloca esta fórmula en A1 de Scratch. Si un ejemplo tiene una segunda o tercera fórmula, aparecen en A11 y A21. Las direcciones de los pasos dejan espacio en tu libro de Excel."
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
            "value": "A distinguir un dato que falta de un valor registrado."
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
            "value": "Tienes que pedir el país a los clientes que dejaron esa casilla sin llenar. Un cero escrito por accidente requiere otra corrección."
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
            "value": "Primero pregunta si hay un dato. Después comprueba si tiene sentido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/is-functions",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Daría FALSE. El cero ocupa la celda, aunque sea un país inválido. La prueba solo detecta la ausencia de contenido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ISBLANK(Customers!C4)"
          },
          {
            "type": "text",
            "value": " da FALSE. El nombre del país ocupa la celda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "dato ausente",
      "datos ausentes",
      "nulo",
      "nulos"
    ],
    "titulo": "Nulos, tipos y errores"
  },
  "analisis-de-datos/excel/nulos-tipos-y-errores/errores-frecuentes": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si hay cinco personas, ¿qué parte debes corregir y cuánto corresponde a cada una?"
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
                "value": "error de fórmula"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " indica que el cálculo no pudo obtener el valor pedido. El código de la tabla identifica el tipo de problema. Por ejemplo, "
          },
          {
            "type": "inlineCode",
            "value": "#REF!"
          },
          {
            "type": "text",
            "value": " es un error de referencia. Puede aparecer si se borra una columna que la fórmula necesitaba. Los rótulos pueden cambiar con el idioma de Excel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En español, los seis avisos de la práctica pueden aparecer como #¡DIV/0!, #¡VALOR!, #¡REF!, #¿NOMBRE?, #¡NUM! y #N/D, respectivamente. El primero, resaltado, sigue indicando una división entre cero.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "práctica",
                  "resaltada": false
                },
                {
                  "nombre": "español",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "#DIV/0!"
                  },
                  {
                    "resaltada": true,
                    "valor": "#¡DIV/0!"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#VALUE!"
                  },
                  {
                    "resaltada": false,
                    "valor": "#¡VALOR!"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#REF!"
                  },
                  {
                    "resaltada": false,
                    "valor": "#¡REF!"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#NAME?"
                  },
                  {
                    "resaltada": false,
                    "valor": "#¿NOMBRE?"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#NUM!"
                  },
                  {
                    "resaltada": false,
                    "valor": "#¡NUM!"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#N/A"
                  },
                  {
                    "resaltada": false,
                    "valor": "#N/D"
                  }
                ]
              ],
              "nombre": "avisos equivalentes"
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
                        "value": "En Scratch, escribe la fórmula en A351. La barra inclinada divide las cinco piezas entre el número que sigue."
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
                        "value": "Pulsa Entrar, selecciona A351 y compara el aviso con la primera fila de la tabla."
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
              "code": "=5/0",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/errores-frecuentes/1",
              "exampleTitle": "Localizar la causa de una división fallida",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/errores-frecuentes/1",
        "resultado": [
          {
            "datos": {
              "code": "#DIV/0!",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A351 muestra #DIV/0!. Con A351 seleccionada, la barra de fórmulas muestra =5/0.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A351",
                        "selected": true,
                        "tabla": null,
                        "value": "#DIV/0!"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B351",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 351
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A352",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B352",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 352
                  }
                ],
                "selection": "A351",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A351"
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
                  "valor": "=5/0"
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
                  "activa": "Scratch",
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
                "value": "El divisor es 0. Ninguna cantidad multiplicada por 0 devuelve 5. Excel muestra "
              },
              {
                "type": "inlineCode",
                "value": "#DIV/0!"
              },
              {
                "type": "text",
                "value": " y conserva la fórmula para revisarla."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Localizar la causa de una división fallida"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al calcular un precio final, "
          },
          {
            "type": "inlineCode",
            "value": "=12+\"x\""
          },
          {
            "type": "text",
            "value": " falla. El envío cuesta 3. ¿Qué aviso esperas y qué cálculo lo resuelve?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "diagnostico-de-formulas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sustituir la segunda cifra por una letra con "
          },
          {
            "type": "inlineCode",
            "value": "=5/\"x\""
          },
          {
            "type": "text",
            "value": " cambia el aviso a "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ". Se intentó dividir por texto que no representa un número. Escribe la cantidad real de personas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/errores-frecuentes",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Como una señal en el camino, cada aviso te dirige a una comprobación distinta. Empieza por leerlo completo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera señal, resaltada, apunta al divisor. Las demás orientan hacia el tipo, la referencia, el nombre, el número o un dato que falta.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "aviso",
                  "resaltada": false
                },
                {
                  "nombre": "qué revisar",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "#DIV/0!"
                  },
                  {
                    "resaltada": true,
                    "valor": "divisor cero o vacío"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#VALUE!"
                  },
                  {
                    "resaltada": false,
                    "valor": "tipo de dato"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#REF!"
                  },
                  {
                    "resaltada": false,
                    "valor": "referencia perdida"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#NAME?"
                  },
                  {
                    "resaltada": false,
                    "valor": "nombre desconocido"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#NUM!"
                  },
                  {
                    "resaltada": false,
                    "valor": "número no admitido"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "#N/A"
                  },
                  {
                    "resaltada": false,
                    "valor": "dato no disponible"
                  }
                ]
              ],
              "nombre": "avisos en inglés"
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
            "value": "A usar el aviso de la celda para decidir qué corregir."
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
            "value": "Debes repartir cinco piezas por igual. El número de personas se registró como cero y la hoja muestra un aviso en lugar de una cantidad."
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
            "value": "Lee el código y mira en la barra qué entrada produjo ese tipo de error."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/detect-formula-errors-in-excel",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambia el segundo número. "
          },
          {
            "type": "inlineCode",
            "value": "=5/5"
          },
          {
            "type": "text",
            "value": " devuelve 1 porque cada persona recibe una pieza."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Aparece "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": " porque se suma una letra. Usa "
          },
          {
            "type": "inlineCode",
            "value": "=12+3"
          },
          {
            "type": "text",
            "value": " y obtendrás 15. La etiqueta del gasto puede quedar en otra celda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "error de fórmula",
      "errores de fórmula",
      "error de referencia",
      "#REF!"
    ],
    "titulo": "Errores frecuentes"
  },
  "analisis-de-datos/excel/nulos-tipos-y-errores/iferror": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Recibes el aviso al cambiar la división por "
          },
          {
            "type": "inlineCode",
            "value": "0/4"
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
            "type": "text",
            "value": "IFERROR (SI.ERROR) calcula su primer argumento. Si obtiene un error, devuelve el segundo argumento. Si el cálculo funciona, conserva ese resultado, incluso cuando es cero."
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
                        "value": "En Scratch selecciona A331. El aviso «Sin base» indica que falta el número de cajas entre las que vas a repartir. Escribe la división "
                      },
                      {
                        "type": "inlineCode",
                        "value": "100/0"
                      },
                      {
                        "type": "text",
                        "value": " como primer argumento y el aviso entre comillas como segundo."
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
                        "value": "Pulsa Entrar y vuelve a seleccionar A331 para comparar la fórmula y el mensaje."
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
              "code": "=IFERROR(100/0,\"Sin base\")",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/iferror/1",
              "exampleTitle": "Explicar por qué falta un coste por unidad",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/iferror/1",
        "resultado": [
          {
            "datos": {
              "code": "Sin base",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A331 muestra Sin base. Con A331 seleccionada, la barra de fórmulas muestra =IFERROR(100/0,\"Sin base\").",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A331",
                        "selected": true,
                        "tabla": null,
                        "value": "Sin base"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B331",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 331
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A332",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B332",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 332
                  }
                ],
                "selection": "A331",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A331"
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
                  "valor": "=IFERROR(100/0,\"Sin base\")"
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
                  "activa": "Scratch",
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
                "value": "La división entre cero produce el error "
              },
              {
                "type": "inlineCode",
                "value": "#DIV/0!"
              },
              {
                "type": "text",
                "value": ". IFERROR lo sustituye por Sin base, sin inventar un coste por unidad."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Explicar por qué falta un coste por unidad"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Reparte 72 entre seis cajas. Si el cálculo falla, muestra «Sin base». ¿Qué escribes y qué ves?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-iferror",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=IFERROR(1+\"x\",\"Sin base\")"
          },
          {
            "type": "text",
            "value": " también muestra Sin base. En este caso se intentó sumar una letra. Prueba primero el cálculo solo para corregir la entrada equivocada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/iferror",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Intenta repartir 100 entre varias cajas. Con cuatro cajas asignas 25 a cada una. Sin cajas, el reparto no está definido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro cajas reciben 25 cada una. En la fila resaltada el divisor cero causaría #DIV/0! y aparece Sin base.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "gasto",
                  "resaltada": false
                },
                {
                  "nombre": "cajas",
                  "resaltada": false
                },
                {
                  "nombre": "resultado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "100"
                  },
                  {
                    "resaltada": true,
                    "valor": "0"
                  },
                  {
                    "resaltada": true,
                    "valor": "Sin base"
                  }
                ]
              ],
              "nombre": "coste por caja"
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
            "value": "A mostrar una respuesta alternativa si falla un cálculo."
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
            "value": "Has gastado 100 en un envío y aún no se ha registrado ninguna unidad. ¿Cómo indicar que falta saber entre cuántas unidades repartir el gasto?"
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
            "value": "Usa el aviso después de identificar el motivo del fallo. El mismo texto puede esconder errores diferentes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/iferror-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. Repartir un gasto de cero entre cuatro cajas da 0 y la función conserva ese resultado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=IFERROR(72/6,\"Sin base\")"
          },
          {
            "type": "text",
            "value": " devuelve 12. Seis por doce da 72 y no se necesita el aviso."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "IFERROR",
      "SI.ERROR"
    ],
    "titulo": "IFERROR"
  },
  "analisis-de-datos/excel/nulos-tipos-y-errores/ifna-isna-e-iserror": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué responderá "
          },
          {
            "type": "inlineCode",
            "value": "=ISNA(1/0)"
          },
          {
            "type": "text",
            "value": "? ¿Por qué difiere de la segunda fórmula?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": " significa «no disponible». La función NA (NOD) genera ese error sin recibir argumentos. ISNA (ESNOD) comprueba si un valor es ese error, ISERROR (ESERROR) reconoce cualquier error e IFNA (SI.ND) sustituye solo "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": "."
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
                        "value": "En Scratch escribe en A341 y A342 una fórmula por celda. En la primera, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "NA()"
                      },
                      {
                        "type": "text",
                        "value": " simula un precio ausente. IFNA lleva el mensaje entre comillas después de la coma."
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
                        "value": "En la segunda, ISERROR comprueba el resultado de dividir 1 entre 0. Pulsa Entrar después de cada fórmula y selecciona A342."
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
              "code": "=IFNA(NA(),\"No encontrado\")\n=ISERROR(1/0)",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/ifna-isna-e-iserror/1",
              "exampleTitle": "Tratar solo un dato no disponible",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/ifna-isna-e-iserror/1",
        "resultado": [
          {
            "datos": {
              "code": "No encontrado\nTRUE",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A341 muestra No encontrado y A342 muestra TRUE. Con A342 seleccionada, la barra de fórmulas muestra =ISERROR(1/0).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A341",
                        "selected": false,
                        "tabla": null,
                        "value": "No encontrado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B341",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 341
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A342",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B342",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 342
                  }
                ],
                "selection": "A342",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A342"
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
                  "valor": "=ISERROR(1/0)"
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
                  "activa": "Scratch",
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
                "value": "El primer caso produce el error que IFNA sabe sustituir. El segundo da TRUE porque "
              },
              {
                "type": "inlineCode",
                "value": "#DIV/0!"
              },
              {
                "type": "text",
                "value": " también es un error. La práctica usa A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Tratar solo un dato no disponible"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Simula con NA un precio ausente. ¿Qué dos pruebas devuelven TRUE y cómo muestras «Sin precio» solo en ese caso?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "error-no-disponible",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=IFNA(1/0,\"Sin dato\")"
          },
          {
            "type": "text",
            "value": " deja visible "
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": ". Corrige el divisor. Si has previsto varios errores y quieres un mismo aviso para todos, utiliza IFERROR."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/ifna-isna-e-iserror",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una ventanilla de objetos perdidos. «No encontrado» describe la falta de un objeto. Un fallo en la propia ventanilla requiere otro aviso."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera fila, resaltada, representa un precio no disponible. ISNA reconoce ese caso, que podríamos rotular Sin precio. ISERROR detecta tanto ese caso como la división entre cero, #DIV/0!.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "causa",
                  "resaltada": false
                },
                {
                  "nombre": "ISNA",
                  "resaltada": false
                },
                {
                  "nombre": "ISERROR",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "sin dato (#N/A)"
                  },
                  {
                    "resaltada": true,
                    "valor": "TRUE"
                  },
                  {
                    "resaltada": true,
                    "valor": "TRUE"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "dividir por 0"
                  },
                  {
                    "resaltada": false,
                    "valor": "FALSE"
                  },
                  {
                    "resaltada": false,
                    "valor": "TRUE"
                  }
                ]
              ],
              "nombre": "clases de fallo"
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
            "value": "A distinguir un dato no disponible de otro error de cálculo."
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
            "value": "Cuando falta un precio quieres mostrar «No encontrado». Si la fórmula divide entre cero necesitas ver el fallo para poder repararlo."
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
            "value": "Averigua si te interesa cualquier fallo o solo la falta de un valor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/ifna-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "FALSE. Hay un error, pero dividir entre cero produce "
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": " y la prueba busca solo "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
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
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ISNA(NA())"
          },
          {
            "type": "text",
            "value": " e "
          },
          {
            "type": "inlineCode",
            "value": "=ISERROR(NA())"
          },
          {
            "type": "text",
            "value": " dan TRUE. "
          },
          {
            "type": "inlineCode",
            "value": "=IFNA(NA(),\"Sin precio\")"
          },
          {
            "type": "text",
            "value": " muestra el aviso porque el error es justo el que se esperaba."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "IFNA",
      "SI.ND",
      "ISNA",
      "ESNOD",
      "ISERROR",
      "ESERROR",
      "función NA",
      "NOD"
    ],
    "titulo": "IFNA, ISNA e ISERROR"
  },
  "analisis-de-datos/excel/nulos-tipos-y-errores/isblank-y-texto-vacio": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué obtienes con "
          },
          {
            "type": "inlineCode",
            "value": "=Customers!C5=\"\""
          },
          {
            "type": "text",
            "value": " y qué demuestra sobre la comparación?"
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
                "value": "texto vacío"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " se escribe "
          },
          {
            "type": "inlineCode",
            "value": "\"\""
          },
          {
            "type": "text",
            "value": ", dos comillas seguidas. ISBLANK (ESBLANCO) devuelve TRUE si la celda no tiene contenido. Da FALSE ante el texto vacío y ante una celda con una fórmula que lo devuelve. La comparación con "
          },
          {
            "type": "inlineCode",
            "value": "=\"\""
          },
          {
            "type": "text",
            "value": " acepta tanto una celda vacía como el texto vacío."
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
                        "value": "Comprueba en Customers que C5 sigue sin contenido. En A311 y A312 de Scratch escribe una fórmula por celda. La primera prueba esa referencia. La segunda prueba directamente el texto entre las comillas."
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
                        "value": "Pulsa Entrar después de cada fórmula y vuelve a A312."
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
              "code": "=ISBLANK(Customers!C5)\n=ISBLANK(\"\")",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/isblank-y-texto-vacio/1",
              "exampleTitle": "Distinguir dos blancos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/isblank-y-texto-vacio/1",
        "resultado": [
          {
            "datos": {
              "code": "TRUE\nFALSE",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A311 muestra TRUE y A312 muestra FALSE. Con A312 seleccionada, la barra de fórmulas muestra =ISBLANK(\"\").",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A311",
                        "selected": false,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B311",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 311
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A312",
                        "selected": true,
                        "tabla": null,
                        "value": "FALSE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B312",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 312
                  }
                ],
                "selection": "A312",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A312"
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
                  "valor": "=ISBLANK(\"\")"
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
                  "activa": "Scratch",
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
                "value": "La primera respuesta es TRUE porque falta el país. La segunda es FALSE porque un texto de longitud cero sigue siendo texto. En la práctica web se leen en A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Distinguir dos blancos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si una revisión usa "
          },
          {
            "type": "inlineCode",
            "value": "=IF(2>1,\"\",\"revisar\")"
          },
          {
            "type": "text",
            "value": ", ¿cómo averiguas con ISBLANK si el resultado cuenta como vacío?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-isblank",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si A2 contiene "
          },
          {
            "type": "inlineCode",
            "value": "=\"\""
          },
          {
            "type": "text",
            "value": ", esperar TRUE de "
          },
          {
            "type": "inlineCode",
            "value": "=ISBLANK(A2)"
          },
          {
            "type": "text",
            "value": " lleva a contar mal los pendientes. Selecciona A2 y revisa la barra de fórmulas. Para dejarla realmente vacía, borra la fórmula."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/isblank-y-texto-vacio",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos sobres. Uno está vacío y el otro contiene una hoja sin letras. Por fuera parecen iguales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Solo la primera fila, resaltada, representa una celda sin contenido. Tanto la fórmula de la segunda fila como el aviso revisar de la tercera ocupan sus celdas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "en la celda",
                  "resaltada": false
                },
                {
                  "nombre": "¿hay algo?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "nada"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "=\"\""
                  },
                  {
                    "resaltada": false,
                    "valor": "sí, una fórmula"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "\"revisar\""
                  },
                  {
                    "resaltada": false,
                    "valor": "sí, texto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí, un número"
                  }
                ]
              ],
              "nombre": "contenido"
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
            "value": "A comprobar por qué dos celdas que parecen vacías pueden dar respuestas distintas."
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
            "value": "Una fórmula oculta los avisos cuando todo va bien. Al contar las casillas pendientes necesitas saber si alguien dejó una sin rellenar o si la fórmula está funcionando."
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
            "value": "Para saber si existe una fórmula mira la barra. Para saber si la celda está vacía usa ISBLANK."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/is-functions",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "TRUE. Aunque C5 carece de contenido, satisface la igualdad con el texto vacío. La igualdad por sí sola no distingue los dos casos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ISBLANK(IF(2>1,\"\",\"revisar\"))"
          },
          {
            "type": "text",
            "value": " da FALSE. La comparación se cumple, así que IF devuelve el texto vacío indicado por las dos comillas seguidas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "ISBLANK",
      "ESBLANCO",
      "texto vacío",
      "cadena vacía"
    ],
    "titulo": "ISBLANK y texto vacío"
  },
  "analisis-de-datos/excel/nulos-tipos-y-errores/isnumber-istext-e-islogical": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué respondería ISNUMBER si le dieras el contenido de C2 en lugar de I2?"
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
            "value": "Cada prueba recibe un argumento y devuelve TRUE si coincide con el tipo buscado. ISNUMBER (ESNUMERO) detecta números, ISTEXT (ESTEXTO) reconoce texto e ISLOGICAL (ESLOGICO) reconoce valores lógicos. Estas pruebas conservan el tipo original."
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
                        "value": "En Sales, I2 vale 200 y C2 contiene las letras y cifras del código de cliente «C1». Lee ese texto sin cambiar de celda."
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
                        "value": "En Scratch escribe las tres fórmulas en A321, A322 y A323. Prueba en orden el importe, el código y una comparación. Pulsa Entrar tras cada línea y selecciona A323."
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
              "code": "=ISNUMBER(Sales!I2)\n=ISTEXT(Sales!C2)\n=ISLOGICAL(2>1)",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/isnumber-istext-e-islogical/1",
              "exampleTitle": "Reconocer qué guarda cada celda",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/isnumber-istext-e-islogical/1",
        "resultado": [
          {
            "datos": {
              "code": "TRUE\nTRUE\nTRUE",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A321 muestra TRUE, A322 muestra TRUE y A323 muestra TRUE. Con A323 seleccionada, la barra de fórmulas muestra =ISLOGICAL(2>1).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A321",
                        "selected": false,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B321",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 321
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A322",
                        "selected": false,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B322",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 322
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A323",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B323",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 323
                  }
                ],
                "selection": "A323",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A323"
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
                  "valor": "=ISLOGICAL(2>1)"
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
                  "activa": "Scratch",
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
                "value": "200 es un número, C1 es texto y la comparación da TRUE, un valor lógico. Por eso las tres pruebas aciertan. En la web se ven en A1, A11 y A21."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Reconocer qué guarda cada celda"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El importe de I2 es 200. Compara ese importe con 200 y comprueba si la respuesta es lógica. ¿Qué cambia si pruebas el texto \"TRUE\"?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "pruebas-de-tipo",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(\"12\")"
          },
          {
            "type": "text",
            "value": " da FALSE. Las comillas crean texto. Para comprobar el número escribe "
          },
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(12)"
          },
          {
            "type": "text",
            "value": " y obtendrás TRUE."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/isnumber-istext-e-islogical",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en tres cajones. El aspecto de un dato puede engañar, así que comprueba qué guarda Excel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "200 permite hacer cuentas. El mismo 200 entre comillas, resaltado, es texto. La comparación da un valor lógico.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "expresión",
                  "resaltada": false
                },
                {
                  "nombre": "tipo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "número"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "\"200\""
                  },
                  {
                    "resaltada": true,
                    "valor": "texto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2>1"
                  },
                  {
                    "resaltada": false,
                    "valor": "lógico"
                  }
                ]
              ],
              "nombre": "tres cajones"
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
            "value": "A elegir una prueba según el tipo de dato que necesitas."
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
            "value": "El informe mezcla importes con códigos de cliente como C1. Antes de sumar quieres saber qué valores son números y cuáles son etiquetas."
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
            "value": "Pregunta por el tipo del valor completo, aunque una parte parezca un número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/is-functions",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "FALSE. El dígito 1 forma parte del código C1 y el código entero es texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ISLOGICAL(Sales!I2=200)"
          },
          {
            "type": "text",
            "value": " da TRUE porque la comparación produce un valor lógico. "
          },
          {
            "type": "inlineCode",
            "value": "=ISLOGICAL(\"TRUE\")"
          },
          {
            "type": "text",
            "value": " da FALSE porque las comillas convierten las letras en texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "ISNUMBER",
      "ESNUMERO",
      "ISTEXT",
      "ESTEXTO",
      "ISLOGICAL",
      "ESLOGICO",
      "tipo de dato",
      "tipos de datos"
    ],
    "titulo": "ISNUMBER, ISTEXT e ISLOGICAL"
  },
  "analisis-de-datos/excel/nulos-tipos-y-errores/text": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si inviertes las marcas y usas "
          },
          {
            "type": "inlineCode",
            "value": "\"mm-yyyy\""
          },
          {
            "type": "text",
            "value": ", ¿qué cambia en B2 y en la etiqueta?"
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
            "value": "TEXT (TEXTO) devuelve texto con la apariencia que indica el segundo argumento. En la práctica en inglés, "
          },
          {
            "type": "inlineCode",
            "value": "yyyy"
          },
          {
            "type": "text",
            "value": " representa el año y "
          },
          {
            "type": "inlineCode",
            "value": "mm"
          },
          {
            "type": "text",
            "value": " representa el mes en esta fecha. En Excel con formatos en español el año puede escribirse "
          },
          {
            "type": "inlineCode",
            "value": "aaaa"
          },
          {
            "type": "text",
            "value": "."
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
                        "value": "En Sales localiza el 5 de enero de 2026 en B2."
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
                        "value": "En A371 de Scratch escribe la referencia y, entre comillas, el orden del año y el mes separados por un guion. Pulsa Entrar y selecciona A371."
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
              "code": "=TEXT(Sales!B2,\"yyyy-mm\")",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/text/1",
              "exampleTitle": "Etiquetar un mes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/text/1",
        "resultado": [
          {
            "datos": {
              "code": "2026-01",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A371 muestra 2026-01. Con A371 seleccionada, la barra de fórmulas muestra =TEXT(Sales!B2,\"yyyy-mm\").",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A371",
                        "selected": true,
                        "tabla": null,
                        "value": "2026-01"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B371",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 371
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A372",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B372",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 372
                  }
                ],
                "selection": "A371",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A371"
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
                  "valor": "=TEXT(Sales!B2,\"yyyy-mm\")"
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
                  "activa": "Scratch",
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
                "value": "El año aporta 2026. Enero es el mes 1, que ocupa dos lugares como 01. El guion queda entre ambas partes y la fecha de B2 permanece intacta."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Etiquetar un mes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido de B5 en Sales es del 2 de febrero de 2026. Prepara una etiqueta que muestre primero el año y luego el mes. ¿Cómo demuestras que es texto?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-text",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(TEXT(12,\"0000\"))"
          },
          {
            "type": "text",
            "value": " devuelve FALSE. Aunque 0012 parezca una cantidad, el resultado de TEXT es texto. Para sumar, conserva el número original."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/text",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una plantilla con cuatro huecos para el año, un guion y dos huecos para el mes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En el formato inglés, yyyy escribe las cuatro cifras del año, que en español se pueden representar con aaaa. Los dos lugares del mes resaltado convierten enero en 01.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "marca",
                  "resaltada": false
                },
                {
                  "nombre": "lectura",
                  "resaltada": false
                },
                {
                  "nombre": "resultado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "yyyy"
                  },
                  {
                    "resaltada": false,
                    "valor": "año"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "mm"
                  },
                  {
                    "resaltada": true,
                    "valor": "mes"
                  },
                  {
                    "resaltada": true,
                    "valor": "01"
                  }
                ]
              ],
              "nombre": "partes del rótulo"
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
            "value": "A extraer una etiqueta de una fecha sin tocar la fecha original."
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
            "value": "Necesitas un título mensual para un informe de ventas. El pedido es del 5 de enero de 2026 y el día sobra en el título."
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
            "value": "Una etiqueta sirve para leer el dato. Guarda la fecha o el número de partida para calcular."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/text-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "B2 conserva la fecha. La etiqueta pasa a ser 01-2026 porque ahora se escribe primero el mes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=TEXT(Sales!B5,\"yyyy-mm\")"
          },
          {
            "type": "text",
            "value": " produce 2026-02 porque febrero ocupa el segundo lugar. "
          },
          {
            "type": "inlineCode",
            "value": "=ISTEXT(TEXT(Sales!B5,\"yyyy-mm\"))"
          },
          {
            "type": "text",
            "value": " devuelve TRUE."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TEXT",
      "función TEXTO"
    ],
    "titulo": "TEXT"
  },
  "analisis-de-datos/excel/nulos-tipos-y-errores/value-y-numbervalue": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué cambiarías para leer «1,200.50» sin cambiar la cantidad?"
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
            "value": "La función VALUE (VALOR) convierte texto que Excel reconoce como número según los signos que tu equipo usa para los miles y los decimales. NUMBERVALUE (VALOR.NUMERO) permite indicar qué signo separa los decimales y cuál agrupa los miles, en ese orden."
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
                        "value": "En A361 de Scratch escribe la fórmula. El primer argumento es el texto completo de la factura. El segundo es una coma entre comillas y el tercero, un punto entre comillas."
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
                        "value": "Pulsa Entrar y selecciona A361. Distingue las comas entre argumentos de la coma escrita como texto."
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
              "code": "=NUMBERVALUE(\"1.200,50\",\",\",\".\")",
              "exampleId": "analisis-de-datos/excel/nulos-tipos-y-errores/value-y-numbervalue/1",
              "exampleTitle": "Leer el importe de una factura",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/nulos-tipos-y-errores/value-y-numbervalue/1",
        "resultado": [
          {
            "datos": {
              "code": "1200.5",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "En Scratch, tras pulsar Entrar, A361 muestra 1200.5. Con A361 seleccionada, la barra de fórmulas muestra =NUMBERVALUE(\"1.200,50\",\",\",\".\").",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A361",
                        "selected": true,
                        "tabla": null,
                        "value": "1200.5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B361",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 361
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A362",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B362",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 362
                  }
                ],
                "selection": "A361",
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
                  "valor": "ventas.xlsx - Excel"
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
                  "valor": "A361"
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
                  "valor": "=NUMBERVALUE(\"1.200,50\",\",\",\".\")"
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
                  "activa": "Scratch",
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
                "value": "Mil doscientos más medio peso son 1200.5. La práctica usa punto decimal y omite el último cero porque no cambia la cantidad."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer el importe de una factura"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una transferencia dice «2,505.75». ¿Cómo obtienes el valor y compruebas que es numérico?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "conversion-numerica",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=VALUE(\"0075\")"
          },
          {
            "type": "text",
            "value": " devuelve 75. Si 0075 identifica un pedido, pierde dos cifras necesarias para reconocerlo. Conserva los códigos como texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/nulos-tipos-y-errores/value-y-numbervalue",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Lee la cifra por partes. El punto agrupa miles. La coma separa los cincuenta centavos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El punto agrupa tres cifras. La coma de la fila resaltada introduce cincuenta centavos, que equivalen a medio peso.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "parte",
                  "resaltada": false
                },
                {
                  "nombre": "significado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1.200"
                  },
                  {
                    "resaltada": false,
                    "valor": "mil doscientos"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": ",50"
                  },
                  {
                    "resaltada": true,
                    "valor": "medio peso"
                  }
                ]
              ],
              "nombre": "lectura del importe"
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
            "value": "A transformar un texto en una cantidad con la que puedas calcular."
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
            "value": "Una factura dice «1.200,50». Quieres sumar ese importe a otros, pero la hoja espera un punto para separar los decimales."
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
            "value": "Para leer importes de otro lugar, averigua qué signo introduce los centavos antes de convertir."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/numbervalue-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usaría "
          },
          {
            "type": "inlineCode",
            "value": "=NUMBERVALUE(\"1,200.50\",\".\",\",\")"
          },
          {
            "type": "text",
            "value": ". Ahora el punto abre la parte decimal y la coma agrupa los miles."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=NUMBERVALUE(\"2,505.75\",\".\",\",\")"
          },
          {
            "type": "text",
            "value": " da 2505.75. El punto precede a los centavos. "
          },
          {
            "type": "inlineCode",
            "value": "=ISNUMBER(NUMBERVALUE(\"2,505.75\",\".\",\",\"))"
          },
          {
            "type": "text",
            "value": " devuelve TRUE."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "función VALUE",
      "NUMBERVALUE",
      "VALOR.NUMERO",
      "conversión numérica"
    ],
    "titulo": "VALUE y NUMBERVALUE"
  }
};
