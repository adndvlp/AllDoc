// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion": {
    "anticipa": [
      "presupuesto"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un amigo te pide 300 hoy. Te devolverá 100 al año durante tres años. Escribe los cuatro flujos, del año 0 al 3, como los ves tú. Después escríbelos como los ve tu amigo."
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
                "value": "flujo de caja"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (cash flow) es dinero que entra o sale en un momento concreto. Se escribe con dos datos:"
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
                        "value": "El momento:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " el día, el mes o el año."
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
                        "value": "La cantidad con su signo:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " positiva si el dinero te entra y negativa si te sale."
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
            "value": "El momento 0 es hoy. Lo que pagas hoy va en el 0, y lo que cobrarás dentro de un año, en el 1. Si en el mismo momento entra y sale dinero, escribe una sola cantidad: lo que entra menos lo que sale."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "funciones financieras"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (financial functions) son funciones de Excel para cuentas de dinero. Las de este grupo trabajan con flujos de caja: la cuota de un préstamo o lo que deja una compra. No saben de qué trata tu negocio. Solo ven cantidades, signos y el orden en que llegan. La columna del año la escribes para ti; dos funciones que verás más adelante sí leen fechas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un presupuesto, que verás al final del grupo, también es una lista de dinero que entra y sale: la que planeas."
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
                        "value": "Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Flujos y pulsa Entrar."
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
                        "value": "Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse). Una carpeta es un cajón de la computadora donde se guardan archivos. Elige la de tus documentos (Documentos, Documents), escribe el nombre dinero y pulsa el botón de guardar (Save). Usarás dinero.xlsx en varias fichas de este grupo."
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
                        "value": "En A1 escribe año y en B1, flujo. Debajo, un año por fila: 0, 1 y 2."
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
                        "value": "En la columna B escribe el dinero de cada año. Hoy pagas el horno: "
                      },
                      {
                        "type": "inlineCode",
                        "value": "-1200"
                      },
                      {
                        "type": "text",
                        "value": " en B2. Cada año cobras 750: 750 en B3 y en B4."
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
                        "value": "En A6 escribe Suma. En B6 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM(B2:B4)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. SUM (SUMA) también resta, porque suma los números con su signo."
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
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion/1",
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
              "descripcion": "La hoja Flujos del libro dinero.xlsx. Año 0, flujo -1200. Año 1, 750. Año 2, 750. La fila 5 está vacía. En la fila 6 pone Suma y 300. B6 está seleccionada y su fórmula es =SUM(B2:B4).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Flujos",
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
                        "value": "año"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "flujo"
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "-1200"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "750"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "750"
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
                        "value": "Suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                  "valor": "dinero.xlsx - Excel"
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
                  "valor": "=SUM(B2:B4)"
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
                  "activa": "Flujos",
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
                    "Flujos"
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
                "value": "Pagas 1200, cobras 1500 y te quedan 300. Pero esta suma trata igual el dinero de hoy y el que llegará dentro de dos años. Las fichas siguientes tienen en cuenta la espera."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro (Archivo > Guardar)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Anotar los flujos del horno"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Resuélvelo en papel, para no cambiar la hoja Flujos. Compras hoy una máquina de coser por 400. Cada uno de los tres años siguientes cobras 230 por arreglos y pagas 50 por la revisión de la máquina."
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
                    "value": "Escribe un flujo por año, del 0 al 3."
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
                    "value": "¿Cuánto suman?"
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
                    "value": "Al terminar el tercer año vendes la máquina por 90. ¿Qué flujo cambia y cuánto suman ahora?"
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
    "ensena": "flujo-de-caja",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir 1200 en B2, sin el signo menos. La suma da 2700 y parece un negocio buenísimo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: sin signo, Excel entiende que hoy te regalan 1200. No puede saber que era un pago. Selecciona B2, escribe "
          },
          {
            "type": "inlineCode",
            "value": "-1200"
          },
          {
            "type": "text",
            "value": " y pulsa Entrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira los movimientos de una cuenta del banco. Cada línea dice cuándo pasó y cuánto dinero fue. El signo dice hacia dónde: con + entró en la cuenta y con − salió."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres movimientos de una cuenta. Día 1, sueldo, más 800. Día 3, compra, menos 50. Día 9, luz, menos 30.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "qué fue",
                  "resaltada": false
                },
                {
                  "nombre": "dinero",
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
                    "valor": "sueldo"
                  },
                  {
                    "resaltada": false,
                    "valor": "+800"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "compra"
                  },
                  {
                    "resaltada": false,
                    "valor": "−50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "luz"
                  },
                  {
                    "resaltada": false,
                    "valor": "−30"
                  }
                ]
              ],
              "nombre": "movimientos de la cuenta"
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
            "value": "A escribir el dinero que entra y sale en orden y con su signo, que es como Excel lo necesita."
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
            "value": "Haces tazas y pagas a un taller para que te las cueza. Un horno propio cuesta 1200. Cociendo también las piezas de tus vecinos, calculas que te quedarán 750 al año, y el horno durará dos años. ¿Te conviene comprarlo? Antes de hacer cuentas hay que poner ese dinero en orden."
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
            "value": "Elige de quién es el bolsillo antes de escribir el primer número, y no lo cambies a mitad de la lista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/go-with-the-cash-flow-calculate-npv-and-irr-in-excel",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/sum",
      "analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion"
    ],
    "respuesta": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Tú: −300, 100, 100 y 100. Hoy el dinero sale de tu bolsillo."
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
                    "value": "Tu amigo: 300, −100, −100 y −100. A él hoy le entra."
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
            "value": "El dinero es el mismo. El signo depende de quién hace la lista."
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
                    "value": "−400, 180, 180 y 180. Cada año entran 230 y salen 50: quedan 180."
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
                    "value": "Suman 140."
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
                    "value": "Cambia el del año 3: 180 + 90 = 270. Ahora suman 230."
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
      "flujo de caja",
      "flujos de caja",
      "función financiera",
      "funciones financieras"
    ],
    "titulo": "Funciones financieras y presupuestos"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/irr": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un banco te ofrece el 15 % anual por tus 1200. Sin usar NPV, ¿qué conviene más, el horno o el banco? ¿Y si te ofreciera el 18 %?"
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "tasa interna de retorno"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es la tasa con la que el valor presente neto da cero. Se llama interna porque sale de los propios flujos, sin mirar ninguna cuenta. La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "IRR"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (TIR, por sus iniciales) la busca. Le basta un argumento: todos los flujos, en orden y uno por período. Aquí el dinero de hoy sí va en la lista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se compara con lo que te daría tu dinero en otro sitio:"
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
                    "value": "Si la IRR es mayor, la compra conviene."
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
                    "value": "Si es menor, no."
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
            "value": "Excel la encuentra probando tasas, como tú con el listón. Para que exista, la lista necesita al menos un número negativo y uno positivo. La tasa es del período de las filas: si cada fila es un año, es anual."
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
                        "value": "Abre dinero.xlsx en la hoja Flujos. Los flujos están en B2, B3 y B4."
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
                        "value": "En A9 escribe IRR. En B9 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=IRR(B2:B4)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Sale 16%."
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
                        "value": "Para ver decimales, selecciona B9 y pulsa dos veces el botón de aumentar decimales (Increase Decimal), el de los ceros con una flecha hacia la izquierda. Está en la cinta (pestaña Inicio, Home)."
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
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/irr/1",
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
              "descripcion": "La hoja Flujos. Flujos de -1200, 750 y 750. Suma 300, tasa 10%, NPV $101.65 e IRR 16.26%. B9 está seleccionada y su fórmula es =IRR(B2:B4).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Flujos",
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
                        "value": "año"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "flujo"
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "-1200"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "750"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "750"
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
                        "value": "Suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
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
                        "value": "Tasa"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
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
                        "value": "NPV"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": "$101.65"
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
                        "value": "IRR"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": true,
                        "tabla": null,
                        "value": "16.26%"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "B9",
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
                  "valor": "dinero.xlsx - Excel"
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
                  "valor": "B9"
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
                  "valor": "=IRR(B2:B4)"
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
                  "activa": "Flujos",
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
                    "Flujos",
                    "Bici"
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
                "value": "El horno rinde el 16.26 % anual sobre el dinero que aún no has recuperado. El primer año, 1200 crecen hasta 1395.11. Cobras 750 y quedan dentro 645.11. El segundo año, esos 645.11 crecen hasta 750, justo lo que cobras."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Por eso ganaba a la cuenta del 10 % y perdía contra el vecino del 20 %."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Compruébalo: escribe "
              },
              {
                "type": "inlineCode",
                "value": "=B9"
              },
              {
                "type": "text",
                "value": " en B7, para usar la IRR como tasa. El NPV de B8 pasa a $0.00. Después escribe otra vez 10% en B7 y guarda."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "La tasa del horno"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La bici de reparto de la ficha anterior cuesta 500 y deja 200, 250 y 150 en tres años. Si no hiciste la hoja Bici, créala con estos datos y deja vacía la fila 8, que aquí no hace falta:"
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
          "descripcion": "La hoja Bici, con flujos de -500, 200, 250 y 150. Tasa 8%, NPV $18.59 e IRR con la celda B9 vacía y seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Bici",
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
                    "value": "año"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "flujo"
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
                    "value": "0"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "-500"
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
                    "value": "1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "200"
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
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "250"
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
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "150"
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
                    "value": "Tasa"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": false,
                    "tabla": null,
                    "value": "8%"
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
                    "value": "NPV"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B8",
                    "selected": false,
                    "tabla": null,
                    "value": "$18.59"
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
                    "value": "IRR"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B9",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 9
              }
            ],
            "selection": "B9",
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
              "valor": "dinero.xlsx - Excel"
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
              "valor": "B9"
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
              "activa": "Bici",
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
                "Flujos",
                "Bici"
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
                    "value": "¿Qué fórmula va en B9?"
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
                    "value": "Sale 10.13 %. Tu cuenta da el 8 %. ¿Compras la bici?"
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
                    "value": "Con una tasa del 9 %, ¿el NPV de la bici será mayor o menor que cero? ¿Y con el 11 %? Contesta sin calcularlo."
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
    "ensena": "tasa-interna-de-retorno",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar el pago de hoy, como se hace en NPV. "
          },
          {
            "type": "inlineCode",
            "value": "=IRR(B3:B4)"
          },
          {
            "type": "text",
            "value": " da "
          },
          {
            "type": "inlineCode",
            "value": "#NUM!"
          },
          {
            "type": "text",
            "value": " ("
          },
          {
            "type": "inlineCode",
            "value": "#¡NUM!"
          },
          {
            "type": "text",
            "value": ")."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: solo hay cobros. Recibir dinero sin haber puesto nada no tiene ninguna tasa. Empieza la lista en B2. Si el error sigue, mira si escribiste 1200 sin el signo menos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/irr",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el salto de altura se sube el listón poco a poco. Lo pasas a 1.10, lo pasas a 1.15 y lo tiras a 1.20. Lo más alto que puedes saltar, tu límite, está entre 1.15 y 1.20."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El horno también tiene un límite. Su listón es la tasa. Mientras el NPV está por encima de cero, lo pasa:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "0 %",
            "5 %",
            "10 %",
            "15 %",
            "20 %",
            "25 %"
          ],
          "descripcion": "Una línea que baja al subir la tasa. Con 0 % el NPV es 300. Con 5 %, 194.56. Con 10 %, 101.65. Con 15 %, 19.28. Con 20 %, ya por debajo de cero, −54.17. Con 25 %, −120. Cruza el cero entre 15 % y 20 %.",
          "ejes": {
            "horizontal": "tasa"
          },
          "etiquetas": [],
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "NPV",
              "valores": [
                300,
                194.56,
                101.65,
                19.28,
                -54.17,
                -120
              ]
            }
          ],
          "tipo": "lineas",
          "titulo": "NPV del horno con cada tasa"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La línea cruza el cero entre el 15 % y el 20 %. Ese punto exacto es el límite del horno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El porcentaje no dice cuánto dinero ganas. Una compra de 10 que rinde el 50 % te deja 5. Y si los signos cambian más de una vez, por ejemplo porque al final hay que pagar por retirar una máquina, puede haber más de una tasa. En esos casos, decide con NPV."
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
            "value": "A saber qué porcentaje al año rinde una compra."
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
            "value": "Con una tasa del 10 %, el horno conviene. Con una del 20 %, no. Si tu hermana te pregunta «¿y cuánto rinde el horno?», con NPV no puedes contestar: siempre necesita que le des tú una tasa. Quieres saber cuál es la suya."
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
            "value": "Mira primero si las filas son meses o años. Un 2 % mensual y un 2 % anual se escriben igual en la celda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/irr-function",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Contra el 15 %, conviene el horno, porque 16.26 es más. Contra el 18 %, conviene el banco."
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
                    "value": "=IRR(B2:B5)"
                  },
                  {
                    "type": "text",
                    "value": ". Son cuatro flujos, con el de hoy incluido."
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
                    "value": "Sí: 10.13 es más que 8."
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
                    "value": "Con el 9 %, mayor; con el 11 %, menor. El límite de la bici, 10.13 %, queda entre los dos."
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
      "IRR",
      "TIR",
      "tasa interna de retorno"
    ],
    "titulo": "IRR"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un vecino te propone otra cosa: si le prestas los 1200, te paga el 20 % al año. Escribe 20% en B7. ¿Qué sale y qué te conviene? Después vuelve a escribir 10%."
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
                "value": "valor presente neto"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (net present value) es la suma de todos los flujos después de pasarlos a dinero de hoy. Se llama neto porque ya lleva restado lo que pagas. Se compara con cero:"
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
                    "value": "Más de cero: la compra te deja más que la cuenta."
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
                    "value": "Cero: te deja lo mismo."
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
                    "value": "Menos de cero: te deja menos."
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "NPV"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (VNA) hace casi todo el trabajo. Recibe la tasa de un período y los flujos en orden, uno por período. Da por hecho que el primero de la lista llega al final del primer período. Por eso el dinero de hoy no entra en la lista: se suma aparte."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "valor presente neto = NPV(tasa, flujos desde el año 1) + flujo de hoy"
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
                        "value": "Abre dinero.xlsx (Archivo > Abrir; en inglés, File > Open) y haz clic en la pestaña Flujos. Tiene −1200, 750 y 750 en B2, B3 y B4."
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
                        "value": "En A7 escribe Tasa y en B7, 10%. Es lo que te daría la cuenta."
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
                        "value": "En A8 escribe NPV. En B8 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=NPV(B7,B3:B4)+B2"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. B7 es la tasa, B3:B4 son los flujos de los años 1 y 2, y B2 es el pago de hoy, que ya es negativo."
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
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr/1",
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
              "descripcion": "La hoja Flujos. Flujos de -1200, 750 y 750. Suma, 300. Tasa, 10%. NPV, $101.65. B8 está seleccionada y su fórmula es =NPV(B7,B3:B4)+B2.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Flujos",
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
                        "value": "año"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "flujo"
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "-1200"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "750"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "750"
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
                        "value": "Suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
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
                        "value": "Tasa"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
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
                        "value": "NPV"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": true,
                        "tabla": null,
                        "value": "$101.65"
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
                  "valor": "dinero.xlsx - Excel"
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
                  "valor": "=NPV(B7,B3:B4)+B2"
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
                  "activa": "Flujos",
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
                    "Flujos"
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
                "value": "Los 750 del primer año valen hoy 681.82, y los del segundo, 619.83. Suman 1301.65. Quita los 1200 y quedan 101.65. El signo de moneda lo pone Excel, como en PMT, y el tuyo puede ser otro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El horno conviene: te deja lo mismo que la cuenta y, además, 101.65 de hoy. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Evaluar inversión"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una bici de reparto cuesta 500. Te dejaría 200 el primer año, 250 el segundo y 150 el tercero. En dinero.xlsx añade una hoja con el botón + (Nueva hoja), llámala Bici y escribe esto:"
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
          "descripcion": "La hoja Bici, con los flujos de los años 0 a 3: -500, 200, 250 y 150. En la fila 7, Tasa y 8%. En la fila 8, NPV, con la celda B8 vacía y seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Bici",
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
                    "value": "año"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "flujo"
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
                    "value": "0"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "-500"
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
                    "value": "1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "200"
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
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "250"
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
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "150"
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
                    "value": "Tasa"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": false,
                    "tabla": null,
                    "value": "8%"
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
                    "value": "NPV"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B8",
                    "selected": true,
                    "tabla": null,
                    "value": ""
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
              "valor": "dinero.xlsx - Excel"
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
              "activa": "Bici",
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
                "Flujos",
                "Bici"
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
                    "value": "¿Qué fórmula va en B8?"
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
                    "value": "¿Qué sale con el 8 %? ¿Y con el 12 %?"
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
                    "value": "¿En qué caso compras la bici?"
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
        "datos": [
          {
            "type": "text",
            "value": "Al terminar, deja 8% en B7 y guarda el libro: usarás esta hoja en la ficha siguiente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "valor-presente-neto",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Meter el pago de hoy en la lista. "
          },
          {
            "type": "inlineCode",
            "value": "=NPV(B7,B2:B4)"
          },
          {
            "type": "text",
            "value": " da 92.41 y no avisa de nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: NPV cree que el primer número llega dentro de un año. Trata el pago de hoy como si fuera del año que viene y retrasa también los demás. Deja B2 fuera y súmalo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes 10 dólares y 10 euros. No dices «tengo 20»: primero pasas todo a una sola moneda y después sumas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El dinero de años distintos es como dinero de países distintos. Primero lo pasas todo a dinero de hoy, con el valor presente, y después lo sumas. Por ejemplo, pagas 160 hoy y cobras 100 dentro de un año y otros 100 dentro de dos, con el 10 %:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres flujos con lo que valen hoy al 10 %. Año 0, menos 160, que hoy valen menos 160. Año 1, 100, que hoy valen 90.91. Año 2, 100, que hoy valen 82.64. Está resaltada la columna de lo que valen hoy.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "año",
                  "resaltada": false
                },
                {
                  "nombre": "flujo",
                  "resaltada": false
                },
                {
                  "nombre": "hoy vale",
                  "resaltada": true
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
                    "valor": "−160"
                  },
                  {
                    "resaltada": true,
                    "valor": "−160.00"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": true,
                    "valor": "90.91"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": true,
                    "valor": "82.64"
                  }
                ]
              ],
              "nombre": "pasar todo a hoy"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La última columna ya se puede sumar: 13.55."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si un año no hay dinero, escribe 0. NPV se salta las celdas vacías, y los flujos que vienen después se adelantan un año."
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
            "value": "A saber si una compra deja más dinero que tenerlo en una cuenta."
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
            "value": "El horno cuesta 1200 hoy y te dará 750 cada uno de los dos años siguientes. Sumado, te deja 300. Pero esos 1200 también podrían estar en una cuenta al 10 % anual. ¿Ganas más con el horno o con la cuenta?"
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
            "value": "Este resultado solo es tan bueno como los flujos que imaginaste. Prueba también con unos ingresos peores antes de comprar nada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/npv-function",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion",
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente",
      "analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sale −54.17. Es menos de cero: con esa tasa, el horno te deja menos que el vecino. El horno no ha cambiado; ha cambiado con qué lo comparas."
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
                    "value": "=NPV(B7,B3:B5)+B2"
                  },
                  {
                    "type": "text",
                    "value": ". La lista empieza en el año 1."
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
                    "value": "Con el 8 %, 18.59. Con el 12 %, −15.36."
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
                    "value": "Si tu dinero puede ganar el 8 % en otro sitio, cómprala. Si puede ganar el 12 %, no."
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
      "NPV",
      "VNA",
      "valor presente neto"
    ],
    "titulo": "NPV"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/pmt": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El banco te deja pagarlo en 24 meses en vez de 12, con la misma tasa. ¿Qué argumento cambia? ¿La cuota será justo la mitad, algo más de la mitad o algo menos?"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "PMT"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (PAGO) calcula la "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "cuota"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (payment): el pago igual, período tras período, que deja un préstamo en cero. Necesita tres argumentos, en este orden:"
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
                    "value": "La tasa (rate): la tasa de interés de un período."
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
                    "value": "El número de pagos (nper): cuántas cuotas habrá en total."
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
                    "value": "El valor presente (pv): lo que te prestan hoy."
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
            "value": "Al escribirla, Excel muestra otros dos argumentos entre corchetes, [ ]. Los corchetes dicen que puedes dejarlos fuera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La tasa y los pagos tienen que hablar del mismo período. Si pagas cada mes, tasa mensual y número de meses."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El resultado sale negativo porque es dinero que sale de tu bolsillo. La cuota incluye el interés y la parte de la deuda que devuelves. No incluye seguros ni comisiones."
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
                        "value": "En ventas.xlsx, ve a A2501 de Scratch, la hoja de pruebas."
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
                        "value": "Escribe la fórmula y pulsa Entrar. "
                      },
                      {
                        "type": "inlineCode",
                        "value": "12%/12"
                      },
                      {
                        "type": "text",
                        "value": " es la tasa de un mes, 12 son los pagos y 1200, el préstamo."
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
              "code": "=PMT(12%/12,12,1200)",
              "exampleId": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/pmt/1",
              "exampleTitle": "Calcular cuota",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/pmt/1",
        "resultado": [
          {
            "datos": {
              "code": "-$106.62",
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
              "descripcion": "Excel en la hoja Scratch. A2501, seleccionada, muestra -$106.62. La barra de fórmulas contiene =PMT(12%/12,12,1200).",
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
                        "ref": "A2501",
                        "selected": true,
                        "tabla": null,
                        "value": "-$106.62"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2501",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2501
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2502",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2502",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2502
                  }
                ],
                "selection": "A2501",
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
                  "valor": "A2501"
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
                  "valor": "=PMT(12%/12,12,1200)"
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
                "value": "Pagarás 106.62 cada mes. PMT pone el signo de moneda ella sola. Tu Excel puede mostrar otra moneda, el número en rojo o entre paréntesis: también quiere decir negativo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Por dentro, cada cuota tiene dos partes, y cada mes se reparten de otra manera:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "El reparto de las tres primeras cuotas de 106.62. Mes 1: 12.00 de interés, devuelves 94.62 y debes 1105.38. Mes 2: 11.05 de interés, devuelves 95.56 y debes 1009.82. Mes 3: 10.10 de interés, devuelves 96.52 y debes 913.30.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "mes",
                      "resaltada": false
                    },
                    {
                      "nombre": "interés",
                      "resaltada": false
                    },
                    {
                      "nombre": "devuelves",
                      "resaltada": false
                    },
                    {
                      "nombre": "debes",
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
                        "valor": "12.00"
                      },
                      {
                        "resaltada": false,
                        "valor": "94.62"
                      },
                      {
                        "resaltada": false,
                        "valor": "1105.38"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "11.05"
                      },
                      {
                        "resaltada": false,
                        "valor": "95.56"
                      },
                      {
                        "resaltada": false,
                        "valor": "1009.82"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "10.10"
                      },
                      {
                        "resaltada": false,
                        "valor": "96.52"
                      },
                      {
                        "resaltada": false,
                        "valor": "913.30"
                      }
                    ]
                  ],
                  "nombre": "los tres primeros meses"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Las cantidades están redondeadas, así que una suma puede variar en 0.01. Como cada mes debes menos, el interés baja y devuelves más. En total pagas 12 × 106.62, unos 1279. De ellos, 1200 son la deuda y 79, el interés."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular cuota"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres una moto de 3000. La tienda te la financia al 18 % anual en 36 cuotas mensuales."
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
                    "value": "¿Qué fórmula da la cuota?"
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
                    "value": "La cuota sale 108.46. ¿Cuánto pagas en total y cuánto es interés?"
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
                    "value": "Con 24 cuotas, cada una sería de 149.77. ¿Cuánto interés te ahorras?"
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
    "ensena": "cuota-de-prestamo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner la tasa anual con pagos mensuales. "
          },
          {
            "type": "inlineCode",
            "value": "=PMT(12%,12,1200)"
          },
          {
            "type": "text",
            "value": " da −193.72. Son unos 2325 en total, casi el doble de lo que te prestaron."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: Excel entiende que el banco cobra el 12 % cada mes. Divide la tasa entre 12, como en el ejemplo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/pmt",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que cada mes devuelves 100 más el interés de lo que aún debes. El primer mes debes 1200: pagas 100 + 12 = 112. El último mes solo debes 100: pagas 100 + 1 = 101. Son doce pagos distintos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con pagos iguales, los primeros bajan un poco y los últimos suben otro poco:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "11",
            "12"
          ],
          "descripcion": "Dos líneas sobre los doce meses. La de los pagos distintos baja en línea recta de 112 a 101. La de los pagos iguales es plana, a la altura de 106.62. Se cruzan a mitad de año.",
          "ejes": {
            "horizontal": "mes"
          },
          "etiquetas": [],
          "minimo": 98,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "pagos distintos",
              "valores": [
                112,
                111,
                110,
                109,
                108,
                107,
                106,
                105,
                104,
                103,
                102,
                101
              ]
            },
            {
              "nombre": "pagos iguales",
              "valores": [
                106.62,
                106.62,
                106.62,
                106.62,
                106.62,
                106.62,
                106.62,
                106.62,
                106.62,
                106.62,
                106.62,
                106.62
              ]
            }
          ],
          "tipo": "lineas",
          "titulo": "Lo que pagas cada mes"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El eje empieza en 98 para que se vea la diferencia. La línea plana es la que calcula Excel."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si prefieres ver la cuota en positivo, pon un signo menos delante de la función: "
          },
          {
            "type": "inlineCode",
            "value": "=-PMT(12%/12,12,1200)"
          },
          {
            "type": "text",
            "value": " da 106.62."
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
            "value": "A calcular cuánto se paga cada mes por un préstamo."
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
            "value": "El banco te presta los 1200 del horno al 12 % anual, el 1 % cada mes. Quieres devolverlos en doce pagos iguales. Dividir 1200 entre 12 da 100, pero ahí falta el interés, y el interés cambia todos los meses."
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
            "value": "Una cuota baja no significa un préstamo barato: a veces solo alarga los pagos. Pregunta siempre tres cosas: la tasa, el número de cuotas y el total."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/funci%C3%B3n-pago-0214da64-9a63-4996-bc20-214433fa6441",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion",
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes",
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente",
      "analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambia el segundo: "
          },
          {
            "type": "inlineCode",
            "value": "=PMT(12%/12,24,1200)"
          },
          {
            "type": "text",
            "value": ", y da −56.49. La mitad de 106.62 es 53.31, así que es algo más de la mitad. Tienes el dinero más tiempo y pagas más interés: 24 × 56.49 son unos 1356, es decir, 156 de interés."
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
                    "value": "=PMT(18%/12,36,3000)"
                  },
                  {
                    "type": "text",
                    "value": ". Sale negativo, −108.46."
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
                    "value": "36 × 108.46 = 3904.56. Menos los 3000 de la moto, 904.56 de interés."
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
                    "value": "24 × 149.77 = 3594.48, es decir, 594.48 de interés. Te ahorras 904.56 − 594.48 = 310.08."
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
      "PMT",
      "PAGO"
    ],
    "titulo": "PMT"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/presupuesto-y-forecast": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En mayo usas el mismo presupuesto. Vendes 1700, y gastas 590 en material, 400 en alquiler y 110 en luz. Calcula las desviaciones a mano. ¿Cuáles son malas? ¿Cuánto queda de más o de menos?"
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
                "value": "presupuesto"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (budget) es un plan de dinero para un tiempo: cuánto esperas que entre y cuánto esperas que salga, línea por línea. Se escribe antes de empezar y después no se toca, aunque cambien los precios."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando pasa ese tiempo, al lado se escribe lo real. La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "desviación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (variance) de cada línea es la diferencia:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "desviación = real − presupuesto"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El signo se lee según la línea. Vender de más es bueno; gastar de más, malo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En un presupuesto es normal escribir los gastos sin el signo menos, porque la línea ya dice que son gastos. La resta se hace en la fórmula de lo que queda."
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
                        "value": "En dinero.xlsx añade una hoja con el botón + (Nueva hoja) y llámala Abril. Copia el plan y lo real:"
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
              "descripcion": "La hoja Abril con tres columnas, concepto, plan y real. Ventas, 1500 y 1400. Material, 500 y 560. Alquiler, 400 y 400. Luz, 100 y 90. En la fila 6 pone Queda, con B6 y C6 vacías. B6 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Abril",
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
                        "value": "concepto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "plan"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "real"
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
                        "value": "Ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "1500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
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
                        "value": "Material"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "560"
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
                        "value": "Alquiler"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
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
                        "value": "Luz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "90"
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
                        "value": "Queda"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": true,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                  "valor": "dinero.xlsx - Excel"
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
                  "activa": "Abril",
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
                    "Flujos",
                    "Bici",
                    "Fechas",
                    "Abril"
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
                        "value": "En B6 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B2-SUM(B3:B5)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar: las ventas menos la suma de los tres gastos. Vuelve a seleccionar B6 y arrastra el controlador de relleno, el cuadrito de su esquina, hacia la derecha, hasta C6. Al pasar de una columna a la siguiente, la fórmula cambia B por C."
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
                        "value": "En D1 escribe desviación. En D2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=C2-B2"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Vuelve a seleccionar D2 y arrastra su controlador de relleno hasta D6."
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
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/presupuesto-y-forecast/1",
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
              "descripcion": "La hoja Abril completa. Ventas, desviación -100. Material, 60. Alquiler, 0. Luz, -10. Queda, 500 en el plan, 350 en lo real y desviación -150. D2 está seleccionada y su fórmula es =C2-B2.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Abril",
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
                        "value": "concepto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "plan"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "real"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "desviación"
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
                        "value": "Ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "1500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": true,
                        "tabla": null,
                        "value": "-100"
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
                        "value": "Material"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "560"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "Alquiler"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "value": "Luz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "90"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "-10"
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
                        "value": "Queda"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "350"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "-150"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "D2",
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
                  "valor": "dinero.xlsx - Excel"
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
                  "valor": "D2"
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
                  "valor": "=C2-B2"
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
                  "activa": "Abril",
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
                    "Flujos",
                    "Bici",
                    "Fechas",
                    "Abril"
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
                "value": "Ahora sabes de dónde salen los 150 que faltan. Vendiste 100 menos y gastaste 60 más en material. La luz costó 10 menos y ayudó un poco: 100 + 60 − 10 = 150. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comparar el plan con lo real"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Organizas una cena para tus amigos. Pensabas juntar 500 y gastar 250 en comida, 120 en música y 100 en el local. Al final juntaste 450 y gastaste 230 en comida, 120 en música y 130 en el local."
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
                    "value": "¿Cuánto debía sobrar y cuánto sobró?"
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
                    "value": "Calcula la desviación de cada línea."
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
                    "value": "¿Qué dos líneas explican que falte dinero?"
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
    "ensena": "presupuesto",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar todas las desviaciones para saber cuánto falta. "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(D2:D5)"
          },
          {
            "type": "text",
            "value": " da −50, pero faltan 150."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: en las ventas, un número negativo es malo; en los gastos, es bueno. Al sumarlos juntos, los 60 de más en material parecen dinero ganado. Resta en la fila de lo que queda, como en D6."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/presupuesto-y-forecast",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vas al mercado con una lista y lo que piensas gastar en cada cosa. Al volver, pones al lado lo que dice el ticket:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La lista de la compra. Pan: pensabas 3 y el ticket dice 3. Fruta, resaltada: pensabas 6 y dice 9. Queso: pensabas 5 y dice 4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cosa",
                  "resaltada": false
                },
                {
                  "nombre": "pensabas",
                  "resaltada": false
                },
                {
                  "nombre": "ticket",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "pan"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "fruta"
                  },
                  {
                    "resaltada": true,
                    "valor": "6"
                  },
                  {
                    "resaltada": true,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "queso"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "la lista del mercado"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pensabas gastar 14 y gastaste 16. Línea por línea se ve el motivo: la fruta costó 3 más, y el queso, 1 menos."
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
            "value": "A comparar el dinero que planeaste con el que hubo y a encontrar dónde está la diferencia."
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
            "value": "Para abril contabas con que te quedaran 500 después de vender tus tazas y pagar los gastos. Llega el día 30 y te quedan 350. ¿Qué pasó? ¿Vendiste menos, gastaste más o las dos cosas?"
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
            "value": "Empieza por la línea que más se alejó del plan, sin mirar si es + o −. Y pregunta también por las buenas: un gasto que no llegó puede ser una factura sin pagar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dynamics365/project-operations/pro/budget/keyconcepts-projectbudget",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion",
      "analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta",
      "analisis-de-datos/excel/referencias/relativas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ventas, +200. Material, +90. Alquiler, 0. Luz, +10. Son malas las de material y luz: son gastos y salieron más altos que el plan."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quedan 600: 1700 − 1100. Son 100 más que en el plan. La desviación dice cuánto cambió el material, no por qué: puede que hicieras más tazas o que subiera el precio."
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
                    "value": "Debían sobrar 30: 500 − 470. Faltaron 30: 450 − 480 = −30."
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
                    "value": "Lo que juntaste, −50. Comida, −20. Música, 0. Local, +30."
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
                    "value": "Juntar 50 menos y pagar 30 más por el local. La comida costó 20 menos y lo suavizó: 50 + 30 − 20 = 60, los 60 que hay entre 30 y −30."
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
      "presupuesto",
      "presupuestos"
    ],
    "titulo": "Presupuesto"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/proyeccion-de-cierre": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El dueño cree que marzo irá según el plan y venderá 700. ¿Qué proyección sale? ¿Cuánto falta para el presupuesto?"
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
                "value": "proyección de cierre"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (forecast) es el resultado que esperas al final de un período, calculado antes de que acabe:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "proyección = lo real hasta hoy + un pronóstico de lo que falta"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No es el presupuesto. El presupuesto dice lo que querías y se queda quieto. La proyección dice lo que crees que pasará, y se rehace cada vez que termina un mes. Muchas empresas la llaman "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "forecast"
              }
            ],
            "type": "emphasis"
          },
          {
            "type": "text",
            "value": ", la misma palabra inglesa que para un pronóstico. Aquí los separamos: el pronóstico es solo lo que falta; la proyección le suma lo que ya pasó."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Como todo pronóstico, depende de una suposición. Dila siempre junto al número."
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
                        "value": "Abre ventas.xlsx en la hoja de metas (Targets). Guarda el plan de cada mes en la columna target y lo vendido en la columna actual:"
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 2,
              "description": "La hoja Targets. En la fila 2, enero, el plan es 600 y se vendieron 500. En la fila 3, febrero, el plan es 650 y se vendieron 700. Están seleccionadas C2 y C3, lo vendido.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "month"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "target"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "actual"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "2026-01-01"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "600"
                    },
                    {
                      "ref": "C2",
                      "selected": true,
                      "value": "500"
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "2026-02-01"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "650"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": "700"
                    }
                  ],
                  "fija": false,
                  "number": 3
                }
              ],
              "selection": "C2:C3",
              "sheet": "Targets"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El plan de marzo es 700. Ese mes aún no está en la hoja, por eso lo escribes tú en la fórmula. En A2511 de Scratch, la hoja de pruebas, escribe la primera fórmula y pulsa Entrar. Es el presupuesto de los tres meses."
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
                        "value": "En A2512 escribe la segunda. Suma lo vendido en enero y febrero y supone que marzo será como la media de los dos. AVERAGE (PROMEDIO) calcula esa media."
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
              "code": "=SUM(Targets!B2:B3)+700\n=SUM(Targets!C2:C3)+AVERAGE(Targets!C2:C3)",
              "exampleId": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/proyeccion-de-cierre/1",
              "exampleTitle": "Cerrar el trimestre",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/proyeccion-de-cierre/1",
        "resultado": [
          {
            "datos": {
              "code": "1950\n1800",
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
              "descripcion": "Excel en la hoja Scratch. A2511 muestra 1950 y A2512, 1800. A2512 está seleccionada y la barra de fórmulas contiene =SUM(Targets!C2:C3)+AVERAGE(Targets!C2:C3).",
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
                        "ref": "A2511",
                        "selected": false,
                        "tabla": null,
                        "value": "1950"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2511",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2511
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2512",
                        "selected": true,
                        "tabla": null,
                        "value": "1800"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2512",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2512
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2513",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2513",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2513
                  }
                ],
                "selection": "A2512",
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
                  "valor": "A2512"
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
                  "valor": "=SUM(Targets!C2:C3)+AVERAGE(Targets!C2:C3)"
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
                "value": "Lleva 1200 y supone 600 para marzo: 1800. Son 150 menos que el presupuesto. La tienda aún tiene todo marzo para hacer algo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Cerrar el trimestre"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un café tiene este presupuesto de ventas: 300, 300, 350 y 450 en los cuatro trimestres. El último siempre es el mejor, por las fiestas. En los dos primeros vendió 280 y 260."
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
                    "value": "¿Cuánto es el presupuesto del año y cuánto lleva vendido?"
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
                    "value": "Haz una proyección si lo que falta sale según el presupuesto."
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
                    "value": "Haz otra si los dos trimestres que faltan son como la media de los dos primeros."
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
                    "value": "¿Cuál de las dos suposiciones te parece peor? ¿Por qué?"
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
    "ensena": "proyeccion-de-cierre",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambiar el presupuesto para que coincida. Escribes 1800 donde ponía 1950, restas los dos números y sale 0 en vez de −150. Parece que todo va como se planeó."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: has borrado el número con el que te comparas. Deja el presupuesto en su celda y escribe la proyección en otra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/proyeccion-de-cierre",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pensabas tardar 60 minutos en auto. A mitad de camino, el mapa del celular dice que llegarás más tarde. Ha juntado lo que ya has tardado con lo que calcula que falta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres pasos unidos por flechas. Llevas 40 minutos, que ya pasaron. Faltan 35 con este tráfico, que se calculan. Total, 75 minutos.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Llevas 40 minutos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Llevas 40 minutos",
                  "hasta": "Faltan 35, con este tráfico",
                  "rotulo": "esto ya pasó"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Faltan 35, con este tráfico"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Faltan 35, con este tráfico",
                  "hasta": "Total: 75 minutos",
                  "rotulo": "esto se calcula"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Total: 75 minutos"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Llevas 40 minutos → Faltan 35, con este tráfico: esto ya pasó",
            "Faltan 35, con este tráfico → Total: 75 minutos: esto se calcula"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Tu plan sigue siendo 60. El mapa no lo borra: te dice que vas 15 minutos tarde, a tiempo para avisar."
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
            "value": "A calcular con cuánto acabarás un período cuando aún no ha terminado."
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
            "value": "Una tienda planeó vender 1950 entre enero y marzo. Han pasado enero y febrero, y lleva 1200. ¿Llegará? Si espera a que acabe marzo para mirarlo, ya no podrá hacer nada."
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
            "value": "Al cerrar cada mes, guarda la proyección que tenías. Si siempre fallas hacia el mismo lado, corrige la suposición."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dynamics365/fin-ops-core/fin-ops/analytics/column-definitions-financial-reports",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/presupuesto-y-forecast",
      "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/definicion",
      "analisis-de-datos/excel/agregaciones/average"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "1200 + 700 = 1900. Faltan 50. La parte real es la misma en las dos proyecciones; lo que cambia es la suposición sobre marzo."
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
                    "value": "El presupuesto es 1400 y lleva 540."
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
                    "value": "540 + 350 + 450 = 1340. Faltarían 60."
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
                    "value": "La media es 270. 540 + 270 + 270 = 1080. Faltarían 320."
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
                    "value": "La media: olvida que el último trimestre es el mejor, así que seguramente se queda corta. La otra tampoco es segura, porque hasta ahora el café ha vendido menos de lo previsto."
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
      "proyección de cierre",
      "proyecciones de cierre"
    ],
    "titulo": "Proyección de cierre"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Te prestan 500 al 24 % anual y pagas cada mes. ¿Cuánto interés pagas el primer mes? ¿Y si pagaras cada tres meses, cuánto sería el primer pago de interés?"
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
                "value": "interés"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es lo que se paga por usar dinero de otro. La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "tasa de interés"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (interest rate) es ese pago en porcentaje y por un tiempo. «12 % anual» quiere decir que cada 100 prestados cuestan 12 al año."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tasa tiene, por tanto, dos partes: el porcentaje y el tiempo al que se refiere, que es su "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "período"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ". El período de «12 % anual» es un año. Para saber lo que pagas cada mes, necesitas una tasa cuyo período sea un mes. La ayuda de Excel la saca dividiendo la tasa anual entre los 12 meses:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "tasa mensual = tasa anual ÷ 12"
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
                        "value": "Abre ventas.xlsx en Scratch, la hoja de pruebas. Escribe A2481 en el cuadro de nombres y pulsa Entrar."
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
                        "value": "Escribe la primera fórmula de abajo y pulsa Entrar. Reparte el 12 % entre los 12 meses."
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
                        "value": "En A2482 escribe la segunda y pulsa Entrar. Es el interés de un año, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "1200*12%"
                      },
                      {
                        "type": "text",
                        "value": ", dividido entre 12."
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
              "code": "=12%/12\n=1200*12%/12",
              "exampleId": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes/1",
              "exampleTitle": "El interés del primer mes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes/1",
        "resultado": [
          {
            "datos": {
              "code": "0.01\n12",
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
              "descripcion": "Excel en la hoja Scratch. A2481 muestra 0.01 y A2482, 12. A2482 está seleccionada y la barra de fórmulas contiene =1200*12%/12.",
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
                        "ref": "A2481",
                        "selected": false,
                        "tabla": null,
                        "value": "0.01"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2481",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2481
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2482",
                        "selected": true,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2482",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2482
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2483",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2483",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2483
                  }
                ],
                "selection": "A2482",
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
                  "valor": "A2482"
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
                  "valor": "=1200*12%/12"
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
                "value": "0.01 es el 1 %: tu Excel puede mostrarlo de una forma o de la otra. El primer mes debes 1200 y el banco te cobra 12, el 1 % de lo que debes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El interés del primer mes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos tiendas te prestan 800, que devolverás mes a mes. La primera cobra el 18 % anual. La segunda cobra «solo el 2 %» y, en letra pequeña, mensual."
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
                    "value": "¿Qué tasa mensual tiene la primera?"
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
                    "value": "¿Cuánto interés cobra cada una el primer mes?"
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
                    "value": "La primera anuncia su tasa por año. ¿Cuál sería la de la segunda, sacada de la misma forma?"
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
    "ensena": "tasa-de-interes",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar la tasa del año para un mes. "
          },
          {
            "type": "inlineCode",
            "value": "=1200*12%"
          },
          {
            "type": "text",
            "value": " da 144, y parece que el banco cobra 144 el primer mes. A ese paso, en un año pagarías 1728 de interés por un préstamo de 1200."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: el 12 % es de un año y el pago es de un mes. Divide entre 12."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El dinero prestado se alquila, como una bici. Nadie dice «la bici cuesta 5». Dice «5 la hora», porque el precio de un alquiler no se entiende sin su tiempo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres alquileres con su precio y su tiempo. Una bici, 5 cada hora. Un auto, 40 cada día. 100 de dinero, 12 cada año. Está resaltado el último.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué alquilas",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "cada",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "una bici"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "hora"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "un auto"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": false,
                    "valor": "día"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "100 de dinero"
                  },
                  {
                    "resaltada": true,
                    "valor": "12"
                  },
                  {
                    "resaltada": true,
                    "valor": "año"
                  }
                ]
              ],
              "nombre": "precios de alquiler"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si tienes la bici tres horas, pagas 15. Con el dinero pasa igual: medio año cuesta la mitad que un año."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si llega el día de pagar el interés y no lo pagas, se suma a la deuda, y el mes siguiente también paga interés. Al 1 % mensual, 100 se convierten en 112.68 al cabo de un año, no en 112. Algunos bancos anuncian esa otra tasa, 12.68 %, y la llaman tasa efectiva anual. Esa no se divide entre 12. La que se divide se llama tasa nominal. Pregunta cuál te están dando."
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
            "value": "A pasar una tasa de un año a la de un mes y a calcular cuánto cuesta un préstamo ese mes."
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
            "value": "Quieres comprar el horno de 1200 y no tienes el dinero. El banco te lo presta «al 12 % anual» y se lo devolverás mes a mes. ¿Cuánto te cobra por el primer mes? El 12 % de 1200 son 144, pero eso es lo de un año entero."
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
            "value": "Escribe siempre la tasa con su apellido: «1 % mensual», nunca «1 %» a secas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/uso-de-f%C3%B3rmulas-de-excel-para-calcular-pagos-y-ahorros-11cb708f-c137-4ef8-bcf3-5137aaeb4b20",
    "requiere": [
      "analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos"
    ],
    "respuesta": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cada mes: la tasa es 24 % ÷ 12 = 2 %, y el 2 % de 500 son 10."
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
                    "value": "Cada tres meses: en un año hay cuatro períodos. La tasa es 24 % ÷ 4 = 6 %, y el 6 % de 500 son 30."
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
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "18 % ÷ 12 = 1.5 % mensual."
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
                    "value": "La primera, el 1.5 % de 800: 12. La segunda, el 2 % de 800: 16."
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
                    "value": "2 % × 12 = 24 % anual. El 2 % parecía menor que el 18 %, pero es la tienda más cara."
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
      "tasa de interés",
      "tasas de interés"
    ],
    "titulo": "Tasa de interés"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otro comprador te ofrece 150 hoy o 180 dentro de dos años. Con la misma cuenta al 10 %, ¿qué trato es mejor?"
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
                "value": "valor presente"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (present value) de un dinero futuro es la cantidad que, puesta hoy a crecer con una tasa, llegaría justo a él:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "valor presente = dinero futuro ÷ (1 + tasa) ^ períodos"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El signo ^ multiplica un número por sí mismo: "
          },
          {
            "type": "inlineCode",
            "value": "1.10^2"
          },
          {
            "type": "text",
            "value": " es 1.10 × 1.10, y "
          },
          {
            "type": "inlineCode",
            "value": "1.10^3"
          },
          {
            "type": "text",
            "value": ", 1.10 × 1.10 × 1.10. A este camino hacia atrás se le llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "descontar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", y a la tasa que usas, "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "tasa de descuento"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (discount rate). No tiene que ver con el descuento de una tienda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La tasa la eliges tú. Suele ser la que ganarías si tuvieras ya el dinero, por ejemplo en tu cuenta. La tasa y los períodos van juntos: si la tasa es anual, los períodos son años."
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
                "value": "Te pagarán 100 dentro de un año y otros 100 dentro de dos. Tu cuenta da el 10 % anual."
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
                        "value": "En ventas.xlsx, ve a A2491 de Scratch, la hoja de pruebas. Escribe la primera fórmula y pulsa Entrar. El paréntesis suma primero: 1 más 10 % es 1.10."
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
                        "value": "En A2492 escribe la segunda. Es la misma con "
                      },
                      {
                        "type": "inlineCode",
                        "value": "^2"
                      },
                      {
                        "type": "text",
                        "value": " detrás del paréntesis, porque son dos años. Si al pulsar la tecla ^ no aparece nada, pulsa después la barra espaciadora."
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
              "code": "=100/(1+10%)\n=100/(1+10%)^2",
              "exampleId": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente/1",
              "exampleTitle": "Descontar un flujo",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente/1",
        "resultado": [
          {
            "datos": {
              "code": "90.909090909\n82.644628099",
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
              "descripcion": "Excel en la hoja Scratch. A2491 muestra 90.9090909 y A2492, 82.6446281. A2492 está seleccionada y la barra de fórmulas contiene =100/(1+10%)^2.",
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
                        "ref": "A2491",
                        "selected": false,
                        "tabla": null,
                        "value": "90.9090909"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2491",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2491
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2492",
                        "selected": true,
                        "tabla": null,
                        "value": "82.6446281"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2492",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2492
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2493",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2493",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2493
                  }
                ],
                "selection": "A2492",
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
                  "valor": "A2492"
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
                  "valor": "=100/(1+10%)^2"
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
                "value": "Los primeros 100 valen hoy unos 90.91, y los segundos, 82.64. Si hoy tuvieras 82.64 en esa cuenta, dentro de dos años habría 100. Tu Excel puede mostrar menos decimales: depende del ancho de la columna, y el número es el mismo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Ya puedes contestar al comprador de la mesa. Los 100 de dentro de un año valen hoy 90.91, un poco más que los 90 que te da ahora. Conviene esperar, si te fías de él."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Descontar un flujo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vendes un auto. Tu vecina te da 2000 hoy. Tu primo te dará 2300 dentro de dos años, y te fías de él."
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
                    "value": "Tu cuenta da el 8 % anual. ¿Cuánto valen hoy los 2300 de tu primo? ¿Qué oferta es mejor?"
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
                    "value": "¿Y si la cuenta diera el 5 %?"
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
    "ensena": "valor-presente",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quitar el 10 % en vez de dividir. "
          },
          {
            "type": "inlineCode",
            "value": "=100*(1-10%)"
          },
          {
            "type": "text",
            "value": " da 90, y parece lo mismo. Pero pon 90 en la cuenta: al 10 % ganan 9 y dentro de un año hay 99, no 100."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: el 10 % se gana sobre lo que pones hoy, no sobre lo que tendrás después. Para volver atrás, divide."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pones 100 en una cuenta que paga el 10 % al año. Al cabo de un año hay 110. Al segundo año el 10 % se calcula sobre 110, y hay 121."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres cantidades unidas por flechas. Hoy, 100. En un año, 110. En dos años, 121. En cada flecha se multiplica por 1.10.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Hoy: 100"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Hoy: 100",
                  "hasta": "En un año: 110",
                  "rotulo": "× 1.10"
                }
              ],
              "nodos": [
                {
                  "rotulo": "En un año: 110"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "En un año: 110",
                  "hasta": "En dos años: 121",
                  "rotulo": "× 1.10"
                }
              ],
              "nodos": [
                {
                  "rotulo": "En dos años: 121"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Hoy: 100 → En un año: 110: × 1.10",
            "En un año: 110 → En dos años: 121: × 1.10"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hacia adelante se multiplica por 1.10 cada año: el 1 es lo que había y el 0.10, lo que se añade. Para volver hacia atrás se divide: 121 ÷ 1.10 = 110, y 110 ÷ 1.10 = 100. Así, para esa cuenta, 121 dentro de dos años son lo mismo que 100 hoy."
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
            "value": "A calcular cuánto vale hoy un dinero que llegará más tarde."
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
            "value": "Vendes una mesa y el comprador te ofrece dos tratos: 90 hoy o 100 dentro de un año. ¿Cuál es mejor? 100 es más que 90, pero hay que esperar. Para comparar, los dos tienen que estar en el mismo momento."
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
            "value": "Cuanto más lejos está un dinero, menos vale hoy. Y cuanto más alta es la tasa, más se encoge."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/pv-function",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion",
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes",
      "analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El de hoy. "
          },
          {
            "type": "inlineCode",
            "value": "=180/(1+10%)^2"
          },
          {
            "type": "text",
            "value": " da unos 148.76: los 180 de dentro de dos años valen hoy algo menos que 150."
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
                    "value": "=2300/(1+8%)^2"
                  },
                  {
                    "type": "text",
                    "value": " da unos 1971.88. Es mejor la de tu vecina, por 28."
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
                    "value": "=2300/(1+5%)^2"
                  },
                  {
                    "type": "text",
                    "value": " da unos 2086.17. Ahora es mejor la de tu primo, por 86."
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
        "datos": [
          {
            "type": "text",
            "value": "El trato es el mismo. Al bajar la tasa, esperar cuesta menos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "valor presente",
      "tasa de descuento"
    ],
    "titulo": "Valor presente"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/xirr": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la ficha anterior, el hotel retrasaba los 900 hasta enero de 2028. Con esa fecha, XIRR da el 11.30 %. El dinero es el mismo: ¿por qué baja tanto?"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "XIRR"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (TIR.NO.PER) da la tasa anual con la que XNPV da cero. Necesita dos argumentos, en este orden:"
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
                    "value": "Los flujos (values): todos, también el primero."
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
                    "value": "Las fechas (dates): una por flujo."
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
            "value": "Como cuenta los días, su resultado siempre es "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "anual"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", aunque los flujos estén separados por semanas. No es una simple regla de tres, porque lo ganado también gana: un 5 % en medio año no es un 10 % al año, sino un 10.25 %, porque 1.05 × 1.05 = 1.1025."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Igual que IRR, necesita al menos un número negativo y uno positivo."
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
                        "value": "Abre dinero.xlsx en la hoja Fechas. Las fechas están en A2:A4 y los flujos, en B2:B4."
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
                        "value": "En A8 escribe XIRR. En B8 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=XIRR(B2:B4,A2:A4)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Sale 0.206925961, o el mismo número con menos decimales."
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
                        "value": "Selecciona B8. En la cinta (pestaña Inicio, Home), pulsa el botón % y después, dos veces, el de aumentar decimales (Increase Decimal)."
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
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/xirr/1",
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
              "descripcion": "La hoja Fechas con los tres flujos y sus fechas. Tasa 10%, XNPV 94.4776113 y XIRR 20.69%. B8 está seleccionada y su fórmula es =XIRR(B2:B4,A2:A4).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Fechas",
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
                        "value": "fecha"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "flujo"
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
                        "value": "1/15/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "-1200"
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
                        "value": "7/20/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "value": "1/15/2027"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "900"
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
                        "value": "Tasa"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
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
                        "value": "XNPV"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "94.4776113"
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
                        "value": "XIRR"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": true,
                        "tabla": null,
                        "value": "20.69%"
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
                  "valor": "dinero.xlsx - Excel"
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
                  "valor": "=XIRR(B2:B4,A2:A4)"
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
                  "activa": "Fechas",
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
                    "Flujos",
                    "Bici",
                    "Fechas"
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
                "value": "Con los pagos del hotel, el horno rinde el 20.69 % anual, más del doble que la cuenta del 10 %. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "La tasa del horno con fechas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Prestas 1000 a tu primo el 1 de marzo de 2026. Te devuelve 500 el 1 de septiembre de 2026 y 600 el 1 de marzo de 2027."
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
                    "value": "Escribe los tres flujos con su signo."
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
                    "value": "En una hoja nueva, las fechas estarían en A2:A4 y los flujos, en B2:B4. ¿Qué fórmula da la tasa anual?"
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
                    "value": "Sale 13.16 %. Una cuenta te daba el 8 %. ¿Hiciste bien?"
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
                    "value": "Si en vez de esos dos pagos te devolviera 1100 el 1 de marzo de 2027, ¿qué tasa saldría? Hazlo sin Excel."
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
    "ensena": "tasa-interna-de-retorno-con-fechas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar IRR con fechas sueltas. "
          },
          {
            "type": "inlineCode",
            "value": "=IRR(B2:B4)"
          },
          {
            "type": "text",
            "value": " muestra 10%, que con dos decimales es 9.91%. Parece que el horno rinde lo mismo que la cuenta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: IRR no ve las fechas. Cree que entre fila y fila pasa el mismo tiempo, y ese 9.91 % es por fila, no por año. Con fechas, usa XIRR."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/xirr",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos autos recorren 60 kilómetros. Uno tarda 30 minutos y el otro, 90. Para compararlos no hace falta que los dos viajen justo una hora: se dice cuánto harían en una hora."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos autos que recorren 60 kilómetros. El rojo tarda 30 minutos, que son 120 kilómetros por hora. El azul tarda 90 minutos, que son 40 kilómetros por hora. Está resaltada la columna de los kilómetros por hora.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "auto",
                  "resaltada": false
                },
                {
                  "nombre": "minutos",
                  "resaltada": false
                },
                {
                  "nombre": "km por hora",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "rojo"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  },
                  {
                    "resaltada": true,
                    "valor": "120"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "azul"
                  },
                  {
                    "resaltada": false,
                    "valor": "90"
                  },
                  {
                    "resaltada": true,
                    "valor": "40"
                  }
                ]
              ],
              "nombre": "la misma distancia"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con el dinero se hace lo mismo. Dure lo que dure, se dice cuánto rinde en un año."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En estas dos funciones cambia el orden: XNPV empieza por la tasa y XIRR, por los flujos. Si en XIRR pones las fechas antes que los flujos, sale un error."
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
            "value": "A saber qué porcentaje al año rinde una compra cuando el dinero llega en fechas sueltas."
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
            "value": "Compraste el horno en enero de 2026 por 1200. El hotel paga 500 en julio y 900 en enero de 2027. Quieres comparar el horno con una cuenta que da «el 10 % anual». Necesitas que el horno también diga un porcentaje por año."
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
            "value": "Desconfía de un porcentaje enorme si solo han pasado unos días. Ganar 1 por cada 100 en una semana es poco dinero, pero al año parece muchísimo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xirr-function",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/irr",
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/xnpv-y-xirr"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Porque la tasa es por año, y ahora tardas dos en cobrarlo todo. Ganas los mismos 200, pero los repartes en más tiempo."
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
                    "value": "−1000, 500 y 600. Prestar es dinero que sale."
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
                    "value": "=XIRR(B2:B4,A2:A4)"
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
                    "value": "Sí: 13.16 es más que 8."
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
                    "value": "El 10 %. Ganas 100 por 1000 en un año justo. Con los dos pagos la tasa era mayor porque recuperabas la mitad antes."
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
      "XIRR",
      "TIR.NO.PER"
    ],
    "titulo": "XIRR"
  },
  "analisis-de-datos/excel/funciones-financieras-y-presupuestos/xnpv-y-xirr": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El hotel avisa: los 900 llegarán un año más tarde, el 15 de enero de 2028. ¿Subirá o bajará el resultado? Escribe "
          },
          {
            "type": "inlineCode",
            "value": "2028-01-15"
          },
          {
            "type": "text",
            "value": " en A4 y míralo. Después devuelve la fecha a "
          },
          {
            "type": "inlineCode",
            "value": "2027-01-15"
          },
          {
            "type": "text",
            "value": " y guarda: usarás esta hoja en la ficha siguiente."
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "XNPV"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (VNA.NO.PER) calcula el valor presente neto de unos flujos con fecha. Necesita tres argumentos, en este orden:"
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
                    "value": "La tasa (rate): siempre "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "anual"
                      }
                    ],
                    "type": "strong"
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
                    "value": "Los flujos (values): todos, también el primero."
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
                    "value": "Las fechas (dates): una por flujo, en el mismo orden."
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
            "value": "La primera fecha es el «hoy» del cálculo. Excel mira cuántos días hay desde ella hasta cada flujo y descuenta solo ese tiempo, con años de 365 días. El primer flujo está a cero días, así que cuenta entero. Por eso no hay que sumarlo aparte, como en NPV."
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
                        "value": "En dinero.xlsx añade una hoja con el botón + (Nueva hoja) y llámala Fechas."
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
                        "value": "Escribe fecha en A1 y flujo en B1. En A2, A3 y A4 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "2026-01-15"
                      },
                      {
                        "type": "text",
                        "value": ", "
                      },
                      {
                        "type": "inlineCode",
                        "value": "2026-07-20"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "2027-01-15"
                      },
                      {
                        "type": "text",
                        "value": ": año, mes y día. Excel las mostrará como lo haga tu computadora, por ejemplo 15/01/2026."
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
                        "value": "En B2, B3 y B4 escribe -1200, 500 y 900."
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
                        "value": "En A6 escribe Tasa y en B6, 10%."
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
                        "value": "En A7 escribe XNPV. En B7 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=XNPV(B6,B2:B4,A2:A4)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar: la tasa, los flujos y las fechas."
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
        "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/xnpv-y-xirr/1",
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
              "descripcion": "La hoja Fechas. 1/15/2026, -1200. 7/20/2026, 500. 1/15/2027, 900. Tasa, 10%. XNPV, 94.4776113. B7 está seleccionada y su fórmula es =XNPV(B6,B2:B4,A2:A4).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Fechas",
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
                        "value": "fecha"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "flujo"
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
                        "value": "1/15/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "-1200"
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
                        "value": "7/20/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "value": "1/15/2027"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "900"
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
                        "value": "Tasa"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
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
                        "value": "XNPV"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": true,
                        "tabla": null,
                        "value": "94.4776113"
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
                  "valor": "dinero.xlsx - Excel"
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
                  "valor": "=XNPV(B6,B2:B4,A2:A4)"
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
                  "activa": "Fechas",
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
                    "Flujos",
                    "Bici",
                    "Fechas"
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
                "value": "En la figura las fechas van con el mes delante: 7/20/2026 es el 20 de julio."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Sale 94.48, más de cero: con estos cobros, el horno te deja más que una cuenta al 10 %. XNPV no pone el signo de moneda ni redondea."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los 500 de julio están a 186 días, que son 186/365 de año. Excel calcula "
              },
              {
                "type": "inlineCode",
                "value": "500/(1+10%)^(186/365)"
              },
              {
                "type": "text",
                "value": ", que da 476.30: detrás de ^ también puede ir una parte de año. Los 900 están a 365 días, un año justo, y valen 818.18. Suman 1294.48; quita los 1200."
              }
            ],
            "tipo": "texto"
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
        "titulo": "Evaluar flujo fechado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El 16 de marzo de 2026 pagas 300 por un curso de cerámica. Gracias a él cobras 120 el 15 de junio y 220 el 14 de diciembre. Tu dinero podría rendir el 12 % anual."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una hoja nueva con las fechas en A2:A4, los flujos en B2:B4 y la tasa en B6. Si quieres probarlo en Excel, crea esa hoja y no toques Fechas."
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
                    "value": "¿Qué valor va en B2?"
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
                    "value": "¿Qué fórmula da el valor presente neto?"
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
                    "value": "Sale 18.78. ¿Te convino pagar el curso?"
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
                    "value": "Pones por error 2025 en la fecha de junio. ¿Qué verás?"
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
    "ensena": "valor-presente-neto-con-fechas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sacar el primer flujo de la lista, como en NPV. "
          },
          {
            "type": "inlineCode",
            "value": "=XNPV(B6,B3:B4,A3:A4)+B2"
          },
          {
            "type": "text",
            "value": " da 158.90, y el horno parece mejor de lo que es."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: la primera fecha de la lista es ahora el 20 de julio. Excel la toma como «hoy» y no descuenta los seis meses que tarda en llegar. Pasa siempre la lista entera."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-financieras-y-presupuestos/xnpv-y-xirr",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alquilas un auto dos veces, a 20 por día. La primera vez lo tienes 3 días y la segunda, 30. Son dos alquileres, pero nadie te cobraría lo mismo por los dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos alquileres de auto a 20 por día. El primero dura 3 días y cuesta 60. El segundo dura 30 días y cuesta 600. Está resaltada la columna de los días.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "alquiler",
                  "resaltada": false
                },
                {
                  "nombre": "días",
                  "resaltada": true
                },
                {
                  "nombre": "pagas",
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
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "dos alquileres"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "NPV cuenta filas. Con fechas sueltas hay que contar días."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si sale "
          },
          {
            "type": "inlineCode",
            "value": "#NUM!"
          },
          {
            "type": "text",
            "value": " ("
          },
          {
            "type": "inlineCode",
            "value": "#¡NUM!"
          },
          {
            "type": "text",
            "value": "), hay una fecha anterior a la primera o no hay tantas fechas como flujos. Si sale "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": " ("
          },
          {
            "type": "inlineCode",
            "value": "#¡VALOR!"
          },
          {
            "type": "text",
            "value": "), Excel guardó alguna fecha como texto: escríbela otra vez."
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
            "value": "A valorar una compra cuando el dinero llega en fechas sueltas."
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
            "value": "Un hotel te encarga dos vajillas. Compras el horno por 1200 el 15 de enero de 2026. El hotel te pagará 500 el 20 de julio y 900 el 15 de enero de 2027. Entre el primer pago y el segundo no hay un año, sino seis meses. NPV no lo sabe: solo ve filas."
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
            "value": "Si el dinero llega cada mes o cada año, puntual, te basta NPV con la tasa de ese mes o de ese año. Si cada pago lleva su fecha, usa las fechas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xnpv-function",
    "requiere": [
      "analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr",
      "analisis-de-datos/excel/fechas-y-horas/definicion",
      "analisis-de-datos/excel/fechas-y-horas/days-y-datedif"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Baja a 20.10. Los 900 están ahora a dos años y valen hoy menos. Sigue por encima de cero, así que el horno aún conviene, aunque por poco."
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
                    "value": "−300, porque es un pago."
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
                    "value": "=XNPV(B6,B2:B4,A2:A4)"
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
                    "value": "Sí: 18.78 es más de cero. Te deja más que el 12 %."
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
                    "value": "#NUM!"
                  },
                  {
                    "type": "text",
                    "value": ". Junio de 2025 es anterior a la primera fecha."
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
      "XNPV",
      "VNA.NO.PER"
    ],
    "titulo": "XNPV"
  }
};
