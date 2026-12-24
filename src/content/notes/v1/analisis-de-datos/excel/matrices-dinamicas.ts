// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/matrices-dinamicas/choosecols-y-chooserows": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si pides 9 y después 1, ¿cómo se leerá cada fila?"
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
            "value": "CHOOSECOLS (ELEGIRCOLS) recibe un rango y, detrás, las posiciones de las columnas que quieres. CHOOSEROWS (ELEGIRFILAS) hace lo mismo con filas. La posición 1 es la primera del rango y la -1 es la última."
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
                        "value": "Abre Sales y localiza el rango A2:I3. Empieza en el pedido 101 y termina en el importe del 102. Cuenta sus columnas desde la A. La I es la novena."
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
                        "value": "En A1211 de Scratch escribe CHOOSECOLS. El primer argumento, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Sales!A2:I3"
                      },
                      {
                        "type": "text",
                        "value": ", es el rango con el nombre de su hoja y un signo de exclamación delante. Los otros dos son las posiciones 1 y 9. Deja libre un bloque de dos filas por dos columnas desde esa celda. Pulsa Entrar y selecciona A1211."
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
              "code": "=CHOOSECOLS(Sales!A2:I3,1,9)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/choosecols-y-chooserows/1",
              "exampleTitle": "Extraer número e importe de dos pedidos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/choosecols-y-chooserows/1",
        "resultado": [
          {
            "datos": {
              "code": "101\t200\n102\t300",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1211 muestra 101, B1211 muestra 200, A1212 muestra 102 y B1212 muestra 300. Con A1211 seleccionada, la barra de fórmulas muestra =CHOOSECOLS(Sales!A2:I3,1,9).",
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
                        "ref": "A1211",
                        "selected": true,
                        "tabla": null,
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1211",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
                      }
                    ],
                    "fija": false,
                    "number": 1211
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1212",
                        "selected": false,
                        "tabla": null,
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1212",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 1212
                  }
                ],
                "selection": "A1211",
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
                  "valor": "A1211"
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
                  "valor": "=CHOOSECOLS(Sales!A2:I3,1,9)"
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
                "value": "La primera posición aporta 101 y 102. La novena aporta 200 y 300. Se conservan juntas las dos cifras de cada pedido. El resultado ocupa dos filas y dos columnas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Extraer número e importe de dos pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "El rango A2:B6 de Customers contiene el código (customer_id) y el nombre (name) de cinco clientes. Están resaltadas la primera fila, con Ana, y la última, con Eva.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "customer_id",
                  "resaltada": false
                },
                {
                  "nombre": "name",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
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
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C4"
                  },
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "C5"
                  },
                  {
                    "resaltada": true,
                    "valor": "Eva"
                  }
                ]
              ],
              "nombre": "Customers"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cómo obtienes primero a Eva y luego a Ana, cada una con su código?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "posiciones-matriz",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=CHOOSECOLS(Sales!A2:I3,10)"
          },
          {
            "type": "text",
            "value": " devuelve "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ", error de valor. Ese rango tiene nueve columnas. Usa 9 o -1 para elegir la última."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/choosecols-y-chooserows",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Nueve personas forman una fila y las numeras de izquierda a derecha. Si llamas a la novena y después a la primera, se presentan en ese orden."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna A es la primera de A a I y contiene los números de pedido. La I es la novena y contiene los importes. El pedido 101 de la fila resaltada vale 200 y el 102 de la fila 3 vale 300.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fila",
                  "resaltada": false
                },
                {
                  "nombre": "A (1)",
                  "resaltada": false
                },
                {
                  "nombre": "I (9)",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "101"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "dos extremos de Sales"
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
            "value": "CHOOSECOLS y CHOOSEROWS están en Microsoft 365 y Excel 2024. En versiones anteriores, "
          },
          {
            "type": "inlineCode",
            "value": "=INDEX(Sales!A2:I3,1,9)"
          },
          {
            "type": "text",
            "value": " lee un solo dato, el importe del pedido 101."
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
            "value": "A elegir columnas o filas separadas y decidir en qué orden las presentarás."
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
            "value": "Un compañero necesita solo el número y el importe de los dos primeros pedidos. Entre esas columnas hay otras siete que le estorban."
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
            "value": "Cuenta las posiciones dentro del rango, no en la hoja. Escríbelas en el orden en que quieres leerlas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/choosecols-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera dirá 200 y 101, la segunda 300 y 102. Solo cambia el orden de las columnas."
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
            "value": "=CHOOSEROWS(Customers!A2:B6,5,1)"
          },
          {
            "type": "text",
            "value": " copia la quinta fila completa, C5 y Eva, y después la primera, C1 y Ana. La cabecera de la hoja queda fuera del rango."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "CHOOSECOLS",
      "ELEGIRCOLS",
      "CHOOSEROWS",
      "ELEGIRFILAS",
      "selección por posición"
    ],
    "titulo": "CHOOSECOLS y CHOOSEROWS"
  },
  "analisis-de-datos/excel/matrices-dinamicas/definicion": {
    "anticipa": [
      "funcion-unique"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si se agrega otro pedido pendiente, ¿cuántas celdas necesitará la lista?"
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
            "value": "Una matriz de resultados es un conjunto de valores dispuesto en filas y columnas. Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "matriz dinámica"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es la que produce una sola fórmula y cambia de tamaño cuando cambian los datos. En el ejemplo la produce UNIQUE (UNICOS), que devuelve los valores distintos. El derrame ocupa tantas celdas contiguas como necesita la lista."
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
                        "value": "En Sales, busca la columna status y lee sus palabras en orden. En la fórmula, la referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[status]"
                      },
                      {
                        "type": "text",
                        "value": " señala esa columna."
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
                        "value": "En la hoja de práctica Scratch, reserva tres celdas libres en vertical desde A1131. Escribe la fórmula solo en la primera, pulsa Entrar y vuelve a seleccionar A1131."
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
              "code": "=UNIQUE(tSales[status])",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/definicion/1",
              "exampleTitle": "Ver los estados de los pedidos una sola vez",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "completed\ncancelled\npending",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1131 muestra completed, A1132 muestra cancelled y A1133 muestra pending. Con A1131 seleccionada, la barra de fórmulas muestra =UNIQUE(tSales[status]).",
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
                        "ref": "A1131",
                        "selected": true,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1131",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1131
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1132",
                        "selected": false,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1132",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1132
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1133",
                        "selected": false,
                        "tabla": null,
                        "value": "pending"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1133",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1133
                  }
                ],
                "selection": "A1131",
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
                  "valor": "A1131"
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
                  "valor": "=UNIQUE(tSales[status])"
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
                "value": "Los tres estados se muestran en el orden en que aparecen por primera vez. Hay seis pedidos completados y el texto completed aparece una sola vez en la lista. En la web el resultado ocupa A1:A3."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ver los estados de los pedidos una sola vez"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La columna channel indica el canal de cada pedido (order_id). Online significa por internet y Store, en tienda.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "channel",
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
                    "valor": "Online"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  }
                ]
              ],
              "nombre": "Sales"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Obtén los canales de venta sin repetir y explica cuántas filas ocupa la lista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "matriz-dinamica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si escribes un dato en la segunda celda antes de introducir la fórmula, aparece "
          },
          {
            "type": "inlineCode",
            "value": "#SPILL!"
          },
          {
            "type": "text",
            "value": ", aviso de derrame bloqueado. En Excel en español el aviso es "
          },
          {
            "type": "inlineCode",
            "value": "#¡DESBORDAMIENTO!"
          },
          {
            "type": "text",
            "value": ". Conserva ese dato y elige una zona libre para la lista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Toma unas tarjetas en blanco. Lee los pedidos en orden y escribe una cada vez que encuentres un estado nuevo. Si ese estado ya tiene la suya, pasa al pedido siguiente."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La tabla de Sales muestra el número de pedido (order_id) y su estado (status). Los primeros casos de completed (completado), cancelled (cancelado) y pending (pendiente) están resaltados.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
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
                    "resaltada": true,
                    "valor": "101"
                  },
                  {
                    "resaltada": true,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
                    "valor": "cancelled"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "107"
                  },
                  {
                    "resaltada": true,
                    "valor": "pending"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "La práctica web empieza en A1 de Scratch. En Excel escribe la fórmula fuera de una tabla, porque dentro de ella el derrame no se permite. Las matrices dinámicas están en Microsoft 365, Excel 2021 y Excel 2024. Las versiones anteriores no reconocen UNIQUE y muestran un error."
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
            "value": "A obtener una lista de varios resultados con una única fórmula."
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
            "value": "La hoja tiene ocho pedidos. Para preparar el informe necesitas saber qué estados aparecen, aunque algunos se repitan muchas veces."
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
            "value": "Escribe la fórmula una sola vez y deja celdas libres debajo, porque el resultado puede crecer."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/unique-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seguirán siendo tres. Ya había una entrada para pending, que significa pendiente."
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
            "value": "=UNIQUE(tSales[channel])"
          },
          {
            "type": "text",
            "value": " devuelve Online y Store. El pedido 101 aporta el primer canal y el 102 el segundo. Los otros seis repiten uno de los dos, así que la lista ocupa dos filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "matriz dinámica",
      "matrices dinámicas",
      "matriz de resultados",
      "error DESBORDAMIENTO"
    ],
    "titulo": "Matrices dinámicas"
  },
  "analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador": {
    "anticipa": [
      "funcion-unique"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si aparece un cuarto estado distinto y A4 está libre, ¿qué mostrarán las dos fórmulas sin que las edites?"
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
            "value": "El operador de rango derramado es el signo "
          },
          {
            "type": "inlineCode",
            "value": "#"
          },
          {
            "type": "text",
            "value": ", la almohadilla o numeral. Se escribe justo después de la dirección de la primera celda de un derrame. "
          },
          {
            "type": "inlineCode",
            "value": "A1#"
          },
          {
            "type": "text",
            "value": " representa el resultado entero de la fórmula de A1. ROWS (FILAS) cuenta las filas de ese rango."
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
              "descripcion": "La columna status contiene el estado de cada pedido (order_id). En la fórmula, tSales es el nombre de esta tabla y tSales[status] señala la columna.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "order_id",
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
                        "valor": "101"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "102"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "103"
                      },
                      {
                        "resaltada": false,
                        "valor": "cancelled"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "104"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "105"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "106"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "107"
                      },
                      {
                        "resaltada": false,
                        "valor": "pending"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "108"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      }
                    ]
                  ],
                  "nombre": "tSales en Sales"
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
                        "value": "En ventas.xlsx abre Scratch. Si alguna celda de A1 a A11 tiene datos, añade una hoja nueva con el signo más (+). En A1 escribe la primera fórmula. UNIQUE lee los estados de la tabla tSales de Sales mediante la referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[status]"
                      },
                      {
                        "type": "text",
                        "value": " y elimina repeticiones."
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
                        "value": "Pulsa Entrar. En A11 escribe la segunda fórmula y vuelve a pulsar Entrar. Selecciona A11 y comprueba en la barra de fórmulas el signo que sigue a A1."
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
              "code": "=UNIQUE(tSales[status])\n=ROWS(A1#)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador/1",
              "exampleTitle": "Contar una lista que puede crecer",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador/1",
        "resultado": [
          {
            "datos": {
              "code": "completed\ncancelled\npending\n3",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1 muestra completed, A2 muestra cancelled, A3 muestra pending y A11 muestra 3. Con A11 seleccionada, la barra de fórmulas muestra =ROWS(A1#).",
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
                        "ref": "A1",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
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
                        "value": "cancelled"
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
                        "value": "pending"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 9
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 10
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A11",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B11",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 11
                  }
                ],
                "selection": "A11",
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
                  "valor": "A11"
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
                  "valor": "=ROWS(A1#)"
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
                "value": "La primera fórmula ocupa A1:A3 y la segunda cuenta esas tres filas. Las celdas A4:A10 se dejan libres para que el resultado pueda crecer."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar una lista que puede crecer"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La columna customer_id contiene el código del cliente de cada pedido (order_id). Hay ocho pedidos y varios códigos se repiten.",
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
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "C4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  }
                ]
              ],
              "nombre": "Sales"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los códigos van de C1 a C4. Son textos de la tabla, aunque parezcan direcciones de celda. En una hoja vacía quieres la lista de clientes sin repetir desde D1 y su recuento en F1. ¿Qué fórmula escribes en cada celda?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "referencia-derramada",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ROWS(A1)"
          },
          {
            "type": "text",
            "value": " da 1 porque recibe una sola celda. Para contar el resultado completo añade el signo "
          },
          {
            "type": "inlineCode",
            "value": "#"
          },
          {
            "type": "text",
            "value": " a la referencia."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina un marco que rodea la lista. Cuando aparece otra fila, el marco se estira con ella."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "A1, resaltada, inicia la lista. El marco rodea los tres estados, completed (completado), cancelled (cancelado) y pending (pendiente), que ocupan A1, A2 y A3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "estado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "A1"
                  },
                  {
                    "resaltada": true,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A2"
                  },
                  {
                    "resaltada": false,
                    "valor": "cancelled"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A3"
                  },
                  {
                    "resaltada": false,
                    "valor": "pending"
                  }
                ]
              ],
              "nombre": "marco de A1"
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
            "value": "En el libro de Excel también puedes escribir la segunda fórmula en B1. Queda al lado de la lista y fuera de su recorrido hacia abajo."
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
            "value": "A contar todas las filas generadas por una fórmula, aunque cambie el tamaño de la lista."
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
            "value": "Tu catálogo de estados puede recibir un estado nuevo. Quieres que el recuento crezca con la lista sin modificar la referencia."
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
            "value": "Añade el signo "
          },
          {
            "type": "inlineCode",
            "value": "#"
          },
          {
            "type": "text",
            "value": " a la primera celda para seguir el tamaño de la lista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/spilled-range-operator",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El derrame llegará hasta A4 y A11 mostrará 4. La referencia escrita seguirá siendo A1#."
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
            "value": "En D1, "
          },
          {
            "type": "inlineCode",
            "value": "=UNIQUE(tSales[customer_id])"
          },
          {
            "type": "text",
            "value": " muestra los cuatro códigos en D1:D4. En F1, "
          },
          {
            "type": "inlineCode",
            "value": "=ROWS(D1#)"
          },
          {
            "type": "text",
            "value": " da 4. Si entra un cliente nuevo, la lista crece y el recuento sube sin tocar F1."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "operador de rango derramado",
      "rango derramado",
      "ROWS",
      "FILAS"
    ],
    "titulo": "Derrame y operador #"
  },
  "analisis-de-datos/excel/matrices-dinamicas/filter": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué verás si la prueba es "
          },
          {
            "type": "inlineCode",
            "value": "tSales[amount]>900"
          },
          {
            "type": "text",
            "value": " y conservas el mismo aviso?"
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
            "value": "FILTER (FILTRAR) recibe el rango que quieres devolver y una prueba que da TRUE (verdadero) o FALSE (falso) en cada fila. Conserva las filas donde da TRUE. El tercer argumento es el valor que se muestra si ninguna fila cumple la condición."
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
                        "value": "En Sales busca las columnas order_id y status de la tabla tSales. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[order_id]"
                      },
                      {
                        "type": "text",
                        "value": " elige el número de pedido. La comparación "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[status]=\"cancelled\""
                      },
                      {
                        "type": "text",
                        "value": " comprueba el estado de cada fila."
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
                        "value": "En A1161 de Scratch escribe la fórmula con las dos partes en ese orden y añade el aviso "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"Sin pedidos\""
                      },
                      {
                        "type": "text",
                        "value": ". Deja libres las celdas de abajo, porque el derrame puede ocupar una por pedido. Pulsa Entrar y selecciona A1161."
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
              "code": "=FILTER(tSales[order_id],tSales[status]=\"cancelled\",\"Sin pedidos\")",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/filter/1",
              "exampleTitle": "Buscar pedidos cancelados",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/filter/1",
        "resultado": [
          {
            "datos": {
              "code": "103",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1161 muestra 103. Con A1161 seleccionada, la barra de fórmulas muestra =FILTER(tSales[order_id],tSales[status]=\"cancelled\",\"Sin pedidos\").",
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
                        "ref": "A1161",
                        "selected": true,
                        "tabla": null,
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1161",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1161
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1162",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1162",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1162
                  }
                ],
                "selection": "A1161",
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
                  "valor": "A1161"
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
                  "valor": "=FILTER(tSales[order_id],tSales[status]=\"cancelled\",\"Sin pedidos\")"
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
                "value": "El estado de la tercera fila de datos es el único que coincide con cancelled. FILTER toma de esa misma fila el número 103. La lista tiene una sola entrada."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Buscar pedidos cancelados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Necesitas contactar a quien tiene un pedido pendiente. ¿Cómo extraes el número del pedido con estado pending?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-filter",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=FILTER(tSales[order_id],tSales[amount]>900)"
          },
          {
            "type": "text",
            "value": " muestra "
          },
          {
            "type": "inlineCode",
            "value": "#CALC!"
          },
          {
            "type": "text",
            "value": ". Este error CALC, de cálculo, aparece porque ninguna fila pasa la prueba y la fórmula no dice qué mostrar en ese caso. Añade el aviso como tercer argumento."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/filter",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pon una marca junto a cada pedido cancelado. Lee los números marcados de arriba abajo y anótalos en otra hoja. La lista original se conserva."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna order_id indica el número de pedido, status su estado y amount su importe. Solo el 103, resaltado, figura como cancelled (cancelado). El 107 está pending (pendiente). Los demás están completed (completados).",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "status",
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
                    "valor": "completed"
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
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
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
                    "valor": "completed"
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
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "pending"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "FILTER está en Microsoft 365, Excel 2021 y Excel 2024."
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
            "value": "A obtener una lista de pedidos que cumplen una condición y mostrar un aviso si queda vacía."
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
            "value": "Vas a revisar los pedidos cancelados. Copiar a mano cada número desde una lista larga te obliga a repetir la tarea cuando entran más pedidos."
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
            "value": "Separa lo que quieres leer de la prueba que decide qué filas entran en la lista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/filter-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin pedidos. El importe mayor es 600, así que ninguna de las ocho filas pasa la prueba y se usa el tercer argumento."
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
            "value": "=FILTER(tSales[order_id],tSales[status]=\"pending\",\"Sin pedidos\")"
          },
          {
            "type": "text",
            "value": " devuelve 107. Solo la séptima fila cumple la condición."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "FILTER",
      "FILTRAR",
      "lista filtrada",
      "error CALC"
    ],
    "titulo": "FILTER"
  },
  "analisis-de-datos/excel/matrices-dinamicas/filter-con-varias-condiciones": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si sustituyes "
          },
          {
            "type": "inlineCode",
            "value": ">=300"
          },
          {
            "type": "text",
            "value": " por "
          },
          {
            "type": "inlineCode",
            "value": ">300"
          },
          {
            "type": "text",
            "value": ", ¿qué quedará en la lista?"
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
            "value": "En una cuenta, TRUE vale 1 y FALSE vale 0. Al multiplicar dos pruebas se obtiene 1 solo si las dos aciertan. Al sumarlas se obtiene 1 o 2 si acierta al menos una. FILTER conserva las filas cuya cuenta no es cero. Esa lista de resultados, uno por fila, se llama máscara booleana porque indica qué filas quedan a la vista."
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
                        "value": "En Sales, la tabla tSales guarda el pedido, el estado y el importe. La comparación "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[status]=\"completed\""
                      },
                      {
                        "type": "text",
                        "value": " comprueba la compra y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]>=300"
                      },
                      {
                        "type": "text",
                        "value": " admite también el límite de 300."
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
                        "value": "En A1171 de Scratch escribe FILTER con la referencia estructurada del pedido. Entre paréntesis coloca cada prueba. Usa "
                      },
                      {
                        "type": "inlineCode",
                        "value": "*"
                      },
                      {
                        "type": "text",
                        "value": " entre ellas y deja "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"Sin pedidos\""
                      },
                      {
                        "type": "text",
                        "value": " como aviso si ninguna fila pasa."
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
                        "value": "Deja espacio debajo de la fórmula para el derrame. Pulsa Entrar y selecciona A1171."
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
              "code": "=FILTER(tSales[order_id],(tSales[status]=\"completed\")*(tSales[amount]>=300),\"Sin pedidos\")",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/filter-con-varias-condiciones/1",
              "exampleTitle": "Extraer ventas completadas de al menos 300",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/filter-con-varias-condiciones/1",
        "resultado": [
          {
            "datos": {
              "code": "102\n104",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1171 muestra 102 y A1172 muestra 104. Con A1171 seleccionada, la barra de fórmulas muestra =FILTER(tSales[order_id],(tSales[status]=\"completed\")*(tSales[amount]>=300),\"Sin pedidos\").",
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
                        "ref": "A1171",
                        "selected": true,
                        "tabla": null,
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1171",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1171
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1172",
                        "selected": false,
                        "tabla": null,
                        "value": "104"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1172",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1172
                  }
                ],
                "selection": "A1171",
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
                  "valor": "A1171"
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
                  "valor": "=FILTER(tSales[order_id],(tSales[status]=\"completed\")*(tSales[amount]>=300),\"Sin pedidos\")"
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
                "value": "En el 102 y el 104 aciertan las dos pruebas y 1 por 1 da 1. El 103 llega al importe, pero está cancelado, y 0 por 1 da 0. Con el 107 pasa lo mismo porque está pendiente. Los demás están completados y se quedan por debajo de 300, así que 1 por 0 da 0."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Extraer ventas completadas de al menos 300"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para revisar incidencias, busca los pedidos cancelados o pendientes, sea cual sea su importe. ¿Cómo combinas las pruebas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "condiciones-filter",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al cambiar "
          },
          {
            "type": "inlineCode",
            "value": "*"
          },
          {
            "type": "text",
            "value": " por "
          },
          {
            "type": "inlineCode",
            "value": "+"
          },
          {
            "type": "text",
            "value": " se admiten los ocho números. Los pedidos completados pasan por su estado y los otros dos por su importe. Recupera "
          },
          {
            "type": "inlineCode",
            "value": "*"
          },
          {
            "type": "text",
            "value": " para exigir los dos aciertos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/filter-con-varias-condiciones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos casillas junto a cada pedido. Marca una al terminar la compra y la otra al llegar a 300. Para obtener el envío gratuito hacen falta las dos marcas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cada fila relaciona pedido (order_id), estado (status) e importe (amount). Los pedidos 102 y 104, resaltados, están completed (completados) con 300. El 103 está cancelled (cancelado) y el 107 está pending (pendiente).",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "status",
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
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "102"
                  },
                  {
                    "resaltada": true,
                    "valor": "completed"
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
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "104"
                  },
                  {
                    "resaltada": true,
                    "valor": "completed"
                  },
                  {
                    "resaltada": true,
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
                    "valor": "completed"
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
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "pending"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "A elegir los pedidos que cumplen dos requisitos a la vez o al menos uno de ellos."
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
            "value": "Hay un pedido de 600 que se canceló. Para preparar las entregas gratuitas quieres incluir únicamente las ventas ya completadas de 300 o más."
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
            "value": "El producto exige todas las marcas. La suma se conforma con una."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/filter-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se mostrará Sin pedidos. Se pierden los dos pedidos de 300 y el único que supera 300 está cancelado."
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
            "value": "=FILTER(tSales[order_id],(tSales[status]=\"cancelled\")+(tSales[status]=\"pending\"),\"Sin pedidos\")"
          },
          {
            "type": "text",
            "value": " devuelve 103 y 107. Cada uno acierta en una de las dos pruebas y su suma da 1. En los pedidos completados la suma da 0."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "FILTER con varias condiciones",
      "combinación de condiciones",
      "máscara booleana"
    ],
    "titulo": "FILTER con varias condiciones"
  },
  "analisis-de-datos/excel/matrices-dinamicas/sequence-y-randarray": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué números se obtendrán al cambiar el paso de 2 a -2?"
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
            "value": "SEQUENCE (SECUENCIA) genera una serie numérica. Sus argumentos indican filas, columnas, inicio y paso. Llena la primera fila de izquierda a derecha y después pasa a la siguiente. RANDARRAY (MATRIZALEAT) también recibe filas y columnas, pero genera números al azar, entre 0 y 1 si no pides otros límites. Pueden cambiar cada vez que Excel vuelve a calcular la hoja, por ejemplo al escribir en otra celda."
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
                        "value": "En Scratch deja libres cuatro filas y una columna desde A1191. Escribe la fórmula en esa celda. Los dos primeros argumentos de SEQUENCE, 4 y 1, piden esa forma."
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
                        "value": "Comprueba los otros dos argumentos. El 10 es el primer número y el 2 es lo que se suma cada vez. Pulsa Entrar y selecciona A1191 al terminar el derrame."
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
              "code": "=SEQUENCE(4,1,10,2)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/sequence-y-randarray/1",
              "exampleTitle": "Numerar cuatro etiquetas de dos en dos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/sequence-y-randarray/1",
        "resultado": [
          {
            "datos": {
              "code": "10\n12\n14\n16",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1191 muestra 10, A1192 muestra 12, A1193 muestra 14 y A1194 muestra 16. Con A1191 seleccionada, la barra de fórmulas muestra =SEQUENCE(4,1,10,2).",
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
                        "ref": "A1191",
                        "selected": true,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1191",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1191
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1192",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1192",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1192
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1193",
                        "selected": false,
                        "tabla": null,
                        "value": "14"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1193",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1193
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1194",
                        "selected": false,
                        "tabla": null,
                        "value": "16"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1194",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1194
                  }
                ],
                "selection": "A1191",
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
                  "valor": "A1191"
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
                  "valor": "=SEQUENCE(4,1,10,2)"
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
                "value": "La lista contiene el valor inicial y tres aumentos. El 16 es la cuarta etiqueta. Una suma más daría una quinta etiqueta que no pediste."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Numerar cuatro etiquetas de dos en dos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Necesitas los seis primeros números impares en un bloque de tres filas y dos columnas. ¿Qué fórmula los genera? ¿Y cuál llena un bloque igual con números al azar?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "generar-matriz",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=SEQUENCE(0)"
          },
          {
            "type": "text",
            "value": " muestra "
          },
          {
            "type": "inlineCode",
            "value": "#CALC!"
          },
          {
            "type": "text",
            "value": ", error de cálculo. Cero filas darían un resultado vacío. Para obtener un solo número indica 1 como cantidad de filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/sequence-y-randarray",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dibuja cuatro casillas. Escribe el primer número en la de arriba. Para llenar cada casilla nueva, parte del número anterior y súmale dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera casilla, resaltada, recibe el 10. Solo hacen falta tres sumas de dos para completar las cuatro etiquetas hasta el 16.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lugar",
                  "resaltada": false
                },
                {
                  "nombre": "cuenta",
                  "resaltada": false
                },
                {
                  "nombre": "número",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "inicio"
                  },
                  {
                    "resaltada": true,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "10 + 2"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "12 + 2"
                  },
                  {
                    "resaltada": false,
                    "valor": "14"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "14 + 2"
                  },
                  {
                    "resaltada": false,
                    "valor": "16"
                  }
                ]
              ],
              "nombre": "plan de etiquetas"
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
            "value": "SEQUENCE y RANDARRAY están en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores escribe 10 y 12 en dos celdas seguidas, selecciónalas y arrastra el controlador de relleno hasta la cuarta celda."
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
            "value": "A generar varias filas de números y decidir si deben seguir un paso fijo o variar al azar."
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
            "value": "Vas a etiquetar cuatro estantes con números pares desde el 10. Te gustaría dejar huecos entre etiquetas para poder añadir más estantes después."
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
            "value": "Decide primero el espacio que ocuparán los números y luego la regla que llenará ese espacio."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/sequence-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "10, 8, 6 y 4. La primera etiqueta se conserva y cada paso resta dos."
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
            "value": "=SEQUENCE(3,2,1,2)"
          },
          {
            "type": "text",
            "value": " da 1 y 3 en la primera fila, 5 y 7 en la segunda, 9 y 11 en la tercera. "
          },
          {
            "type": "inlineCode",
            "value": "=RANDARRAY(3,2)"
          },
          {
            "type": "text",
            "value": " da la misma forma con valores aleatorios. Puedes comprobar el número de filas con "
          },
          {
            "type": "inlineCode",
            "value": "=ROWS(RANDARRAY(3,2))"
          },
          {
            "type": "text",
            "value": ", que da 3 aunque cambien los números."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SEQUENCE",
      "SECUENCIA",
      "RANDARRAY",
      "MATRIZALEAT",
      "serie numérica"
    ],
    "titulo": "SEQUENCE y RANDARRAY"
  },
  "analisis-de-datos/excel/matrices-dinamicas/sort-y-sortby": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué tres números seguirán al 103 si cambias solo el último 1 por -1?"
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
            "value": "SORT (ORDENAR) recibe una matriz, es decir, un bloque de filas y columnas, y la ordena por una de sus columnas. El segundo argumento dice cuál, contada desde 1, y el tercero dice el sentido. El sentido 1 va de menor a mayor y -1 de mayor a menor. Si los omites, usa la primera columna y el sentido 1."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "SORTBY (ORDENARPOR) ordena una lista según otras listas de la misma longitud, aunque queden fuera del resultado. Cada una de esas listas es un criterio de orden y lleva detrás su sentido. Un criterio de desempate solo se aplica cuando el anterior da valores iguales."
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
                        "value": "En Sales, identifica la tabla tSales. La referencia estructurada de order_id elige los números para la lista de salida. La de amount indica cuánto vale cada pedido."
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
                        "value": "En A1181 de Scratch escribe SORTBY y, en este orden, la lista de salida "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[order_id]"
                      },
                      {
                        "type": "text",
                        "value": ", el primer criterio "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " con su sentido -1 y el desempate "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[order_id]"
                      },
                      {
                        "type": "text",
                        "value": " con su sentido 1. Deja ocho filas libres desde la primera, pulsa Entrar y vuelve a A1181."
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
              "code": "=SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/sort-y-sortby/1",
              "exampleTitle": "Ordenar pedidos por importe y desempatar por número",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/sort-y-sortby/1",
        "resultado": [
          {
            "datos": {
              "code": "103\n102\n104\n107\n101\n106\n105\n108",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1181 muestra 103, A1182 muestra 102, A1183 muestra 104, A1184 muestra 107, A1185 muestra 101, A1186 muestra 106, A1187 muestra 105 y A1188 muestra 108. Con A1181 seleccionada, la barra de fórmulas muestra =SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1).",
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
                        "ref": "A1181",
                        "selected": true,
                        "tabla": null,
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1181",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1181
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1182",
                        "selected": false,
                        "tabla": null,
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1182",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1182
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1183",
                        "selected": false,
                        "tabla": null,
                        "value": "104"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1183",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1183
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1184",
                        "selected": false,
                        "tabla": null,
                        "value": "107"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1184",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1184
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1185",
                        "selected": false,
                        "tabla": null,
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1185",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1185
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1186",
                        "selected": false,
                        "tabla": null,
                        "value": "106"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1186",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1186
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1187",
                        "selected": false,
                        "tabla": null,
                        "value": "105"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1187",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1187
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1188",
                        "selected": false,
                        "tabla": null,
                        "value": "108"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1188",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1188
                  }
                ],
                "selection": "A1181",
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
                  "valor": "A1181"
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
                  "valor": "=SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1)"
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
                "value": "El 103 va primero con 600. Siguen 102, 104 y 107 con 300. Los pedidos 101 y 106 valen 200. Los de 100 son 105 y 108. El número crece dentro de cada conjunto, aunque el importe disminuye de un conjunto al siguiente."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ordenar pedidos por importe y desempatar por número"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para ver cómo se reparten las ventas solo interesan los ocho importes, del menor al mayor y con repeticiones. ¿Cómo los obtienes con SORT?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "orden-de-matriz",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si usas 0 como sentido en "
          },
          {
            "type": "inlineCode",
            "value": "=SORTBY(tSales[order_id],tSales[amount],0)"
          },
          {
            "type": "text",
            "value": ", aparece "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ", error de valor. Escribe 1 para comenzar por el menor o -1 para comenzar por el mayor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/sort-y-sortby",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una tarjeta por pedido con el importe en el reverso. Agrúpalas por importe, empieza por la pila más alta en dinero y ordena los números de cada pila de menor a mayor."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En Sales, order_id indica el número y amount el importe del pedido. El 103 tiene el mayor importe, 600. Los tres pedidos resaltados comparten un importe de 300 y sus números son 102, 104 y 107.",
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
                    "resaltada": true,
                    "valor": "102"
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
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "104"
                  },
                  {
                    "resaltada": true,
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
                    "resaltada": true,
                    "valor": "107"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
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
              "nombre": "Sales"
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
            "value": "SORT y SORTBY están en Microsoft 365, Excel 2021 y Excel 2024."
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
            "value": "A ordenar una copia de una lista y decidir qué elemento va primero cuando dos valores son iguales."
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
            "value": "Quieres revisar los pedidos de mayor a menor importe sin mover las filas originales. Tres pedidos empatan en 300. Necesitas una regla para leerlos siempre en el mismo orden."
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
            "value": "El primer criterio forma los grupos. El siguiente decide el orden dentro de los empates."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/sortby-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "107, 104 y 102. Se mantiene el orden de los importes y se invierte el de los números que empatan en 300."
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
            "value": "=SORT(tSales[amount])"
          },
          {
            "type": "text",
            "value": " usa la única columna disponible y el sentido ascendente predeterminado. Devuelve 100, 100, 200, 200, 300, 300, 300 y 600, una cantidad por fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SORT",
      "SORTBY",
      "ORDENAR",
      "ORDENARPOR",
      "criterio de desempate"
    ],
    "titulo": "SORT y SORTBY"
  },
  "analisis-de-datos/excel/matrices-dinamicas/take-y-drop": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sobre los ocho pedidos en su orden original, ¿qué devuelve "
          },
          {
            "type": "inlineCode",
            "value": "=DROP(tSales[order_id],-6)"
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
            "value": "TAKE (TOMAR) conserva filas y DROP (EXCLUIR) las retira. El primer argumento es la lista de partida. El segundo cuenta filas desde el principio si es positivo o desde el final si es negativo. Un tercer argumento permite hacer lo mismo con las columnas."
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
                        "value": "En Sales identifica las columnas order_id y amount de tSales. En la fórmula, SORTBY ordena los pedidos por importe de mayor a menor con -1 y por número de menor a mayor con 1 para resolver los empates."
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
                        "value": "En A1201 de Scratch escribe TAKE. Su primer argumento es la lista ordenada, así que SORTBY va entera dentro de los paréntesis de TAKE. Cuando la cierres, escribe una coma y la cantidad 2. Deja libre la celda de abajo, pulsa Entrar y selecciona A1201."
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
              "code": "=TAKE(SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1),2)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/take-y-drop/1",
              "exampleTitle": "Conservar los dos pedidos de mayor importe",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/take-y-drop/1",
        "resultado": [
          {
            "datos": {
              "code": "103\n102",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1201 muestra 103 y A1202 muestra 102. Con A1201 seleccionada, la barra de fórmulas muestra =TAKE(SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1),2).",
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
                        "ref": "A1201",
                        "selected": true,
                        "tabla": null,
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1201",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1201
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1202",
                        "selected": false,
                        "tabla": null,
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1202",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1202
                  }
                ],
                "selection": "A1201",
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
                  "valor": "A1201"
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
                  "valor": "=TAKE(SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1),2)"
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
                "value": "La lista ordenada comienza por 103, 102, 104 y 107. El recorte conserva solo 103 y 102. Los otros dos pedidos de 300 quedan fuera porque ya se completaron las dos plazas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Conservar los dos pedidos de mayor importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Obtén 107 y 108 en el orden original, primero conservando dos filas y después retirando seis. ¿Por qué coinciden las respuestas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "recorte-de-matriz",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=TAKE(tSales[order_id],0)"
          },
          {
            "type": "text",
            "value": " da "
          },
          {
            "type": "inlineCode",
            "value": "#CALC!"
          },
          {
            "type": "text",
            "value": ", error de cálculo. No queda ninguna fila que mostrar. Usa una cantidad distinta de cero para obtener datos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/take-y-drop",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ordena las tarjetas por importe y toma las dos de arriba. Si en cambio retiras las dos primeras, te quedas con el resto del montón."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En Sales se resaltan los pedidos 103 y 102 de la columna order_id. El 103 tiene 600 en amount (importe). El 102 es el menor número entre los pedidos de 300.",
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
                    "resaltada": true,
                    "valor": "102"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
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
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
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
              "nombre": "Sales"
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
            "value": "TAKE y DROP están en Microsoft 365 y Excel 2024. En Excel 2021 escribe solo la parte de SORTBY y lee las dos primeras filas del resultado."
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
            "value": "A conservar o quitar un número de filas al principio o al final de una lista."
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
            "value": "Hay tiempo para revisar solo dos pedidos. Te piden los dos de mayor importe, aunque alguno esté cancelado. En caso de empate interesa primero el número más bajo."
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
            "value": "El nombre de la función decide si guardas o quitas. El signo decide desde qué extremo cuentas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/take-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "101 y 102. El signo negativo hace que se descarten las últimas seis filas de la tabla."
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
            "value": "=TAKE(tSales[order_id],-2)"
          },
          {
            "type": "text",
            "value": " toma las dos últimas y "
          },
          {
            "type": "inlineCode",
            "value": "=DROP(tSales[order_id],6)"
          },
          {
            "type": "text",
            "value": " descarta las seis primeras. Hay ocho pedidos en la tabla, así que ambas dejan 107 y 108. Al añadir otro pedido solo la primera seguirá devolviendo dos filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TAKE",
      "TOMAR",
      "DROP",
      "EXCLUIR",
      "recorte de matriz"
    ],
    "titulo": "TAKE y DROP"
  },
  "analisis-de-datos/excel/matrices-dinamicas/tocol-torow-y-transpose": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿En qué orden saldrán los números con "
          },
          {
            "type": "inlineCode",
            "value": "=TOCOL(Sales!E2:F3,0,TRUE)"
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
            "value": "TOCOL (ENCOL) devuelve una matriz en una sola columna y TOROW (ENFILA) la devuelve en una sola fila. Ambas leen fila a fila si no indicas otra cosa. Su segundo argumento dice qué se omite. Con 0 no se omite nada, con 1 se omiten las celdas vacías, con 2 los errores y con 3 ambos. El tercero, con TRUE, cambia la lectura a columna por columna."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "TRANSPOSE (TRANSPONER) intercambia filas y columnas. El dato de la fila 1 y la columna 2 pasa a la fila 2 y la columna 1."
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
              "descripcion": "Los dos pedidos resaltados son el 101, con cantidad (quantity) 2 y precio (unit_price) 100, y el 102, con cantidad 1 y precio 300. El rango E2:F3 toma solo las dos últimas columnas de esta vista.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "order_id",
                      "resaltada": false
                    },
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
                        "resaltada": true,
                        "valor": "101"
                      },
                      {
                        "resaltada": true,
                        "valor": "2"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "102"
                      },
                      {
                        "resaltada": true,
                        "valor": "1"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ]
                  ],
                  "nombre": "Sales"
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
                        "value": "En Sales, E2:F3 contiene la cantidad (quantity) y el precio por unidad (unit_price) de los pedidos 101 y 102. Son dos filas por dos columnas."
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
                        "value": "En Scratch escribe las dos fórmulas en A1231 y A1241, en ese orden. Cada función recibe el mismo rango como único argumento. Deja libres tres celdas debajo de la primera y un bloque de dos filas por dos columnas desde la segunda."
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
                        "value": "Pulsa Entrar después de cada fórmula y selecciona A1241."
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
              "code": "=TOCOL(Sales!E2:F3)\n=TRANSPOSE(Sales!E2:F3)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/tocol-torow-y-transpose/1",
              "exampleTitle": "Pasar un bloque a una columna y cambiar sus filas por columnas",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/tocol-torow-y-transpose/1",
        "resultado": [
          {
            "datos": {
              "code": "2\n100\n1\n300\n2\t1\n100\t300",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1231 muestra 2, A1232 muestra 100, A1233 muestra 1, A1234 muestra 300, A1241 muestra 2, B1241 muestra 1, A1242 muestra 100 y B1242 muestra 300. Con A1241 seleccionada, la barra de fórmulas muestra =TRANSPOSE(Sales!E2:F3).",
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
                        "ref": "A1231",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1231",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1231
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1232",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1232",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1232
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1233",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1233",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1233
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1234",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1234",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1234
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1235",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1235",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1235
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1236",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1236",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1236
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1237",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1237",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1237
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1238",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1238",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1238
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1239",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1239",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1239
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1240",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1240",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1240
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1241",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1241",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      }
                    ],
                    "fija": false,
                    "number": 1241
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1242",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1242",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 1242
                  }
                ],
                "selection": "A1241",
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
                  "valor": "A1241"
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
                  "valor": "=TRANSPOSE(Sales!E2:F3)"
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
                "value": "TOCOL lee entera la fila del pedido 101 y después la del 102. Por eso alterna cantidad y precio. TRANSPOSE mantiene un bloque con los mismos cuatro números. Su primera columna, 2 y 100, era la fila del 101. La segunda, 1 y 300, era la del 102."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Pasar un bloque a una columna y cambiar sus filas por columnas"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "En Targets, B2:C3 contiene la meta (target) y lo vendido (actual) de dos meses (month). Enero tiene 600 y 500. Febrero tiene 650 y 700.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "month",
                  "resaltada": false
                },
                {
                  "nombre": "target",
                  "resaltada": false
                },
                {
                  "nombre": "actual",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "2026-01-01"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2026-02-01"
                  },
                  {
                    "resaltada": false,
                    "valor": "650"
                  },
                  {
                    "resaltada": false,
                    "valor": "700"
                  }
                ]
              ],
              "nombre": "Targets"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cómo pones los cuatro números en una sola fila? ¿Y cómo consigues una fila con las metas y otra con lo vendido?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "reorganizar-matriz",
    "error": [
      {
        "datos": {
          "descripcion": "La columna country contiene el país de cada cliente. La celda de Leo, en la fila resaltada, está vacía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "name",
                  "resaltada": false
                },
                {
                  "nombre": "country",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ],
                [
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
                    "valor": "Leo"
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ]
              ],
              "nombre": "Customers"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=TOCOL(Customers!C2:C6)"
          },
          {
            "type": "text",
            "value": " muestra un 0 entre los países. Procede de la celda vacía de Leo, pero parece un dato. Escribe "
          },
          {
            "type": "inlineCode",
            "value": "=TOCOL(Customers!C2:C6,1)"
          },
          {
            "type": "text",
            "value": " para omitir las celdas vacías."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/tocol-torow-y-transpose",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Lee el bloque como lees un texto, de izquierda a derecha y luego la fila de abajo. Si anotas cada número debajo del anterior, obtienes una columna. También puedes escribir la primera fila en vertical y la segunda a su derecha. Así conservas un bloque, pero cada fila se ha convertido en columna."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El bloque contiene 2 y 100 en la primera fila, y 1 y 300 en la segunda. Al leerlo fila a fila queda una columna con 2, 100, 1 y 300. Las dos primeras lecturas, resaltadas, vienen de la primera fila.",
          "operacion": "leer fila a fila",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cantidad",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "bloque"
            },
            {
              "columnas": [
                {
                  "nombre": "lectura",
                  "resaltada": false
                },
                {
                  "nombre": "número",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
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
                ]
              ],
              "nombre": "una columna"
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
            "value": "TOCOL y TOROW están en Microsoft 365 y Excel 2024. TRANSPOSE existe también en versiones anteriores. En Excel 2019 o anterior, selecciona antes el bloque de salida, escribe la fórmula y pulsa a la vez Ctrl, mayúsculas y Entrar. La tecla de mayúsculas es la de la flecha hacia arriba, no la de bloqueo."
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
            "value": "A convertir un bloque de celdas en una sola columna, en una sola fila o en otro bloque con las filas y las columnas cambiadas."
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
            "value": "Vas a dictar por teléfono la cantidad y el precio de dos pedidos. Te conviene tener los números en una sola columna, en el orden en que los leerás. Después te piden una tabla con un pedido en cada columna."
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
            "value": "Elige la función por la forma que necesitas. Antes de usar una lista así obtenida, comprueba en qué orden se leyó el bloque."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/tocol-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "2, 1, 100 y 300. TRUE pide leer columna por columna. Primero salen las dos cantidades y después los dos precios. El 0 pide no omitir nada."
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
            "value": "=TOROW(Targets!B2:C3)"
          },
          {
            "type": "text",
            "value": " devuelve 600, 500, 650 y 700 en una fila, primero los dos de enero. "
          },
          {
            "type": "inlineCode",
            "value": "=TRANSPOSE(Targets!B2:C3)"
          },
          {
            "type": "text",
            "value": " devuelve 600 y 650 en la primera fila, y 500 y 700 en la segunda. Cada columna de Targets se convierte en una fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TOCOL",
      "ENCOL",
      "TOROW",
      "ENFILA",
      "TRANSPOSE",
      "TRANSPONER"
    ],
    "titulo": "TOCOL, TOROW y TRANSPOSE"
  },
  "analisis-de-datos/excel/matrices-dinamicas/unique": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si C4 realiza un segundo pedido, ¿seguirá figurando en la lista del ejemplo?"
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
            "value": "UNIQUE (UNICOS) recibe una lista y conserva una copia de cada valor distinto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Admite otros dos argumentos. El segundo, con FALSE, compara filas, que es lo que necesita una lista vertical. Con TRUE compara columnas. El tercero, con TRUE, deja solo los valores que aparecen exactamente una vez. Si no los escribes, los dos valen FALSE."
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
                        "value": "En Sales encuentra los códigos de cliente, de C1 a C4. Son textos de la tabla, aunque parezcan direcciones de celda. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[customer_id]"
                      },
                      {
                        "type": "text",
                        "value": " señala esa columna."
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
                        "value": "En A1151 de Scratch escribe la función con esa referencia como único argumento. Deja cuatro celdas libres en vertical. Pulsa Entrar y selecciona A1151."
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
              "code": "=UNIQUE(tSales[customer_id])",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/unique/1",
              "exampleTitle": "Enumerar clientes con pedidos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/unique/1",
        "resultado": [
          {
            "datos": {
              "code": "C1\nC2\nC3\nC4",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1151 muestra C1, A1152 muestra C2, A1153 muestra C3 y A1154 muestra C4. Con A1151 seleccionada, la barra de fórmulas muestra =UNIQUE(tSales[customer_id]).",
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
                        "ref": "A1151",
                        "selected": true,
                        "tabla": null,
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1151",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1151
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1152",
                        "selected": false,
                        "tabla": null,
                        "value": "C2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1152",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1152
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1153",
                        "selected": false,
                        "tabla": null,
                        "value": "C3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1153",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1153
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1154",
                        "selected": false,
                        "tabla": null,
                        "value": "C4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1154",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1154
                  }
                ],
                "selection": "A1151",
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
                  "valor": "A1151"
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
                  "valor": "=UNIQUE(tSales[customer_id])"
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
                "value": "De los ocho pedidos surgen cuatro clientes. Aparecen en el orden de su primera compra dentro de la tabla. La práctica muestra la lista en A1:A4."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Enumerar clientes con pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La columna email contiene el correo de cada uno de los cinco contactos (lead_id). La dirección ana@example.com aparece tres veces.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lead_id",
                  "resaltada": false
                },
                {
                  "nombre": "email",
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
                    "valor": "ana@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "luis@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "eva@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  }
                ]
              ],
              "nombre": "tLeads en Leads"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La tabla tLeads está en la hoja Leads. ¿Cómo obtienes cada correo una sola vez? ¿Y solo los correos que no se repiten?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-unique",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=UNIQUE(tSales[customer_id],FALSE,TRUE)"
          },
          {
            "type": "text",
            "value": " devuelve solo C4. El FALSE ocupa el lugar del segundo argumento y el TRUE del tercero excluye los clientes repetidos. Omite los dos si quieres invitar a todos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/unique",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Prepara una invitación por nombre. Los clientes que hicieron tres compras siguen recibiendo una invitación. Para premiar la primera compra interesan únicamente quienes hicieron una."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna customer_id indica el cliente de cada pedido (order_id). Las primeras apariciones de C1, C2, C3 y C4 están resaltadas. C4 es el único código que figura una sola vez.",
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
                    "resaltada": true,
                    "valor": "101"
                  },
                  {
                    "resaltada": true,
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "102"
                  },
                  {
                    "resaltada": true,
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
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "104"
                  },
                  {
                    "resaltada": true,
                    "valor": "C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "107"
                  },
                  {
                    "resaltada": true,
                    "valor": "C4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "UNIQUE está en Microsoft 365, Excel 2021 y Excel 2024."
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
            "value": "A distinguir una lista sin repeticiones de la lista de quienes aparecen una sola vez."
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
            "value": "Quieres invitar a todos los clientes que hicieron algún pedido. Después necesitas reconocer a los que hicieron uno solo."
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
            "value": "Una cosa es mostrar cada dato una sola vez y otra pedir solo los datos que aparecen una vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/unique-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sí. Sigue siendo uno de los cuatro códigos distintos y se mostrará una sola vez."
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
            "value": "=UNIQUE(tLeads[email])"
          },
          {
            "type": "text",
            "value": " devuelve ana@example.com, luis@example.com y eva@example.com, una copia de cada uno. "
          },
          {
            "type": "inlineCode",
            "value": "=UNIQUE(tLeads[email],FALSE,TRUE)"
          },
          {
            "type": "text",
            "value": " devuelve solo los dos últimos, porque ana@example.com figura tres veces."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "UNIQUE",
      "UNICOS",
      "valores distintos"
    ],
    "titulo": "UNIQUE"
  },
  "analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el primer rango fuera B2:B4 y el segundo siguiera siendo B4:B5, ¿cuántas filas verías y qué nombre se repetiría?"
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
            "value": "VSTACK (APILARV) apila matrices en vertical, en el orden en que las escribes. Cada matriz puede ser un rango o un texto entre comillas. El resultado tiene tantas filas como todas juntas y tantas columnas como la más ancha. HSTACK (APILARH) las une en horizontal. El resultado tiene tantas columnas como todas juntas y tantas filas como la más alta. Si una matriz se queda corta, las celdas que faltan muestran "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ", aviso de dato no disponible."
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
              "descripcion": "En Customers, los nombres resaltados, Ana y Luis, ocupan B2:B3 en la columna name. Marta y Leo ocupan B4:B5. Eva, en B6, queda fuera de los dos rangos. La columna customer_id contiene sus códigos.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "customer_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "name",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "C1"
                      },
                      {
                        "resaltada": true,
                        "valor": "Ana"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C2"
                      },
                      {
                        "resaltada": true,
                        "valor": "Luis"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C3"
                      },
                      {
                        "resaltada": false,
                        "valor": "Marta"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C4"
                      },
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C5"
                      },
                      {
                        "resaltada": false,
                        "valor": "Eva"
                      }
                    ]
                  ],
                  "nombre": "Customers"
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
                        "value": "En Customers, localiza en la columna name los rangos B2:B3 y B4:B5. Aquí están en la misma hoja para que los revises de un vistazo, pero cada uno podría venir de una hoja distinta."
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
                        "value": "En A1221 de Scratch escribe VSTACK con los dos rangos separados por una coma. "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Customers!"
                      },
                      {
                        "type": "text",
                        "value": " indica de qué hoja sale cada uno. Deja libres las tres celdas de abajo, pulsa Entrar y vuelve a seleccionar A1221."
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
              "code": "=VSTACK(Customers!B2:B3,Customers!B4:B5)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack/1",
              "exampleTitle": "Reunir dos listas de nombres en una columna",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack/1",
        "resultado": [
          {
            "datos": {
              "code": "Ana\nLuis\nMarta\nLeo",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1221 muestra Ana, A1222 muestra Luis, A1223 muestra Marta y A1224 muestra Leo. Con A1221 seleccionada, la barra de fórmulas muestra =VSTACK(Customers!B2:B3,Customers!B4:B5).",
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
                        "ref": "A1221",
                        "selected": true,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1221",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1221
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1222",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1222",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1222
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1223",
                        "selected": false,
                        "tabla": null,
                        "value": "Marta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1223",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1223
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1224",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1224",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1224
                  }
                ],
                "selection": "A1221",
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
                  "valor": "A1221"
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
                  "valor": "=VSTACK(Customers!B2:B3,Customers!B4:B5)"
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
                "value": "Cada rango aporta dos filas, así que la lista ocupa cuatro. El orden es el de los argumentos, primero Ana y Luis y después Marta y Leo. Si corriges un nombre en Customers, también cambia aquí."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Reunir dos listas de nombres en una columna"
      },
      {
        "contenido": [
          {
            "datos": {
              "descripcion": "Las filas resaltadas relacionan el código C1 con Ana y el C2 con Luis. El código está en la columna customer_id y el nombre en la columna name.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "customer_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "name",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "C1"
                      },
                      {
                        "resaltada": true,
                        "valor": "Ana"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C2"
                      },
                      {
                        "resaltada": true,
                        "valor": "Luis"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C3"
                      },
                      {
                        "resaltada": false,
                        "valor": "Marta"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C4"
                      },
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C5"
                      },
                      {
                        "resaltada": false,
                        "valor": "Eva"
                      }
                    ]
                  ],
                  "nombre": "Customers"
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
                        "value": "En Customers, A2:A3 contiene los códigos C1 y C2. B2:B3 contiene los nombres de esas mismas filas."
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
                        "value": "En A1228 de Scratch escribe HSTACK con los dos rangos en ese orden. Deja libre un bloque de dos filas por dos columnas desde esa celda. Pulsa Entrar y selecciona A1228."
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
              "code": "=HSTACK(Customers!A2:A3,Customers!B2:B3)",
              "exampleId": "analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack/2",
              "exampleTitle": "Poner cada código junto a su nombre",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack/2",
        "resultado": [
          {
            "datos": {
              "code": "C1\tAna\nC2\tLuis",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1228 muestra C1, B1228 muestra Ana, A1229 muestra C2 y B1229 muestra Luis. Con A1228 seleccionada, la barra de fórmulas muestra =HSTACK(Customers!A2:A3,Customers!B2:B3).",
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
                        "ref": "A1228",
                        "selected": true,
                        "tabla": null,
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1228",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      }
                    ],
                    "fija": false,
                    "number": 1228
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1229",
                        "selected": false,
                        "tabla": null,
                        "value": "C2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1229",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
                      }
                    ],
                    "fija": false,
                    "number": 1229
                  }
                ],
                "selection": "A1228",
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
                  "valor": "A1228"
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
                  "valor": "=HSTACK(Customers!A2:A3,Customers!B2:B3)"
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
                "value": "Cada rango aporta una columna, así que el resultado tiene dos. Los dos empiezan en la fila 2 y por eso cada código queda junto a su nombre."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Poner cada código junto a su nombre"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "En Products, los nombres de los artículos (product_name) están en B2:B4 y sus precios (price) en D2:D4. Mouse es un ratón y Monitor, una pantalla.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "product_name",
                  "resaltada": false
                },
                {
                  "nombre": "price",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Mouse"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Monitor"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cable"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "Products"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cómo obtienes una lista con el nombre a la izquierda y el precio a la derecha? ¿Y otra lista de una sola columna con los tres nombres y, al final, el texto Teclado?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "apilar-matrices",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=HSTACK(Customers!A2:A3,Customers!B2:B4)"
          },
          {
            "type": "text",
            "value": " muestra "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": " a la izquierda de Marta. El rango de códigos tiene dos filas y el de nombres, tres. Escribe A2:A4 para que los dos tengan la misma altura."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en tiras de papel con nombres escritos. Si pegas la segunda debajo de la primera, la tira se alarga. Si pegas otra tira a la derecha, cada nombre queda junto a un dato más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera tira contiene a Ana y a Luis. La segunda contiene a Marta y a Leo. Al pegarla debajo queda una tira de cuatro nombres. Las dos últimas filas, resaltadas, vienen de la segunda tira.",
          "operacion": "pegar debajo",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ]
              ],
              "nombre": "tira 1"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  }
                ]
              ],
              "nombre": "tira 2"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Marta"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Leo"
                  }
                ]
              ],
              "nombre": "tira unida"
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
            "value": "VSTACK y HSTACK están en Microsoft 365 y Excel 2024. En versiones anteriores copia y pega los dos rangos en una zona libre. Esa copia no cambiará cuando corrijas los datos originales."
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
            "value": "A unir dos rangos en una sola lista, uno debajo del otro o uno al lado del otro."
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
            "value": "Dos personas llevan por separado su lista de clientes. Para enviar una sola invitación necesitas todos los nombres en una columna, sin volver a copiarlos cada vez que alguien corrige uno."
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
            "value": "Decide primero hacia dónde crece la lista. Hacia abajo, las partes deben tener el mismo número de columnas. Hacia la derecha, el mismo número de filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/vstack-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cinco filas. Marta está en B4, que pertenece a los dos rangos, y aparece dos veces. VSTACK copia cada rango entero sin quitar repeticiones."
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
            "value": "=HSTACK(Products!B2:B4,Products!D2:D4)"
          },
          {
            "type": "text",
            "value": " devuelve Mouse con 100, Monitor con 300 y Cable con 50. "
          },
          {
            "type": "inlineCode",
            "value": "=VSTACK(Products!B2:B4,\"Teclado\")"
          },
          {
            "type": "text",
            "value": " devuelve los tres nombres y, debajo, Teclado. El texto entre comillas cuenta como una matriz de una sola celda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "VSTACK",
      "APILARV",
      "HSTACK",
      "APILARH",
      "apilar matrices"
    ],
    "titulo": "VSTACK y HSTACK"
  }
};
