// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/agregaciones/aggregate": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=AGGREGATE(4,6,A191:A193)"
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
            "value": "La función AGGREGATE se llama AGREGAR en español. En este ejemplo recibe tres argumentos."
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
                    "value": "El primero elige el cálculo, como en SUBTOTAL. El 9 suma, el 1 calcula la media y el 4 busca el máximo."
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
                    "value": "El segundo indica qué omitir. El 6 excluye los errores, como #DIV/0! (#¡DIV/0! en español), que aparece al dividir entre cero."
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
                    "value": "El tercero señala el rango donde se encuentran los datos."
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
                "value": "Haz este ejemplo en Excel. El motor de la práctica web aún no admite AGGREGATE."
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
                        "value": "En Scratch, escribe 10 en A191, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=1/0"
                      },
                      {
                        "type": "text",
                        "value": " en A192 y 20 en A193. El error de A192 es intencional."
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
                        "value": "En B191, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=AGGREGATE(9,6,A191:A193)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
                        "value": "En C191, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM(A191:A193)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Vuelve a seleccionar B191 para comparar los dos resultados."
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
        "id": "analisis-de-datos/excel/agregaciones/aggregate/1",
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
              "descripcion": "En Scratch, después de pulsar Entrar, A191 muestra 10, A192 muestra el error #DIV/0! y A193 muestra 20. B191, seleccionada, muestra 30. C191 muestra #DIV/0!. La barra de fórmulas resaltada contiene =AGGREGATE(9,6,A191:A193).",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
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
                        "ref": "A191",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B191",
                        "selected": true,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C191",
                        "selected": false,
                        "tabla": null,
                        "value": "#DIV/0!"
                      }
                    ],
                    "fija": false,
                    "number": 191
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A192",
                        "selected": false,
                        "tabla": null,
                        "value": "#DIV/0!"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B192",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C192",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 192
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A193",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B193",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C193",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 193
                  }
                ],
                "selection": "B191",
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
                  "valor": "B191"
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
                  "valor": "=AGGREGATE(9,6,A191:A193)"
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
                "value": "B191 da 30 porque AGGREGATE suma 10 y 20. C191 muestra el mismo error que A192 porque SUM lo incluye en el cálculo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar los dos importes válidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula da la media de A191:A193 sin el error, y cuánto es?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-aggregate",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir la opción 0 para ignorar errores. Esa opción los incluye, así que "
          },
          {
            "type": "inlineCode",
            "value": "=AGGREGATE(9,0,A191:A193)"
          },
          {
            "type": "text",
            "value": " devuelve #DIV/0!."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/aggregate",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una lista con 10, un error y 20, puedes sumar los dos números y dejar el error a la vista para revisarlo después."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "A191 contiene 10 y A193 contiene 20. A192 divide entre cero y muestra el error #DIV/0!. SUM sobre A191:A193 también da #DIV/0!. AGGREGATE con 9 y 6 omite el error y da 30, resaltado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "guarda",
                  "resaltada": false
                },
                {
                  "nombre": "se ve",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A191"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A192"
                  },
                  {
                    "resaltada": false,
                    "valor": "=1/0"
                  },
                  {
                    "resaltada": false,
                    "valor": "#DIV/0!"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A193"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ]
              ],
              "nombre": "A191:A193"
            },
            {
              "columnas": [
                {
                  "nombre": "cálculo",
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
                    "valor": "SUM"
                  },
                  {
                    "resaltada": false,
                    "valor": "#DIV/0!"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "AGGREGATE con 9 y 6"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "resultados"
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
            "value": "A sumar un rango aunque tenga un error, con AGGREGATE."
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
            "value": "Tienes dos importes válidos y una división entre cero. SUM devuelve el error. ¿Cómo obtienes la suma de los dos importes sin borrar la fórmula que falló?"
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
            "value": "Omitir un error permite calcular con los datos disponibles. La celda que falló sigue necesitando revisión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/aggregate-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 20. El 4 pide el máximo y el 6 deja fuera el error. Solo se comparan 10 y 20."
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
            "value": "=AGGREGATE(1,6,A191:A193)"
          },
          {
            "type": "text",
            "value": " da 15. El 1 pide la media y el 6 excluye A192. La suma de 10 y 20 se divide entre 2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "AGGREGATE",
      "AGREGAR"
    ],
    "titulo": "AGGREGATE"
  },
  "analisis-de-datos/excel/agregaciones/average": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin cambiar I9 de Sales, imagina que el pedido 108 costara 0 en lugar de 100. ¿Qué media obtendrías?"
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
            "value": "La función AVERAGE devuelve la media aritmética. Suma los números y divide entre la cantidad de números que ha sumado. En un rango ignora el texto y las celdas vacías. Los ceros sí cuentan. En español se llama PROMEDIO."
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
                        "value": "En Scratch, selecciona A121. Escribe esta fórmula para tomar con una referencia estructurada los ocho importes de amount."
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
              "code": "=AVERAGE(tSales[amount])",
              "exampleId": "analisis-de-datos/excel/agregaciones/average/1",
              "exampleTitle": "Importe medio por pedido",
              "language": "excel",
              "probar": true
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
                        "value": "Pulsa Entrar y selecciona otra vez A121."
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
        "id": "analisis-de-datos/excel/agregaciones/average/1",
        "resultado": [
          {
            "datos": {
              "code": "262.5",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A121, seleccionada de nuevo, muestra 262.5 con el formato General, y la barra de fórmulas, resaltada, muestra =AVERAGE(tSales[amount]).",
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
                        "ref": "A121",
                        "selected": true,
                        "tabla": null,
                        "value": "262.5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B121",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 121
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A122",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B122",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 122
                  }
                ],
                "selection": "A121",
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
                  "valor": "A121"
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
                  "valor": "=AVERAGE(tSales[amount])"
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
                "value": "2100 entre 8 da 262.5. Con el formato de número de I2 puedes ver $262.50. Ningún pedido de la lista tiene ese importe exacto."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Importe medio por pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna unit_price recoge el precio unitario de cada pedido. ¿Qué fórmula da la media de esos ocho precios y cuánto vale?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "E",
            "F"
          ],
          "count": 8,
          "description": "En Sales se ven quantity y unit_price. Los precios seleccionados en F2:F9 son 100, 300, 300, 100, 50, 50, 300 y 50.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "E1",
                  "selected": false,
                  "value": "quantity"
                },
                {
                  "ref": "F1",
                  "selected": false,
                  "value": "unit_price"
                }
              ],
              "fija": false,
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "E2",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "F2",
                  "selected": true,
                  "value": "100"
                }
              ],
              "fija": false,
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "E3",
                  "selected": false,
                  "value": "1"
                },
                {
                  "ref": "F3",
                  "selected": true,
                  "value": "300"
                }
              ],
              "fija": false,
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "F4",
                  "selected": true,
                  "value": "300"
                }
              ],
              "fija": false,
              "number": 4
            },
            {
              "cells": [
                {
                  "ref": "E5",
                  "selected": false,
                  "value": "3"
                },
                {
                  "ref": "F5",
                  "selected": true,
                  "value": "100"
                }
              ],
              "fija": false,
              "number": 5
            },
            {
              "cells": [
                {
                  "ref": "E6",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "F6",
                  "selected": true,
                  "value": "50"
                }
              ],
              "fija": false,
              "number": 6
            },
            {
              "cells": [
                {
                  "ref": "E7",
                  "selected": false,
                  "value": "4"
                },
                {
                  "ref": "F7",
                  "selected": true,
                  "value": "50"
                }
              ],
              "fija": false,
              "number": 7
            },
            {
              "cells": [
                {
                  "ref": "E8",
                  "selected": false,
                  "value": "1"
                },
                {
                  "ref": "F8",
                  "selected": true,
                  "value": "300"
                }
              ],
              "fija": false,
              "number": 8
            },
            {
              "cells": [
                {
                  "ref": "E9",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "F9",
                  "selected": true,
                  "value": "50"
                }
              ],
              "fija": false,
              "number": 9
            }
          ],
          "selection": "F2:F9",
          "sheet": "Sales"
        },
        "tipo": "hoja"
      }
    ],
    "ensena": "funcion-average",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Confundir una celda vacía con un cero. Sin tocar I9, piensa qué pasaría si estuviera vacía. AVERAGE dividiría 2000 entre 7 y daría aproximadamente 285.71."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/average",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La media reparte el total a partes iguales: es lo que tocaría a cada pedido si todos costaran lo mismo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El total de 2100 se reparte entre los 8 pedidos y toca a 262.5 cada uno. Esa es la media.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "total 2100"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "total 2100",
                  "hasta": "entre 8 pedidos",
                  "rotulo": "se reparte"
                }
              ],
              "nodos": [
                {
                  "rotulo": "entre 8 pedidos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "entre 8 pedidos",
                  "hasta": "262.5 cada uno",
                  "rotulo": "da"
                }
              ],
              "nodos": [
                {
                  "rotulo": "262.5 cada uno"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "total 2100 → entre 8 pedidos: se reparte",
            "entre 8 pedidos → 262.5 cada uno: da"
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
            "value": "A calcular la media de un rango con AVERAGE."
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
            "value": "Dos tiendas pueden sumar el mismo importe con cantidades distintas de pedidos. Para comparar el importe por pedido, necesitas la media."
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
            "value": "Antes de calcular la media, distingue un importe de cero de un importe que falta. De eso depende entre cuántos divides."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/average-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Obtendrías 250. El total bajaría a 2000 y seguirías dividiendo entre 8 porque el 0 cuenta."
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
            "value": "=AVERAGE(tSales[unit_price])"
          },
          {
            "type": "text",
            "value": " da 156.25. Los ocho precios suman 1250 y cada fila aporta un precio, sin importar cuántas unidades se pidieron."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "AVERAGE",
      "PROMEDIO"
    ],
    "titulo": "AVERAGE"
  },
  "analisis-de-datos/excel/agregaciones/count": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En tSales, status guarda el estado de cada pedido. Hay seis completados, uno cancelado y uno pendiente. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=COUNT(tSales[status])"
          },
          {
            "type": "text",
            "value": "?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las tres primeras fechas de order_date son el 5, el 10 y el 20 de enero de 2026. En status se lee completed, completed y cancelled.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_date",
                  "resaltada": false
                },
                {
                  "nombre": "status",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "2026-01-05"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2026-01-10"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2026-01-20"
                  },
                  {
                    "resaltada": false,
                    "valor": "cancelled"
                  }
                ]
              ],
              "nombre": "fechas y estados de tSales"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un rango, la función COUNT cuenta las celdas que contienen números, incluidas las fechas que Excel reconoce. Omite las celdas vacías, el texto, los valores lógicos y los errores. En español se llama CONTAR."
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
                        "value": "En Scratch, ve a A131. Para contar toda la columna de números de pedido, escribe la fórmula con la referencia estructurada de order_id."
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
              "code": "=COUNT(tSales[order_id])",
              "exampleId": "analisis-de-datos/excel/agregaciones/count/1",
              "exampleTitle": "Contar pedidos",
              "language": "excel",
              "probar": true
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
                        "value": "Pulsa Entrar y vuelve a seleccionar A131."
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
        "id": "analisis-de-datos/excel/agregaciones/count/1",
        "resultado": [
          {
            "datos": {
              "code": "8",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A131, seleccionada, muestra 8, y la barra de fórmulas, resaltada, muestra =COUNT(tSales[order_id]).",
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
                        "ref": "A131",
                        "selected": true,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B131",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 131
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A132",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B132",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 132
                  }
                ],
                "selection": "A131",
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
                  "valor": "A131"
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
                  "valor": "=COUNT(tSales[order_id])"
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
                "value": "Hay ocho pedidos. Cada fila de la columna order_id tiene un número, así que las ocho cuentan."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna order_date contiene ocho fechas. El 5 de febrero se repite. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=COUNT(tSales[order_date])"
          },
          {
            "type": "text",
            "value": " y por qué?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-count",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar la columna de pedidos sin revisar si los números están guardados como texto. Si uno de los ocho lo estuviera, COUNT devolvería 7."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/count",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Fíjate en la primera fila de datos. Excel puede hacer cuentas con 101. En cambio, trata C1 como texto, aunque lleve una cifra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En los tres primeros pedidos de tSales, COUNT cuenta los números 101, 102 y 103 de order_id y da 3, resaltado. Los códigos C1, C2 y C1 de customer_id son texto y el recuento da 0.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "customer_id",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "C1"
                  }
                ]
              ],
              "nombre": "tres pedidos de tSales"
            },
            {
              "columnas": [
                {
                  "nombre": "columna",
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
                    "resaltada": true,
                    "valor": "order_id"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "customer_id"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ]
              ],
              "nombre": "COUNT en esas tres filas"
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
            "value": "A contar cuántas celdas de un rango tienen un número."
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
            "value": "Cada pedido tiene un número en order_id y un código de cliente en customer_id. ¿Cuál de las dos columnas te sirve para contar pedidos con COUNT?"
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
            "value": "Para contar pedidos con COUNT, elige una columna con un número por pedido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/count-function",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/fecha-como-numero"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 0. Las ocho celdas contienen texto, aunque todas estén llenas."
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
            "value": "Da 8. «Fecha como número» explica cómo almacena Excel las fechas para hacer cálculos con ellas. Cada fecha cuenta como un número, incluso cuando aparece dos veces."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNT",
      "CONTAR"
    ],
    "titulo": "COUNT"
  },
  "analisis-de-datos/excel/agregaciones/counta-y-countblank": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTA(tCustomers[name])"
          },
          {
            "type": "text",
            "value": " en la columna de nombres?"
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
            "value": "La función COUNTA cuenta las celdas con datos, incluido el texto. En español se llama CONTARA. COUNTBLANK cuenta las celdas vacías y en español se llama CONTAR.BLANCO."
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
                        "value": "En Scratch, usa la referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tCustomers[country]"
                      },
                      {
                        "type": "text",
                        "value": " para revisar la columna de países. Escribe la primera fórmula en A141 y la segunda en A142."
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
              "code": "=COUNTA(tCustomers[country])\n=COUNTBLANK(tCustomers[country])",
              "exampleId": "analisis-de-datos/excel/agregaciones/counta-y-countblank/1",
              "exampleTitle": "Contar países registrados",
              "language": "excel",
              "probar": true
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
                        "value": "Pulsa Entrar y vuelve a seleccionar A142. En la práctica de la web verás los dos resultados en A1 y A11."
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
        "id": "analisis-de-datos/excel/agregaciones/counta-y-countblank/1",
        "resultado": [
          {
            "datos": {
              "code": "4\n1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A141 muestra 4 y A142, seleccionada, 1. La barra de fórmulas, resaltada, muestra =COUNTBLANK(tCustomers[country]).",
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
                        "ref": "A141",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B141",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 141
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A142",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B142",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 142
                  }
                ],
                "selection": "A142",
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
                  "valor": "A142"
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
                  "valor": "=COUNTBLANK(tCustomers[country])"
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
                "value": "Cuatro clientes tienen el país registrado. Solo falta el de Leo, en C5."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar países registrados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Leads hay correos repetidos. ¿Qué fórmula cuenta todas las celdas con correo y qué resultado da?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna email de tLeads contiene los correos de Ana, Luis, Ana, Eva y Ana en ese orden. Las tres apariciones del correo de Ana son idénticas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "email",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "luis@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "eva@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  }
                ]
              ],
              "nombre": "correos de tLeads"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "funcion-counta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar un espacio donde falta el país. La celda parece vacía, pero contiene texto. En ese caso COUNTA daría 5 y COUNTBLANK daría 0."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/counta-y-countblank",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Recorre la columna country de la tabla tCustomers. Por cada cliente marca una de dos casillas, «tiene país» o «falta el país»."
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
          "descripcion": "La tabla tCustomers ocupa A1:C6 de Customers. Se ven name y country. Ana, Luis y Eva tienen Mexico y Marta tiene Spain. La celda C5, junto a Leo, está seleccionada y vacía.",
          "hoja": {
            "columns": [
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Customers",
            "propuesta": null,
            "relleno": null,
            "rows": [
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "name"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "country"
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
                    "ref": "B2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Ana"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Mexico"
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
                    "ref": "B3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Luis"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Mexico"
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
                    "ref": "B4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Marta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Spain"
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
                    "ref": "B5",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Leo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C5",
                    "selected": true,
                    "tabla": "fila",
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
                    "ref": "B6",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Eva"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C6",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Mexico"
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "C5",
            "tabla": "A1:C6"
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
              "valor": "C5"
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
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": ""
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
              "activa": "Customers",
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
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A contar cuántas celdas tienen datos y cuántas están vacías."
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
            "value": "Quieres saber a cuántos clientes les falta el país. COUNT no sirve, porque los países son texto."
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
            "value": "Usa COUNTA para saber cuántas respuestas llegaron y COUNTBLANK para saber cuántas faltan."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/counta-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 5 porque todos los clientes tienen nombre, incluido Leo."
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
            "value": "=COUNTA(tLeads[email])"
          },
          {
            "type": "text",
            "value": " da 5. Cada aparición ocupa una celda, así que el correo de Ana cuenta tres veces."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNTA",
      "CONTARA",
      "COUNTBLANK",
      "CONTAR.BLANCO"
    ],
    "titulo": "COUNTA y COUNTBLANK"
  },
  "analisis-de-datos/excel/agregaciones/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales seleccionas los tres importes de I3 a I5. ¿Qué suma muestra la barra de estado?"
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
                "value": "agregación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " resume varios valores en uno. La suma da el total, la media reparte el total a partes iguales y el recuento dice cuántas celdas tienen datos. MAX y MIN también son agregaciones."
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
                        "value": "En la tabla de Excel tSales de la hoja Sales, arrastra desde E2 hasta E9 para seleccionar las cantidades de la columna quantity."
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
                        "value": "Mira la barra de estado, debajo de las pestañas de las hojas. Si falta algún cálculo, haz clic derecho en la barra y márcalo en la lista."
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
        "id": "analisis-de-datos/excel/agregaciones/definicion/1",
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
              "descripcion": "En Sales se ven las columnas E y F de la tabla A1:I9. La selección abarca E2:E9. E2 es la celda activa y la barra de fórmulas muestra 2. La barra de estado resaltada muestra Promedio 2.125, Recuento 8 y Suma 17.",
              "hoja": {
                "columns": [
                  "E",
                  "F"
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
                        "ref": "E1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "quantity"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "unit_price"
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
                        "ref": "E2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "100"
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
                        "ref": "E3",
                        "selected": true,
                        "tabla": "fila",
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "300"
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
                        "ref": "E4",
                        "selected": true,
                        "tabla": "banda",
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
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
                        "ref": "E5",
                        "selected": true,
                        "tabla": "fila",
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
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
                        "ref": "E6",
                        "selected": true,
                        "tabla": "banda",
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "50"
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
                        "ref": "E7",
                        "selected": true,
                        "tabla": "fila",
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "50"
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
                        "ref": "E8",
                        "selected": true,
                        "tabla": "banda",
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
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
                        "ref": "E9",
                        "selected": true,
                        "tabla": "fila",
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "50"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "E2:E9",
                "tabla": "A1:I9"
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
                  "valor": "E2"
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
                  "valor": "2"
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
                  "resaltada": false,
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
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Promedio: 2.125   Recuento: 8   Suma: 17"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los 8 pedidos suman 17 unidades. Al dividir 17 entre 8 obtienes el promedio de 2.125 unidades por pedido. Aquí entran todos los pedidos, incluso el cancelado y el pendiente."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Cantidades de un vistazo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Products, selecciona B2:B4. Cada producto tiene escrito su nombre. ¿Qué dato de la barra te dice cuántos productos hay y cuánto marca?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "agregacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Buscar el total en la hoja tras cambiar de selección. La barra refleja la selección actual. Para que el total quede en una celda y se actualice con los datos, escribe una fórmula."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al pesar una bolsa de fruta lees un solo peso para todas las piezas. Con los pedidos también puedes obtener un resumen de toda la lista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las ocho cantidades de quantity se resumen de tres maneras. La suma da 17, la media 2.125 y el recuento 8.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "2, 1, 2, 3, 2, 4, 1, 2"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "2, 1, 2, 3, 2, 4, 1, 2",
                  "hasta": "suma · media · cuántos",
                  "rotulo": "se resumen"
                }
              ],
              "nodos": [
                {
                  "rotulo": "suma · media · cuántos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "suma · media · cuántos",
                  "hasta": "17 · 2.125 · 8",
                  "rotulo": "dan"
                }
              ],
              "nodos": [
                {
                  "rotulo": "17 · 2.125 · 8"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "2, 1, 2, 3, 2, 4, 1, 2 → suma · media · cuántos: se resumen",
            "suma · media · cuántos → 17 · 2.125 · 8: dan"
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
            "value": "A resumir muchos valores en un solo número con la barra de estado de Excel."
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
            "value": "En Sales hay ocho pedidos. ¿Cuántas unidades se pidieron en total y cuántas por pedido, en promedio?"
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
            "value": "Para saber cuánto hay en total, mira la suma. Para saber cuánto toca a cada uno, mira la media."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/learn-more-about-sum",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Muestra 1200 porque suma 300, 600 y 300."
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
            "value": "El recuento marca 3. Cada nombre ocupa una celda y la selección deja fuera el encabezado de B1."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "agregación",
      "agregaciones"
    ],
    "titulo": "Agregaciones"
  },
  "analisis-de-datos/excel/agregaciones/large-y-small": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira los ocho importes de Sales. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=LARGE(tSales[amount],7)"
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
            "value": "En "
          },
          {
            "type": "inlineCode",
            "value": "LARGE(rango, k)"
          },
          {
            "type": "text",
            "value": ", k es el puesto. La función devuelve el valor de ese puesto contando desde el mayor. "
          },
          {
            "type": "inlineCode",
            "value": "SMALL(rango, k)"
          },
          {
            "type": "text",
            "value": " cuenta desde el menor. Ambas empiezan en 1 y cuentan las repeticiones. En español se llaman K.ESIMO.MAYOR y K.ESIMO.MENOR."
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
                        "value": "En Scratch, selecciona A171 y escribe la fórmula. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " aporta los ocho importes y el 2 pide el segundo puesto."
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
              "code": "=LARGE(tSales[amount],2)",
              "exampleId": "analisis-de-datos/excel/agregaciones/large-y-small/1",
              "exampleTitle": "Segundo importe mayor",
              "language": "excel",
              "probar": true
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
                        "value": "Pulsa Entrar y selecciona de nuevo A171."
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
        "id": "analisis-de-datos/excel/agregaciones/large-y-small/1",
        "resultado": [
          {
            "datos": {
              "code": "300",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A171, seleccionada, muestra 300, y la barra de fórmulas, resaltada, muestra =LARGE(tSales[amount],2).",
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
                        "ref": "A171",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B171",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 171
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A172",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B172",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 172
                  }
                ],
                "selection": "A171",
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
                  "valor": "A171"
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
                  "valor": "=LARGE(tSales[amount],2)"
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
                "value": "Detrás del 600 viene el 300. Si A171 tiene el formato de número de I2, verás $300.00. La tabla original conserva su orden."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Segundo importe mayor"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula da el tercer importe más bajo y cuánto es?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-large",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Contar solo importes distintos y elegir 200 para el tercer puesto. "
          },
          {
            "type": "inlineCode",
            "value": "=LARGE(tSales[amount],3)"
          },
          {
            "type": "text",
            "value": " da 300 porque hay varios pedidos de ese importe."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/large-y-small",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina los importes ordenados de mayor a menor. Para encontrar el segundo, recorre la lista desde arriba y detente en la segunda fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "De mayor a menor, los importes son 600, 300, 300, 300 y 200 en los cinco primeros puestos. El puesto 2, 300, va resaltado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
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
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ]
              ],
              "nombre": "amount de mayor a menor"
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
            "value": "A encontrar el número que ocupa un puesto concreto, contando desde el mayor o desde el menor."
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
            "value": "Con MIN y MAX ya encontraste los valores extremos. ¿Cómo obtienes el segundo importe más alto si hay empates?"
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
            "value": "Elige el extremo por el que empiezas a contar y avanza un puesto por cada número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/large-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 100. Después de 600 vienen tres importes de 300, dos de 200 y dos de 100. El primero de los dos 100 ocupa el puesto 7."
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
            "value": "=SMALL(tSales[amount],3)"
          },
          {
            "type": "text",
            "value": " da 200. Desde el menor, los dos primeros importes son 100 y el siguiente es 200."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "LARGE",
      "SMALL",
      "K.ESIMO.MAYOR",
      "K.ESIMO.MENOR"
    ],
    "titulo": "LARGE y SMALL"
  },
  "analisis-de-datos/excel/agregaciones/min-y-max": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira en Sales qué pedidos tienen una sola unidad. ¿Qué números de pedido son y cómo los encontraste?"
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
            "value": "El mínimo y el máximo son los "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "valores extremos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ". MIN devuelve el número menor y MAX devuelve el mayor. En un rango ambas funciones ignoran las celdas vacías, el texto y los valores lógicos."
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
                        "value": "En Scratch, escribe la primera fórmula en A151 y la segunda en A152. Las dos usan la referencia estructurada de la columna quantity."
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
              "code": "=MIN(tSales[quantity])\n=MAX(tSales[quantity])",
              "exampleId": "analisis-de-datos/excel/agregaciones/min-y-max/1",
              "exampleTitle": "Unidades por pedido",
              "language": "excel",
              "probar": true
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
                        "value": "Pulsa Entrar y vuelve a seleccionar A152."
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
        "id": "analisis-de-datos/excel/agregaciones/min-y-max/1",
        "resultado": [
          {
            "datos": {
              "code": "1\n4",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A151 muestra 1 y A152, seleccionada, muestra 4. La barra de fórmulas resaltada contiene =MAX(tSales[quantity]).",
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
                        "ref": "A151",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B151",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 151
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A152",
                        "selected": true,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B152",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 152
                  }
                ],
                "selection": "A152",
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
                  "valor": "A152"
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
                  "valor": "=MAX(tSales[quantity])"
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
                "value": "Dos pedidos llevan una sola unidad y uno lleva cuatro. Aunque haya dos pedidos con el mínimo, MIN devuelve un solo 1."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Unidades por pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuánto separa al precio unitario más alto del más bajo? Escribe una sola fórmula."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "valor-extremo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tratar una cantidad vacía como si fuese 0. MIN omite el hueco. Si hubiera un 0 escrito, ese sería el mínimo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/min-y-max",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si ordenaras las cantidades de menor a mayor, los valores extremos quedarían en las dos puntas. En la tabla puedes encontrarlos sin ordenar nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En tSales, junto a los precios unitarios, aparecen las cantidades 2, 1, 2, 3, 2, 4, 1 y 2. Se resaltan las dos cantidades de 1 unidad y la única de 4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quantity",
                  "resaltada": false
                },
                {
                  "nombre": "unit_price",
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
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "cantidades y precios de tSales"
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
            "value": "A encontrar el valor más bajo y el más alto de una columna, aunque se repitan."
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
            "value": "Ya usaste MAX y MIN con columnas de una tabla de Excel. Ahora quieres saber cuántas unidades llevan los pedidos más pequeños y los más grandes. ¿Puede haber varios pedidos con el mismo mínimo?"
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
            "value": "Un mismo extremo puede corresponder a varias filas. Revisa la tabla si necesitas identificar todas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/max-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Son el 102 y el 107. MIN indica la cantidad. Para identificar los pedidos, busca el 1 en la columna E y lee la columna A de esas mismas filas, la 3 y la 8."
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
            "value": "=MAX(tSales[unit_price])-MIN(tSales[unit_price])"
          },
          {
            "type": "text",
            "value": " da 250. Del precio más alto, 300, se resta el más bajo, 50."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "valor extremo",
      "valores extremos"
    ],
    "titulo": "MIN y MAX"
  },
  "analisis-de-datos/excel/agregaciones/product": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=PRODUCT(Sales!E3:F3)"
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
            "value": "La función PRODUCT multiplica los números que recibe. Admite números sueltos, celdas y rangos. Dentro de un rango omite las celdas vacías, el texto y los valores lógicos. En español se llama PRODUCTO."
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
                        "value": "En Scratch, selecciona A161. Escribe la fórmula para el pedido 101. El rango E2:F2 toma de Sales solo la cantidad y el precio de ese pedido."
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
              "code": "=PRODUCT(Sales!E2:F2)",
              "exampleId": "analisis-de-datos/excel/agregaciones/product/1",
              "exampleTitle": "Calcular importe",
              "language": "excel",
              "probar": true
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
                        "value": "Pulsa Entrar y vuelve a seleccionar A161. Observa que B161, a la derecha, está vacía."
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
        "id": "analisis-de-datos/excel/agregaciones/product/1",
        "resultado": [
          {
            "datos": {
              "code": "200",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A161, seleccionada, muestra 200 y B161 está vacía. La barra de fórmulas resaltada muestra =PRODUCT(Sales!E2:F2).",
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
                        "ref": "A161",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B161",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 161
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A162",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B162",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 162
                  }
                ],
                "selection": "A161",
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
                  "valor": "A161"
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
                  "valor": "=PRODUCT(Sales!E2:F2)"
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
                "value": "2 por 100 da 200, el importe del pedido 101."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula da el importe del pedido 104 con un 10% de descuento?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-product",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Suponer que una celda vacía siempre anula el producto. Desde Scratch, con B161 de esa hoja vacía, "
          },
          {
            "type": "inlineCode",
            "value": "=Sales!E2*B161"
          },
          {
            "type": "text",
            "value": " da 0. En cambio, "
          },
          {
            "type": "inlineCode",
            "value": "=PRODUCT(Sales!E2,B161)"
          },
          {
            "type": "text",
            "value": " omite B161 y devuelve el 2 de Sales."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/product",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "SUM suma los números de un rango. PRODUCT los multiplica. Para dos unidades de 50, el cálculo es 2 por 50."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En el pedido 105, E6 contiene 2 unidades y F6 un precio de 50. La fórmula =PRODUCT(Sales!E6:F6) multiplica ambos números y da 100.",
          "operacion": "multiplicar cantidad y precio",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quantity",
                  "resaltada": false
                },
                {
                  "nombre": "unit_price",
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
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "pedido 105"
            },
            {
              "columnas": [
                {
                  "nombre": "fórmula",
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
                    "valor": "=PRODUCT(Sales!E6:F6)"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "PRODUCT"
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
            "value": "A multiplicar todos los números de un rango con PRODUCT."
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
            "value": "En cada pedido, la cantidad y el precio unitario están uno junto al otro. ¿Cómo calculas el importe con un solo rango?"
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
            "value": "En PRODUCT, un cero escrito sí hace que el producto sea cero. Una celda vacía se queda fuera del cálculo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/product-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 300 porque el pedido 102 lleva una unidad de 300."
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
            "value": "=PRODUCT(Sales!E5:F5,90%)"
          },
          {
            "type": "text",
            "value": " da 270. Son 3 unidades de 100 y, tras descontar el 10%, pagas el 90% de 300."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "PRODUCT",
      "PRODUCTO"
    ],
    "titulo": "PRODUCT"
  },
  "analisis-de-datos/excel/agregaciones/subtotal": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin volver a ocultar filas, mira la imagen anterior. ¿Cuánto habría dado "
          },
          {
            "type": "inlineCode",
            "value": "=SUBTOTAL(9,tSales[amount])"
          },
          {
            "type": "text",
            "value": " con las filas 4 y 8 ocultas?"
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
            "value": "La función SUBTOTAL se llama SUBTOTALES en español. Su primer argumento elige el cálculo. Tanto 9 como 109 suman. El 109 es el que viste en la fila de totales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los códigos del 1 al 11 incluyen las filas ocultas a mano. Del 101 al 111 las omiten. Así, 4 y 104 buscan el máximo, pero solo 104 deja fuera esas filas. Los dos grupos excluyen las filas que aparta un filtro, que aprenderás a usar más adelante."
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
                        "value": "En Sales, haz clic derecho en el número de fila 4, a la izquierda, y elige Ocultar. Repite con el número 8. Las demás filas conservan su número."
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
                        "value": "Selecciona A2. Comprueba que la numeración salta del 3 al 5 y del 7 al 9."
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
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "En Sales, tras elegir Ocultar en las filas 4 y 8, la columna A muestra el encabezado order_id y los pedidos 101, 102, 104, 105, 106 y 108. Faltan los pedidos 103 y 107. A2 está seleccionada y la barra de fórmulas muestra 101.",
              "hoja": {
                "columns": [
                  "A"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "ocultas": [
                  4,
                  8
                ],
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
                        "tabla": "encabezado",
                        "value": "order_id"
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
                        "selected": true,
                        "tabla": "banda",
                        "value": "101"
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
                        "ref": "A5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "104"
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
                        "tabla": "fila",
                        "value": "105"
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
                        "tabla": "banda",
                        "value": "106"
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
                        "ref": "A9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "108"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "A2",
                "tabla": "A1:I9"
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
                  "valor": "A2"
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
                  "valor": "101"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Scratch, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUBTOTAL(109,tSales[amount])"
                      },
                      {
                        "type": "text",
                        "value": " en A181. La referencia estructurada abarca todos los importes y el 109 indica que solo se sumen los visibles."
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
                        "value": "En A182 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM(tSales[amount])"
                      },
                      {
                        "type": "text",
                        "value": ". Pulsa Entrar y vuelve a seleccionar A181."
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
        "id": "analisis-de-datos/excel/agregaciones/subtotal/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A181, seleccionada de nuevo, muestra 1200, y la barra de fórmulas, resaltada, muestra =SUBTOTAL(109,tSales[amount]). A182 muestra 2100. Al elegir Mostrar en Sales, A181 también volverá a 2100.",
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
                        "ref": "A181",
                        "selected": true,
                        "tabla": null,
                        "value": "1200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B181",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 181
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A182",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B182",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 182
                  }
                ],
                "selection": "A181",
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
                  "valor": "A181"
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
                  "valor": "=SUBTOTAL(109,tSales[amount])"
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
                "value": "SUBTOTAL deja fuera los 600 del pedido 103 y los 300 del 107. Quedan 1200. SUM conserva los 2100. Según el formato de número, puedes ver $1,200.00 y $2,100.00."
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
                    "value": "Vuelve a mostrar las filas ahora."
                  }
                ],
                "type": "strong"
              },
              {
                "type": "text",
                "value": " En Sales, haz clic en el número de fila 3 y arrastra hasta el 9. Haz clic derecho en uno de los números seleccionados y elige Mostrar. Comprueba que vuelven el 4 y el 8 y que en Scratch tanto A181 como A182 dan 2100."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar completados visibles"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin cambiar la hoja, imagina de nuevo las filas 4 y 8 ocultas. ¿Qué devolvería "
          },
          {
            "type": "inlineCode",
            "value": "=SUBTOTAL(104,tSales[amount])"
          },
          {
            "type": "text",
            "value": "?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-subtotal",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pensar que 109 reconoce qué pedidos están completados. Solo comprueba qué filas se ven. Al mostrar las dos filas, vuelve a incluirlas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/subtotal",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que tapas con una hoja de papel los dos pedidos sin completar. Con el código 109, SUBTOTAL suma lo que queda a la vista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con los pedidos 103 y 107 ocultos, se ven seis pedidos completados que suman 1200. SUBTOTAL con 109 da 1200, resaltado; SUM sigue dando 2100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "pedidos completados de tSales"
            },
            {
              "columnas": [
                {
                  "nombre": "función",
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
                    "resaltada": true,
                    "valor": "SUBTOTAL con 109"
                  },
                  {
                    "resaltada": true,
                    "valor": "1200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "SUM"
                  },
                  {
                    "resaltada": false,
                    "valor": "2100"
                  }
                ]
              ],
              "nombre": "totales de amount"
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
            "value": "A sumar solo los importes de las filas visibles y a recuperar el total de todos los pedidos."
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
            "value": "El pedido 103 se canceló y el 107 sigue pendiente. Quieres sumar los pedidos completados sin borrar los otros dos de Sales."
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
            "value": "Para excluir las filas que ocultaste a mano, suma 100 al código del cálculo. Para sumar, pasa de 9 a 109."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/subtotal-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Habría dado 2100. El 9 incluye las filas ocultas a mano."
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
            "value": "Devolvería 300. El código 104 busca el máximo visible. El único 600 pertenece al pedido 103, que estaba oculto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUBTOTAL",
      "SUBTOTALES"
    ],
    "titulo": "SUBTOTAL"
  },
  "analisis-de-datos/excel/agregaciones/sum": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuánto da "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(tSales[unit_price])"
          },
          {
            "type": "text",
            "value": "? ¿Por qué difiere del total de los pedidos?"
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
            "value": "La función SUM suma números, referencias a celdas o rangos. Si das varios argumentos, sepáralos con comas. Dentro de un rango ignora el texto y las celdas vacías. En Excel en español se llama SUMA."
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
                        "value": "En la hoja Scratch de Excel, selecciona A111 y escribe esta fórmula. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " toma los importes de toda la tabla."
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
              "code": "=SUM(tSales[amount])",
              "exampleId": "analisis-de-datos/excel/agregaciones/sum/1",
              "exampleTitle": "Sumar pedidos",
              "language": "excel",
              "probar": true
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
                        "value": "Pulsa Entrar y vuelve a seleccionar A111 para ver la fórmula en la barra."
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
                "value": "En la práctica de la web, la misma fórmula se abre en A1 de Scratch."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/agregaciones/sum/1",
        "resultado": [
          {
            "datos": {
              "code": "2100",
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
              "descripcion": "Excel en la hoja Scratch tras pulsar Entrar y seleccionar A111 de nuevo. La pestaña Inicio está en la cinta. A111, seleccionada, muestra 2100 con el formato General, y la barra de fórmulas, resaltada, muestra =SUM(tSales[amount]).",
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
                        "ref": "A111",
                        "selected": true,
                        "tabla": null,
                        "value": "2100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B111",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 111
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A112",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B112",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 112
                  }
                ],
                "selection": "A111",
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
                  "valor": "A111"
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
                  "valor": "=SUM(tSales[amount])"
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
                "value": "Los ocho importes suman 2100, igual que en la fila de totales. Si ves $2,100.00, el resultado tiene el formato de número de I2. Para verlo como en la imagen, elige General en Inicio."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula da el total de los pedidos 101 a 104, y cuánto es?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-sum",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Guardar 300 como texto al escribir un apóstrofo delante. SUM ignora esa celda. Si ocurriera en uno de los pedidos de 300, el total bajaría de 2100 a 1800."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/agregaciones/sum",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En vez de escribir 200 + 300 + 600, puedes indicar a SUM dónde están esos tres importes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los pedidos 101, 102 y 103 tienen precios unitarios de 100, 300 y 300. La columna resaltada, amount, recoge sus importes de 200, 300 y 600. La fórmula =SUM(Sales!I2:I4) los suma y da 1100.",
          "operacion": "sumar los tres importes",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "unit_price",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "tres importes"
            },
            {
              "columnas": [
                {
                  "nombre": "fórmula",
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
                    "valor": "=SUM(Sales!I2:I4)"
                  },
                  {
                    "resaltada": false,
                    "valor": "1100"
                  }
                ]
              ],
              "nombre": "suma"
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
            "value": "A sumar un rango con SUM y dejar el total en una celda."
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
            "value": "Quieres tener a la vista el importe total aunque cambies de selección. Con SUM el resultado se queda en una celda y se actualiza al cambiar los datos."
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
            "value": "Para sumar una columna que puede crecer, usa su nombre en la tabla. Para sumar solo una parte, indica sus celdas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/sum-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 1250. Suma el precio de una unidad por fila. El importe de cada pedido también tiene en cuenta cuántas unidades se pidieron."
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
            "value": "=SUM(Sales!I2:I5)"
          },
          {
            "type": "text",
            "value": " da 1400. El rango termina en I5 porque solo interesan los primeros cuatro pedidos, de 200, 300, 600 y 300."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUM",
      "SUMA"
    ],
    "titulo": "SUM"
  }
};
