// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "quantity"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "2"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": true,
                        "tabla": "fila",
                        "value": "1"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E4",
                        "selected": true,
                        "tabla": "banda",
                        "value": "2"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
                        "selected": true,
                        "tabla": "fila",
                        "value": "3"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E6",
                        "selected": true,
                        "tabla": "banda",
                        "value": "2"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E7",
                        "selected": true,
                        "tabla": "fila",
                        "value": "4"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E8",
                        "selected": true,
                        "tabla": "banda",
                        "value": "1"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E9",
                        "selected": true,
                        "tabla": "fila",
                        "value": "2"
                      },
                      {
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
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "E2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": true,
                  "resaltada": false,
                  "valor": "2"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": true,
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
              "exampleTitle": "Sumar los importes de todos los pedidos",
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "A111",
                        "selected": true,
                        "tabla": null,
                        "value": "2100"
                      },
                      {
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "A112",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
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
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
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
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "A111"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": true,
                  "resaltada": true,
                  "valor": "=SUM(tSales[amount])"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": true,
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
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
        "titulo": "Sumar los importes de todos los pedidos"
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
