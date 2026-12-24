// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/estadistica-descriptiva/correl": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una cafetería compara la temperatura de cada día con lo que vende. Con los helados, la correlación es 0.9. Con el chocolate caliente, −0.9. ¿Alguna de las dos relaciones es más fuerte?"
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
                "value": "correlación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (correlation) es un número de −1 a 1. Dice si dos listas se mueven juntas y cuánto se parecen sus puntos a una línea recta."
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
                    "value": "Cerca de 1: cuando una sube, la otra también."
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
                    "value": "Cerca de −1: cuando una sube, la otra baja."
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
                    "value": "Cerca de 0: ninguna recta los sigue."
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
            "value": "El signo dice hacia dónde. El tamaño, sin mirar el signo, dice con cuánta fuerza."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "CORREL (COEF.DE.CORREL) lleva las dos listas. Tienen que ser igual de largas, con cada pareja en la misma fila."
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
                        "value": "Estos son los puntos de la hoja de ventas (Sales): el precio de una unidad (unit_price) y la cantidad (quantity) de cada pedido. Hay ocho pedidos y se ven seis puntos, porque dos parejas se repiten."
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
              "botones": [],
              "descripcion": "Seis puntos visibles. Con precio 50 hay puntos en 2 y 4 unidades. Con precio 100, en 2 y 3. Con precio 300, en 1 y 2.",
              "ejes": {
                "horizontal": "Precio",
                "vertical": "Cantidad"
              },
              "etiquetas": [],
              "partes": [],
              "puntos": [
                [
                  100,
                  2
                ],
                [
                  300,
                  1
                ],
                [
                  300,
                  2
                ],
                [
                  100,
                  3
                ],
                [
                  50,
                  2
                ],
                [
                  50,
                  4
                ],
                [
                  300,
                  1
                ],
                [
                  50,
                  2
                ]
              ],
              "tendencia": false,
              "tipo": "dispersion",
              "titulo": "Precio y cantidad"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A2361 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar."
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
              "code": "=CORREL(tSales[unit_price],tSales[quantity])",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/correl/1",
              "exampleTitle": "Precio y cantidad",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/correl/1",
        "resultado": [
          {
            "datos": {
              "code": "-0.663643409",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2361. La celda muestra los decimales que caben:"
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
              "descripcion": "Excel en la hoja Scratch. A2361, seleccionada, muestra −0.6636434, con menos decimales porque no caben más. La barra de fórmulas contiene =CORREL(tSales[unit_price],tSales[quantity]).",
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
                        "ref": "A2361",
                        "selected": true,
                        "tabla": null,
                        "value": "-0.6636434"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2361",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2361
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2362",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2362",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2362
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2363",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2363",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2363
                  }
                ],
                "selection": "A2361",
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
                  "valor": "A2361"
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
                  "valor": "=CORREL(tSales[unit_price],tSales[quantity])"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El signo es negativo: en estos pedidos, cuanto más caro, menos unidades."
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
                        "value": "0.66 queda lejos de 0, pero también de 1: hay relación, y no todos los pedidos la siguen."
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
                        "value": "Son ocho pedidos. Con tan pocos, uno solo puede cambiar mucho el número, y no prueba que pase siempre."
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
        "titulo": "Precio y cantidad"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda compara tres parejas de listas. Anuncios y ventas: 0.2. Lluvia y paraguas vendidos: 0.8. Precio y unidades vendidas: −0.9. ¿Cuál es la más fuerte? ¿Cuál la más débil? ¿Lloverá más si la tienda regala paraguas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "correlacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tomarla por una causa. Ya lo viste con los puntos, y con el número pasa igual. En los incendios, el número de bomberos y los daños tienen una correlación alta. Mandar menos bomberos no reduce los daños: los incendios grandes traen más bomberos y más daños."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/correl",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pon una regla sobre los puntos. Aquí todos la tocan, y la relación es total, 1:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Cinco puntos en línea recta hacia arriba. 1 kilo cuesta 2 euros, 2 kilos 4, 3 kilos 6, 4 kilos 8 y 5 kilos 10.",
          "ejes": {
            "horizontal": "kilos de naranjas",
            "vertical": "euros"
          },
          "etiquetas": [],
          "partes": [],
          "puntos": [
            [
              1,
              2
            ],
            [
              2,
              4
            ],
            [
              3,
              6
            ],
            [
              4,
              8
            ],
            [
              5,
              10
            ]
          ],
          "tendencia": false,
          "tipo": "dispersion",
          "titulo": "Todos en la regla"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Aquí ninguna regla los sigue, y la relación es 0:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Cinco puntos repartidos como en la cara de un dado. Hay personas que calzan un 36 y han leído 1 o 5 libros, una con un 40 y 3 libros, y dos con un 44 y 1 o 5 libros.",
          "ejes": {
            "horizontal": "número de zapato",
            "vertical": "libros leídos"
          },
          "etiquetas": [],
          "partes": [],
          "puntos": [
            [
              36,
              1
            ],
            [
              36,
              5
            ],
            [
              40,
              3
            ],
            [
              44,
              1
            ],
            [
              44,
              5
            ]
          ],
          "tendencia": false,
          "tipo": "dispersion",
          "titulo": "Ninguna regla sirve"
        },
        "tipo": "grafica"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "CORREL solo ve líneas rectas. Con 1, 2, 3, 4 y 5 en una lista y 4, 1, 0, 1 y 4 en la otra da 0, aunque los puntos dibujan una curva clara. Mira siempre el gráfico antes que el número."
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
            "value": "A poner un número a lo que se ve en un gráfico de dispersión."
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
            "value": "Miras los puntos de precio y cantidad y dices: «Lo caro se pide menos». Tu socio mira los mismos puntos y dice: «Yo no veo nada». Con un número es más fácil ponerse de acuerdo."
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
            "value": "Una correlación te dice dónde mirar, no qué hacer."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/correl-function",
    "requiere": [
      "analisis-de-datos/excel/graficos/dispersion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No, son igual de fuertes. Los dos números están a la misma distancia de 0. Cuando sube la temperatura, suben los helados y baja el chocolate."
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
            "value": "La más fuerte es la de precio y unidades: 0.9, sin mirar el signo. Al subir el precio, se vende menos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La más débil es la de anuncios y ventas, la más cercana a 0."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Regalar paraguas no trae lluvia. La correlación es la misma en los dos sentidos y no dice cuál causa cuál."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "correlación",
      "CORREL",
      "COEF.DE.CORREL"
    ],
    "titulo": "CORREL"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/cuartiles": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué darán "
          },
          {
            "type": "inlineCode",
            "value": "=QUARTILE.INC(tSales[amount],0)"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "=QUARTILE.INC(tSales[amount],4)"
          },
          {
            "type": "text",
            "value": "? ¿Qué dos funciones que ya conoces dan lo mismo?"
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
            "value": "Los "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "cuartiles"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (quartiles) son los tres números que caen en los pliegues:"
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
                    "value": "El primero, Q1, está a un cuarto del camino. Es el percentil 25."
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
                    "value": "El segundo, Q2, está a la mitad. Es la mediana."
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
                    "value": "El tercero, Q3, está a tres cuartos. Es el percentil 75."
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
            "value": "QUARTILE.INC (CUARTIL.INC) lleva la lista y el número del cuartil: 1, 2 o 3. Con 0 da el menor, y con 4, el mayor."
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
                        "value": "Estos son los importes (amount) de la hoja de ventas (Sales), ordenados: 100, 100, 200, 200, 300, 300, 300 y 600."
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
                        "value": "En A2351, A2352 y A2353 de Scratch, la hoja de pruebas, escribe estas fórmulas y pulsa Entrar después de cada una."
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
              "code": "=QUARTILE.INC(tSales[amount],1)\n=QUARTILE.INC(tSales[amount],2)\n=QUARTILE.INC(tSales[amount],3)",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/cuartiles/1",
              "exampleTitle": "Los cuartiles de los importes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/cuartiles/1",
        "resultado": [
          {
            "datos": {
              "code": "175\n250\n300",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2351 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2351, A2352 y A2353 muestran 175, 250 y 300. A2351 está seleccionada y la barra de fórmulas contiene =QUARTILE.INC(tSales[amount],1).",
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
                        "ref": "A2351",
                        "selected": true,
                        "tabla": null,
                        "value": "175"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2351",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2351
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2352",
                        "selected": false,
                        "tabla": null,
                        "value": "250"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2352",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2352
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2353",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2353",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2353
                  }
                ],
                "selection": "A2351",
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
                  "valor": "A2351"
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
                  "valor": "=QUARTILE.INC(tSales[amount],1)"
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
                "value": "De los ocho importes salen 7 pasos, y un cuarto de 7 es 1.75. Con 1 paso estás en 100 y con 2, en 200. Te quedan 0.75 pasos: 0.75 × 100 = 75, y 100 + 75 = 175."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La mitad central de los pedidos va de 175 a 300. Uno de 100 es de los pequeños, y el de 600, de los grandes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Los cuartiles de los importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Nueve pisos se alquilan por 500, 900, 550, 650, 600, 700, 1500, 620 y 750. Calcula a mano los tres cuartiles contando pasos, como QUARTILE.INC. ¿Pagar 900 es corriente en este barrio?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "cuartil",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir 0.75 para pedir el tercer cuartil, como en PERCENTILE.INC. "
          },
          {
            "type": "inlineCode",
            "value": "=QUARTILE.INC(tSales[amount],0.75)"
          },
          {
            "type": "text",
            "value": " da 100, sin avisar. Excel quita los decimales, se queda con 0 y te da el menor. El tercer cuartil se pide con un 3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/cuartiles",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe los datos ordenados en una tira de papel, con la misma distancia entre ellos. El primero va en un extremo y el último, en el otro. Dóblala por la mitad y vuelve a doblarla por la mitad. Al abrirla hay tres pliegues y cuatro partes iguales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Nueve alturas ordenadas, de 150 a 190 centímetros, de 5 en 5. El primer pliegue cae en 160, el segundo en 170 y el tercero en 180.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "centímetros",
                  "resaltada": false
                },
                {
                  "nombre": "pliegue",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "150"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "155"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "160"
                  },
                  {
                    "resaltada": true,
                    "valor": "primero"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "165"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "170"
                  },
                  {
                    "resaltada": true,
                    "valor": "segundo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "175"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "180"
                  },
                  {
                    "resaltada": true,
                    "valor": "tercero"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "185"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "190"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ]
              ],
              "nombre": "nueve personas por altura"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Entre el primer pliegue y el tercero está la mitad central: va de 160 a 180."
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
            "value": "En un gráfico de caja y bigotes, los bordes de la caja pueden no coincidir con estos números. Si no cambias nada, Excel los cuenta allí de otra manera."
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
            "value": "A dividir una lista en cuatro partes y a ver entre qué números se mueve la mitad central."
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
            "value": "Buscas piso y te dicen: «Aquí los alquileres van de 500 a 1500». No te sirve. Quieres saber cuánto se paga por un piso corriente, sin contar los más baratos ni los más caros."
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
            "value": "Para hablar de un piso, un sueldo o un pedido corriente, di la mediana y los dos cuartiles de los lados."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/quartile-inc-function",
    "requiere": [
      "analisis-de-datos/excel/graficos/caja-y-bigotes",
      "analisis-de-datos/excel/estadistica-descriptiva/percentile-inc-y-quartile-inc"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "100 y 600, el menor y el mayor. Dan lo mismo MIN y MAX."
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
            "value": "En orden son 500, 550, 600, 620, 650, 700, 750, 900 y 1500. Hay 8 pasos, así que los pliegues caen a 2, 4 y 6 pasos."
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
                    "value": "Q1 es 600."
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
                    "value": "Q2 es 650."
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
                    "value": "Q3 es 750."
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
            "value": "La mitad central va de 600 a 750. Pagar 900 no es lo corriente: solo hay un piso más caro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "cuartil",
      "cuartiles",
      "QUARTILE.INC",
      "CUARTIL.INC"
    ],
    "titulo": "QUARTILE.INC"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otra tienda te dice: «Tengo ocho pedidos y mi media también es 262.5». ¿Sus pedidos se parecen a los tuyos? ¿Qué le preguntas?"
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
                "value": "estadística descriptiva"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (descriptive statistics) resume una lista de números con unas pocas cifras. Un buen resumen contesta a tres preguntas:"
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
                    "value": "¿Cuántos números hay?"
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
                    "value": "¿Dónde está el centro? Por ejemplo, la media."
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
                    "value": "¿Cuánto se separan? Por ejemplo, el menor y el mayor."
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
            "value": "Solo describe los datos que tienes. No dice por qué son así ni qué pasará mañana."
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
                        "value": "En la hoja de ventas (Sales), la columna del importe se llama amount:"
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
              "descripcion": "Los ocho pedidos con su número (order_id) y su importe. Los importes son 200, 300, 600, 300, 100, 200, 300 y 100.",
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
                        "valor": "103"
                      },
                      {
                        "resaltada": false,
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
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre Scratch, la hoja de pruebas. Escribe A2281 en el cuadro de nombres y pulsa Entrar."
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
                        "value": "Aquí ves que son ocho. En una lista larga, cuéntalos con COUNT (CONTAR)."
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
                        "value": "Escribe estas tres fórmulas, una debajo de otra, y pulsa Entrar después de cada una. AVERAGE (PROMEDIO) da la media, MIN da el menor y MAX, el mayor."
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
              "code": "=AVERAGE(tSales[amount])\n=MIN(tSales[amount])\n=MAX(tSales[amount])",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/definicion/1",
              "exampleTitle": "Describir los importes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "262.5\n100\n600",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2281 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2281, A2282 y A2283 muestran 262.5, 100 y 600. A2281 está seleccionada y la barra de fórmulas contiene =AVERAGE(tSales[amount]).",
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
                        "ref": "A2281",
                        "selected": true,
                        "tabla": null,
                        "value": "262.5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2281",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2281
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2282",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2282",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2282
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2283",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2283",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2283
                  }
                ],
                "selection": "A2281",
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
                  "valor": "A2281"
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
                "value": "Ya puedes contestar por teléfono: son ocho pedidos, con una media de 262.5, y van de 100 a 600."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Describir los importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cinco viajes en autobús duraron 20, 22, 25, 23 y 60 minutos. Descríbelos con cuatro números. ¿La media se parece a un viaje corriente?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "estadistica-descriptiva",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Decir más de lo que dicen los datos. «Mis pedidos van de 100 a 600» describe estos ocho. «Nadie me pedirá nunca más de 600» habla de pedidos que aún no existen, y la hoja no sabe nada de ellos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Describe esta fila de personas a alguien que no la ve. Puedes decir: «Son cinco. De media miden 170 centímetros. La más baja mide 150 y la más alta, 190». Con cuatro números, quien escucha ya se la imagina."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco personas miden 150, 165, 170, 175 y 190 centímetros. La descripción dice que son 5, que la media es 170, que la más baja mide 150 y que la más alta mide 190.",
          "operacion": "resumir",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "centímetros",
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
                    "valor": "150"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "165"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sara"
                  },
                  {
                    "resaltada": false,
                    "valor": "170"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "175"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Noa"
                  },
                  {
                    "resaltada": false,
                    "valor": "190"
                  }
                ]
              ],
              "nombre": "la fila"
            },
            {
              "columnas": [
                {
                  "nombre": "dato",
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
                    "valor": "cuántas"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "media"
                  },
                  {
                    "resaltada": false,
                    "valor": "170"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "la más baja"
                  },
                  {
                    "resaltada": false,
                    "valor": "150"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "la más alta"
                  },
                  {
                    "resaltada": false,
                    "valor": "190"
                  }
                ]
              ],
              "nombre": "la descripción"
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
            "value": "A describir una lista de números con unas pocas cifras."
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
            "value": "Te preguntan por teléfono cómo son los pedidos de tu tienda. Hoy tienes ocho, y mañana serán ochocientos. No puedes leer la lista entera. Necesitas unas pocas cifras que sirvan para imaginarla."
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
            "value": "Cuatro cifras bastan para empezar. Si te dan una media sola, pide las otras tres."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/statistical-functions-reference",
    "requiere": [
      "analisis-de-datos/excel/tablas-de-excel/referencias-estructuradas",
      "analisis-de-datos/excel/agregaciones/average"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No se puede saber. Podrían valer todos 262.5, o ser siete muy pequeños y uno enorme. Pregúntale cuánto valen el menor y el mayor."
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
            "value": "Son 5 viajes, con una media de 30 minutos (150 ÷ 5), y van de 20 a 60."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La media no se parece a un viaje corriente: cuatro de los cinco duraron 25 minutos o menos. El de 60 la sube. En la ficha siguiente verás otro centro que no se deja arrastrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "estadística descriptiva"
    ],
    "titulo": "Estadística descriptiva"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/deteccion-de-valores-atipicos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con estos mismos límites, ¿marcarías un pedido de 480? ¿Y uno de 500?"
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
                "value": "rango intercuartílico"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (en inglés, IQR) es el tercer cuartil menos el primero. Aquí un rango no son celdas, sino una distancia. Los dos cuartiles se calculan con QUARTILE.INC."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con él se ponen las dos vallas, que aquí se llaman límites. Un número es atípico si se cumple una de estas dos cosas:"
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
                    "value": "Es menor que el límite bajo, Q1 − 1.5 × IQR."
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
                    "value": "Es mayor que el límite alto, Q3 + 1.5 × IQR."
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
            "value": "El 1.5 es una costumbre, no una ley. Lo importante es fijar los límites antes de mirar quién queda fuera."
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
                        "value": "Estos son los importes (amount) de la hoja de ventas (Sales), ordenados: 100, 100, 200, 200, 300, 300, 300 y 600."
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
                        "value": "En A2381 de Scratch, la hoja de pruebas, pide el primer cuartil, y en A2382, el tercero. Son las dos primeras fórmulas del bloque. Pulsa Entrar después de cada una. Dan 175 y 300."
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
                        "value": "Calcula los límites con esos dos números:"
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
              "descripcion": "El IQR es 300 − 175 = 125. Una vez y media son 187.5. El límite bajo es 175 − 187.5 = −12.5, y el alto, 300 + 187.5 = 487.5.",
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
                      "nombre": "da",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "IQR"
                      },
                      {
                        "resaltada": false,
                        "valor": "300 − 175"
                      },
                      {
                        "resaltada": false,
                        "valor": "125"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "1.5 × IQR"
                      },
                      {
                        "resaltada": false,
                        "valor": "1.5 × 125"
                      },
                      {
                        "resaltada": false,
                        "valor": "187.5"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "límite bajo"
                      },
                      {
                        "resaltada": true,
                        "valor": "175 − 187.5"
                      },
                      {
                        "resaltada": true,
                        "valor": "−12.5"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "límite alto"
                      },
                      {
                        "resaltada": true,
                        "valor": "300 + 187.5"
                      },
                      {
                        "resaltada": true,
                        "valor": "487.5"
                      }
                    ]
                  ],
                  "nombre": "los límites"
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
                        "value": "Ningún importe baja de −12.5, así que solo hay que buscar por arriba. En A2383 escribe la tercera fórmula y pulsa Entrar. FILTER (FILTRAR) deja los números de pedido (order_id) cuyo importe pasa de 487.5. Si no hubiera ninguno, escribiría Ninguno."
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
              "code": "=QUARTILE.INC(tSales[amount],1)\n=QUARTILE.INC(tSales[amount],3)\n=FILTER(tSales[order_id],tSales[amount]>487.5,\"Ninguno\")",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/deteccion-de-valores-atipicos/1",
              "exampleTitle": "Los pedidos demasiado grandes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/deteccion-de-valores-atipicos/1",
        "resultado": [
          {
            "datos": {
              "code": "175\n300\n103",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2383 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2381, A2382 y A2383 muestran 175, 300 y 103. A2383 está seleccionada y la barra de fórmulas contiene =FILTER(tSales[order_id],tSales[amount]>487.5,\"Ninguno\").",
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
                        "ref": "A2381",
                        "selected": false,
                        "tabla": null,
                        "value": "175"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2381",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2381
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2382",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2382",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2382
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2383",
                        "selected": true,
                        "tabla": null,
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2383",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2383
                  }
                ],
                "selection": "A2383",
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
                  "valor": "A2383"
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
                  "valor": "=FILTER(tSales[order_id],tSales[amount]>487.5,\"Ninguno\")"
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
                "value": "Solo sale el pedido 103, el de 600."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Los pedidos demasiado grandes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Nueve personas esperaron 15, 12, 45, 16, 10, 14, 18, 22 y 20 minutos. Cuenta los pasos, como QUARTILE.INC, y calcula a mano los dos límites. ¿Hay algún valor atípico? Con esos mismos límites, ¿lo sería alguien que esperó 2 minutos?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "deteccion-de-valores-atipicos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Borrar lo que sale sin mirarlo. Puede ser un error al escribir o un caso real. El pedido 103 son 2 unidades de 300, y la cuenta está bien: alguien pidió dos monitores y después canceló el pedido. Si lo borras, pierdes un dato verdadero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/deteccion-de-valores-atipicos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La caja del gráfico es una casa, y a cada lado tiene un jardín que mide una casa y media. Donde acaba el jardín hay una valla. Quien está fuera de la valla está demasiado lejos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "cajas": [
            {
              "atipicos": [
                60
              ],
              "bigotes": [
                10,
                35
              ],
              "media": 24.90909090909091,
              "mediana": 22,
              "q1": 15,
              "q3": 30
            }
          ],
          "categorias": [
            "minutos"
          ],
          "descripcion": "Una caja de 15 a 30 minutos y un punto suelto en 60. Dos números señalan el punto y la caja.",
          "ejes": {},
          "etiquetas": [],
          "partes": [
            "atipico",
            "caja"
          ],
          "tipo": "caja",
          "titulo": "Tiempos de entrega"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Esta caja va de 15 a 30, así que mide 15. El jardín mide 22.5, y la valla de arriba está en 30 + 22.5 = 52.5. La entrega de 60 minutos queda fuera."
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
            "value": "FILTER está en Microsoft 365, Excel 2021 y Excel 2024. Si los datos van a cambiar, escribe en A2383 el límite con las celdas de los cuartiles en lugar de 487.5: "
          },
          {
            "type": "inlineCode",
            "value": "=FILTER(tSales[order_id],tSales[amount]>A2382+1.5*(A2382-A2381),\"Ninguno\")"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La caja del gráfico cuenta los cuartiles de otra manera y puede salir algo distinta. Usa siempre el mismo método para todos los datos."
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
            "value": "A encontrar con fórmulas los números que están demasiado lejos de los demás."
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
            "value": "Tienes diez mil pedidos y quieres revisar los raros. En un gráfico de caja y bigotes verías puntos sueltos, pero no qué pedidos son. Y si cada persona decide a ojo qué es raro, cada una dará una lista distinta."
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
            "value": "En una lista muy larga casi siempre sale alguno, aunque todo vaya bien."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/quartile-inc-function",
    "requiere": [
      "analisis-de-datos/excel/graficos/caja-y-bigotes",
      "analisis-de-datos/excel/estadistica-descriptiva/cuartiles",
      "analisis-de-datos/excel/matrices-dinamicas/filter"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El de 480, no: queda por debajo de 487.5. El de 500, sí."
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
            "value": "En orden son 10, 12, 14, 15, 16, 18, 20, 22 y 45. Hay 8 pasos: Q1 está a 2 pasos y es 14, y Q3 está a 6 pasos y es 20."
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
                    "value": "El rango intercuartílico es 20 − 14 = 6, y una vez y media son 9."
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
                    "value": "El límite de abajo es 14 − 9 = 5."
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
                    "value": "El límite de arriba es 20 + 9 = 29."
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
            "value": "El 45 es atípico, porque pasa de 29. Alguien con 2 minutos también lo sería, porque baja de 5."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "rango intercuartílico",
      "IQR"
    ],
    "titulo": "Detección de valores atípicos"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/median-y-mode-sngl": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que alguien se equivocó y escribió 6000 en lugar de 600. ¿Cuánto valdría la mediana? ¿Y la media?"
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
            "value": "La mediana es el número que queda en medio al ordenar la lista. Ya la viste como la raya de una caja. MEDIAN (MEDIANA) la busca, y no hace falta que ordenes las celdas antes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si hay una cantidad par de números, en el medio quedan dos. MEDIAN da la media de esos dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La mediana solo mira qué número queda en medio. Le da igual que el último valga 50 o 1000. En la media cuenta lo que vale cada número, y uno muy grande tira de ella."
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
                        "value": "Estos son los importes (amount) de la hoja de ventas (Sales), ordenados. Son ocho, así que en el medio quedan dos:"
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
              "descripcion": "Los ocho importes ordenados son 100, 100, 200, 200, 300, 300, 300 y 600. Están resaltados los puestos 4 y 5, con 200 y 300.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "puesto",
                      "resaltada": false
                    },
                    {
                      "nombre": "importe",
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
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "4"
                      },
                      {
                        "resaltada": true,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "5"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "6"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "7"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "8"
                      },
                      {
                        "resaltada": false,
                        "valor": "600"
                      }
                    ]
                  ],
                  "nombre": "importes ordenados"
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
                        "value": "En A2291 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar."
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
              "code": "=MEDIAN(tSales[amount])",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/median-y-mode-sngl/1",
              "exampleTitle": "Mediana de los importes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/median-y-mode-sngl/1",
        "resultado": [
          {
            "datos": {
              "code": "250",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2291 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2291, seleccionada, muestra 250. La barra de fórmulas contiene =MEDIAN(tSales[amount]).",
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
                        "ref": "A2291",
                        "selected": true,
                        "tabla": null,
                        "value": "250"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2291",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2291
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2292",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2292",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2292
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2293",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2293",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2293
                  }
                ],
                "selection": "A2291",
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
                  "valor": "A2291"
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
                  "valor": "=MEDIAN(tSales[amount])"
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
                "value": "Es la media de los dos del medio: (200 + 300) ÷ 2 = 250. Ningún pedido vale 250, pero cuatro valen menos y cuatro, más."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La media de los ocho es 262.5. Sale un poco más alta porque el pedido de 600 tira de ella."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Mediana de los importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Siete personas esperaron en una consulta 5, 75, 10, 15, 10, 20 y 5 minutos. ¿Cuánto valen la mediana y la media? ¿Cuál de las dos describe mejor a una persona corriente?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-median",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Buscarla a mano sin ordenar. En la hoja de ventas, el cuarto pedido vale 300 y el quinto, 100. La media de esos dos es 200, y no es la mediana. MEDIAN ordena por dentro; si lo haces tú, ordena primero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/median-y-mode-sngl",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pon a los amigos en fila, del que menos lleva al que más. El del medio lleva 30. Dos llevan menos que él y dos, más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco amigos ordenados. Llevan 10, 20, 30, 40 y 1000. Está resaltado el puesto 3, el del medio, que lleva 30.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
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
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "1000"
                  }
                ]
              ],
              "nombre": "amigos en fila"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el último llevara 50 en lugar de 1000, el del medio seguiría llevando 30."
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
            "value": "A encontrar el número del medio con MEDIAN y a saber cuándo describe mejor que la media."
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
            "value": "Cinco amigos miran cuánto dinero llevan: 10, 20, 30, 40 y 1000. La media es 220. Pero nadie lleva algo parecido a 220: cuatro llevan 40 o menos, y uno acaba de cobrar. Necesitas un centro que no dependa de esa persona."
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
            "value": "Con sueldos, precios de casas o tiempos de espera, mira la mediana: suele haber unos pocos números muy altos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/median-function",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/average",
      "analisis-de-datos/excel/graficos/caja-y-bigotes"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La mediana seguiría en 250, porque en el medio seguirían estando 200 y 300."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La media subiría a 937.5: los ocho importes sumarían 7500, y 7500 ÷ 8 = 937.5."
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
            "value": "En orden son 5, 5, 10, 10, 15, 20 y 75. La mediana es el cuarto, 10. La media es 140 ÷ 7 = 20."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La mediana describe mejor. Cinco de las siete esperaron menos que la media. La sube la persona que esperó 75."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "MEDIAN"
    ],
    "titulo": "MEDIAN"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/moda": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que el pedido 106 valiera 100 en lugar de 200. ¿Cuántos pedidos habría de cada importe? ¿Qué problema tendría MODE.SNGL?"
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
                "value": "moda"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (mode) es el número que más se repite en una lista. MODE.SNGL (MODA.UNO) lo busca."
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
                    "value": "Si varios números empatan, da solo uno de ellos. De ahí SNGL, de "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "single"
                      }
                    ],
                    "type": "emphasis"
                  },
                  {
                    "type": "text",
                    "value": ", uno solo. MODE.MULT (MODA.VARIOS) los da todos, uno por celda."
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
                    "value": "Si ninguno se repite, da un error ("
                  },
                  {
                    "type": "inlineCode",
                    "value": "#N/A"
                  },
                  {
                    "type": "text",
                    "value": ")."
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la hoja de ventas (Sales), cuenta cuántos pedidos hay de cada importe (amount):"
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
              "descripcion": "Hay 2 pedidos de 100, 2 de 200, 3 de 300 y 1 de 600. Está resaltado el importe 300.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "importe",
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
                        "valor": "100"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "200"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "300"
                      },
                      {
                        "resaltada": true,
                        "valor": "3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "600"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      }
                    ]
                  ],
                  "nombre": "pedidos de cada importe"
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
                        "value": "En A2301 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar."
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
              "code": "=MODE.SNGL(tSales[amount])",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/moda/1",
              "exampleTitle": "El importe más repetido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/moda/1",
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
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2301 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2301, seleccionada, muestra 300. La barra de fórmulas contiene =MODE.SNGL(tSales[amount]).",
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
                        "ref": "A2301",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2301",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2301
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2302",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2302",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2302
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2303",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2303",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2303
                  }
                ],
                "selection": "A2301",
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
                  "valor": "A2301"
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
                  "valor": "=MODE.SNGL(tSales[amount])"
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
                "value": "El resultado es el importe, 300. No es cuántas veces sale, que son 3. Tampoco quiere decir que la mayoría de los pedidos valga 300: son tres de ocho."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El importe más repetido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un restaurante apunta cuántas personas vienen en cada grupo: 2, 4, 2, 3, 2, 7, 4 y 2. ¿Cuál es la moda? ¿Y la media? ¿De qué tamaño pondrías más mesas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "moda",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Buscar así la palabra más repetida. Con la columna del estado (status), MODE.SNGL da un error ("
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": "), porque solo mira números y esa columna guarda palabras. Para saber qué palabra sale más, cuenta cada una con COUNTIF (CONTAR.SI)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/moda",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Apila las cajas vendidas, cada número en su montón. El montón más alto es el del 38."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "37",
            "38",
            "40",
            "41",
            "42"
          ],
          "descripcion": "Cinco columnas, una por número de zapato. La del 38 llega a 3 cajas. Las del 37, 40, 41 y 42 llegan a 1.",
          "ejes": {},
          "etiquetas": [],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "cajas",
              "valores": [
                1,
                3,
                1,
                1,
                1
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Cajas vendidas de cada número"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A encontrar el número que más se repite."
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
            "value": "Una zapatería vendió hoy siete pares, de los números 37, 38, 38, 38, 40, 41 y 42. ¿De qué número pide más? La media es 39.14, y no existe un zapato del 39.14."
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
            "value": "Usa la moda cuando tengas que elegir algo que exista: una talla, un tamaño de mesa, una cantidad por caja."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/mode-sngl-function",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/average"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Habría 3 de 100, 1 de 200, 3 de 300 y 1 de 600. Empatarían 100 y 300, y MODE.SNGL daría solo uno de los dos, sin avisar. Con MODE.MULT saldrían los dos."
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
            "value": "La moda es 2, que sale cuatro veces. La media es 26 ÷ 8 = 3.25, y ningún grupo es de 3.25 personas. Pondrías más mesas para dos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "moda",
      "MODE.SNGL",
      "MODA.UNO",
      "MODE.MULT",
      "MODA.VARIOS"
    ],
    "titulo": "MODE.SNGL"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/muestra-y-poblacion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tu tienda tuvo 400 pedidos en mayo, y quieres saber cuánto variaron los importes de ese mes. ¿Qué función usas si tienes los 400? ¿Y si solo tienes 50, elegidos sin mirar?"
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
                    "type": "text",
                    "value": "La "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "población"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (population) son todos los datos que te interesan: aquí, las ocho entregas."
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
                        "value": "muestra"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (sample) es la parte que has medido: las tres. Conviene elegirla sin mirar cuáles tomas: así es más fácil que se parezca al resto."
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
            "value": "Hay una función de desviación estándar para cada caso:"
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
                    "value": "STDEV.P (DESVEST.P) sirve si la lista es la población entera. La P es de "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "population"
                      }
                    ],
                    "type": "emphasis"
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
                    "value": "STDEV.S (DESVEST.M) sirve si la lista es una muestra y quieres hacerte una idea de cuánto varía la población. La S es de "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "sample"
                      }
                    ],
                    "type": "emphasis"
                  },
                  {
                    "type": "text",
                    "value": ", y la M, de muestra."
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
            "value": "Solo cambia una división. Con tres datos, STDEV.P divide entre 3 y STDEV.S divide entre 2, uno menos. Así sale un número mayor, que compensa lo que no has visto."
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
                        "value": "La media de 10, 20 y 30 es 20. Las entregas se apartan −10, 0 y 10 minutos. Al cuadrado son 100, 0 y 100, que suman 200."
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
                        "value": "En A2321 de Scratch, la hoja de pruebas, escribe la primera fórmula y pulsa Entrar. En A2322 escribe la segunda y pulsa Entrar."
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
              "code": "=STDEV.S(10,20,30)\n=STDEV.P(10,20,30)",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/muestra-y-poblacion/1",
              "exampleTitle": "Tres entregas cronometradas",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/muestra-y-poblacion/1",
        "resultado": [
          {
            "datos": {
              "code": "10\n8.164965809",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2321 para ver su fórmula en la barra. A2322 muestra los decimales que caben:"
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
              "descripcion": "Excel en la hoja Scratch. A2321, seleccionada, muestra 10, y A2322 muestra 8.16496581. La barra de fórmulas contiene =STDEV.S(10,20,30).",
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
                        "ref": "A2321",
                        "selected": true,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2321",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2321
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2322",
                        "selected": false,
                        "tabla": null,
                        "value": "8.16496581"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2322",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2322
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2323",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2323",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2323
                  }
                ],
                "selection": "A2321",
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
                  "valor": "A2321"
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
                  "valor": "=STDEV.S(10,20,30)"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "STDEV.S: 200 ÷ 2 = 100, y la raíz cuadrada de 100 es 10."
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
                        "value": "STDEV.P: 200 ÷ 3 = 66.67, y su raíz cuadrada es 8.16."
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
                "value": "La desviación de las ocho entregas de la tabla es 10.71, con STDEV.P porque están todas. El 10 se acerca más que el 8.16. No siempre pasa: una muestra puede salir muy rara."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Tres entregas cronometradas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una profesora tiene 30 exámenes y corrige cuatro, elegidos sin mirar. Sacan 4, 8, 8 y 8. ¿Cuál es la población y cuál la muestra? Calcula a mano la desviación estándar que esperas para los 30 y di qué función la da."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "muestra-y-poblacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Querer saber cuánto varía algo con un solo dato. "
          },
          {
            "type": "inlineCode",
            "value": "=STDEV.S(20)"
          },
          {
            "type": "text",
            "value": " da un error ("
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": "), porque uno menos uno es 0 y no se puede dividir entre 0. "
          },
          {
            "type": "inlineCode",
            "value": "=STDEV.P(20)"
          },
          {
            "type": "text",
            "value": " da 0, y parece que todas las entregas tardan lo mismo. Con una sola no se puede saber."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/muestra-y-poblacion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que pudieras ver las ocho. Las resaltadas son las que cronometraste:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ocho entregas de 5, 10, 12, 18, 20, 25, 30 y 40 minutos. Están resaltadas las de 10, 20 y 30.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "entrega",
                  "resaltada": false
                },
                {
                  "nombre": "minutos",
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
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "18"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": true,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "7"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ]
              ],
              "nombre": "las entregas de la mañana"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Tus tres van de 10 a 30. Las ocho van de 5 a 40. Con tres es fácil que se te escapen la más rápida y la más lenta, y todo parece más igual de lo que es."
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
            "value": "Con muchos datos casi da igual: dividir entre 1000 o entre 999 cambia muy poco."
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
            "value": "A distinguir si tienes todos los datos o solo una parte, y a elegir la función que toca."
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
            "value": "Esta mañana hubo ocho entregas. Solo pudiste cronometrar tres: 10, 20 y 30 minutos. Te preguntan cuánto varían las entregas de la mañana, no solo esas tres."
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
            "value": "Pregúntate si falta alguien por medir. Si falta, tienes una muestra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/stdev-s-function",
    "requiere": [
      "analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con los 400, STDEV.P: están todos los que te interesan."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con 50, STDEV.S: son una muestra de los 400."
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
            "value": "La población son los 30 exámenes, y la muestra, los cuatro corregidos."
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
                    "value": "La media es 28 ÷ 4 = 7. Las notas se apartan −3, 1, 1 y 1."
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
                    "value": "Al cuadrado son 9, 1, 1 y 1, que suman 12."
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
                    "value": "Son cuatro datos, así que se divide entre 3: 12 ÷ 3 = 4."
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
                    "value": "La raíz cuadrada de 4 es 2."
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
            "value": "Es lo que da STDEV.S."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "STDEV.S",
      "DESVEST.M"
    ],
    "titulo": "Muestra y población"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/percentile-inc-y-quartile-inc": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué dará "
          },
          {
            "type": "inlineCode",
            "value": "=PERCENTILE.INC(tSales[amount],0.5)"
          },
          {
            "type": "text",
            "value": "? Mira la tabla y cuenta la mitad de los pasos."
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
                "value": "percentil"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " 90 (percentile), o P90, es el número al que llegas cuando recorres el 90 % de la fila ordenada. Más o menos el 90 % de los datos queda ahí o por debajo. Hay uno para cada porcentaje: el percentil 25 está al 25 % del camino."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "PERCENTILE.INC (PERCENTIL.INC) lleva dos argumentos: la lista y la parte del camino, de 0 a 1. Para el 90 % se escribe 0.9. No hace falta que ordenes las celdas."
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
                    "value": "Con 0 da el menor, y con 1, el mayor."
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
                    "value": "Si el camino acaba entre dos números, avanza hacia el siguiente solo la parte de paso que queda."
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Estos son los importes (amount) de la hoja de ventas (Sales), ordenados. Son ocho, así que hay 7 pasos. El 90 % de 7 es 6.3:"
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
              "descripcion": "Los ocho importes ordenados, de 0 a 7 pasos, son 100, 100, 200, 200, 300, 300, 300 y 600. Están resaltados el de 6 pasos, 300, y el de 7 pasos, 600.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "pasos",
                      "resaltada": false
                    },
                    {
                      "nombre": "importe",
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
                        "valor": "200"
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
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "6"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "7"
                      },
                      {
                        "resaltada": true,
                        "valor": "600"
                      }
                    ]
                  ],
                  "nombre": "importes en fila"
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
                        "value": "En A2341 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar."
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
              "code": "=PERCENTILE.INC(tSales[amount],0.9)",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/percentile-inc-y-quartile-inc/1",
              "exampleTitle": "El percentil 90 de los importes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/percentile-inc-y-quartile-inc/1",
        "resultado": [
          {
            "datos": {
              "code": "390",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2341 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2341, seleccionada, muestra 390. La barra de fórmulas contiene =PERCENTILE.INC(tSales[amount],0.9).",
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
                        "ref": "A2341",
                        "selected": true,
                        "tabla": null,
                        "value": "390"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2341",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2341
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2342",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2342",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2342
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2343",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2343",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2343
                  }
                ],
                "selection": "A2341",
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
                  "valor": "A2341"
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
                  "valor": "=PERCENTILE.INC(tSales[amount],0.9)"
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
                "value": "Con 6 pasos estás en 300. El siguiente número es 600, así que entre los dos hay 300. Te quedan 0.3 pasos: 0.3 × 300 = 90. Y 300 + 90 = 390."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Siete de los ocho pedidos valen menos de 390."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El percentil 90 de los importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Once personas llamaron a una tienda y esperaron 3, 1, 20, 2, 5, 1, 8, 2, 4, 6 y 3 minutos. ¿Cuánto valen el percentil 90 y la mediana? ¿Qué espera anunciarías para cumplir nueve de cada diez veces?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "percentil",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir 90 en lugar de 0.9. "
          },
          {
            "type": "inlineCode",
            "value": "=PERCENTILE.INC(tSales[amount],90)"
          },
          {
            "type": "text",
            "value": " da un error ("
          },
          {
            "type": "inlineCode",
            "value": "#NUM!"
          },
          {
            "type": "text",
            "value": "), porque el camino va de 0 a 1. También puedes escribir 90%, que vale 0.9."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/percentile-inc-y-quartile-inc",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pon tus once entregas en fila, de la más rápida a la más lenta. De la primera a la última hay 10 pasos. Camina 9 de los 10 y mira dónde estás:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Once entregas ordenadas. Con 0 pasos estás en 10 minutos y con 10 pasos, en 60. Está resaltada la de 9 pasos, con 35 minutos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pasos",
                  "resaltada": false
                },
                {
                  "nombre": "minutos",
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
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "18"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "22"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "28"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "9"
                  },
                  {
                    "resaltada": true,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ]
              ],
              "nombre": "once entregas en fila"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Estás en 35 minutos. Si hubieras prometido 35, solo una de las once habría llegado tarde."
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
            "value": "INC quiere decir que el 0 y el 1 están incluidos. Hay otra función, PERCENTILE.EXC (PERCENTIL.EXC), que los deja fuera, cuenta los pasos de otra manera y da números algo distintos. Para comparar dos listas, usa la misma en las dos."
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
            "value": "A encontrar un número que solo superen unos pocos datos."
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
            "value": "Repartes comida y un cliente pregunta cuánto tardarás. Si le dices la media, llegarás tarde muchas veces. Si le dices lo que tardaste el peor día, pedirá en otro sitio. Quieres un tiempo que cumplas nueve de cada diez veces, si los próximos días se parecen a los de ahora."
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
            "value": "Un bebé en el percentil 90 de peso no pesa 90 kilos: pesa más que casi todos los bebés de su edad."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/percentile-inc-function",
    "requiere": [
      "analisis-de-datos/excel/graficos/caja-y-bigotes"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es 250. La mitad de 7 es 3.5, y 3.5 pasos te dejan a medio camino entre 200 y 300. Es la mediana: con 0.5, PERCENTILE.INC y MEDIAN dan lo mismo."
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
            "value": "En orden son 1, 1, 2, 2, 3, 3, 4, 5, 6, 8 y 20. Hay 10 pasos."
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
                    "value": "El 90 % son 9 pasos: 8 minutos."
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
                    "value": "La mitad son 5 pasos: 3 minutos."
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
            "value": "Anunciarías 8 minutos. Si anunciaras 3, cinco de las once personas habrían esperado más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "percentil",
      "percentiles",
      "PERCENTILE.INC",
      "PERCENTIL.INC",
      "PERCENTILE.EXC",
      "PERCENTIL.EXC",
      "P90"
    ],
    "titulo": "PERCENTILE.INC"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/rank-eq-y-rank-avg": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué puesto da "
          },
          {
            "type": "inlineCode",
            "value": "=RANK.EQ(200,tSales[amount],0)"
          },
          {
            "type": "text",
            "value": "? ¿Y con RANK.AVG?"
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
            "value": "RANK.EQ (JERARQUIA.EQV) da el puesto de un número dentro de una lista. Lleva tres argumentos:"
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
                    "value": "El número."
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
                    "value": "La lista donde está."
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
                    "value": "El orden: 0 si el primero es el mayor, 1 si el primero es el menor. Si no lo escribes, es 0."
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
            "value": "En la lista ordenada, Luis y Eva ocupan los lugares 2 y 3. RANK.EQ da a los que empatan el primero de sus lugares, y los dos son segundos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "RANK.AVG (JERARQUIA.MEDIA) lleva los mismos argumentos y solo cambia en los empates: da la media de los lugares. A Luis y a Eva les daría 2.5."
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
                        "value": "Estos son los importes (amount) de la hoja de ventas (Sales), del mayor al menor. Tres pedidos valen 300:"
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
              "descripcion": "Los ocho importes son 600, 300, 300, 300, 200, 200, 100 y 100. Están resaltados los tres de 300, en los lugares 2, 3 y 4.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "lugar",
                      "resaltada": false
                    },
                    {
                      "nombre": "importe",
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
                        "resaltada": true,
                        "valor": "3"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "4"
                      },
                      {
                        "resaltada": true,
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
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "6"
                      },
                      {
                        "resaltada": false,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "7"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "8"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
                      }
                    ]
                  ],
                  "nombre": "del mayor al menor"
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
                        "value": "En A2371 y A2372 de Scratch, la hoja de pruebas, escribe estas fórmulas y pulsa Entrar después de cada una."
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
              "code": "=RANK.EQ(300,tSales[amount],0)\n=RANK.AVG(300,tSales[amount],0)",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/rank-eq-y-rank-avg/1",
              "exampleTitle": "El puesto de un pedido de 300",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/rank-eq-y-rank-avg/1",
        "resultado": [
          {
            "datos": {
              "code": "2\n3",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2371 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2371, seleccionada, muestra 2, y A2372 muestra 3. La barra de fórmulas contiene =RANK.EQ(300,tSales[amount],0).",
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
                        "ref": "A2371",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2371",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2371
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2372",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2372",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2372
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2373",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2373",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2373
                  }
                ],
                "selection": "A2371",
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
                  "valor": "A2371"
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
                  "valor": "=RANK.EQ(300,tSales[amount],0)"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "RANK.EQ da 2: solo un pedido, el de 600, va delante."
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
                        "value": "RANK.AVG da 3, la media de los lugares 2, 3 y 4."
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
        "titulo": "El puesto de un pedido de 300"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una carrera, Ana tarda 11 minutos, Luis 14, Eva 11 y Leo 20. Gana quien tarda menos. ¿Qué escribes como tercer argumento? ¿Qué puesto da RANK.EQ a cada persona? ¿Y RANK.AVG a Ana?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "puesto-en-una-lista",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar el orden cuando gana el menor. En una carrera, los tiempos son 12, 15 y 18 minutos. "
          },
          {
            "type": "inlineCode",
            "value": "=RANK.EQ(18,A1:A3)"
          },
          {
            "type": "text",
            "value": " da 1 si están escritos en A1, A2 y A3: el más lento sale primero. Para una carrera hace falta un 1 al final: "
          },
          {
            "type": "inlineCode",
            "value": "=RANK.EQ(18,A1:A3,1)"
          },
          {
            "type": "text",
            "value": " da 3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/rank-eq-y-rank-avg",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un concurso, Ana saca 90 puntos, Luis y Eva sacan 80, y Leo, 70. Luis y Eva comparten la medalla de plata, y no hay bronce. Leo es el cuarto, porque tres personas van delante de él."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ana, con 90 puntos, es la primera. Luis y Eva, con 80, son los dos segundos y están resaltados. Leo, con 70, es el cuarto.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "puntos",
                  "resaltada": false
                },
                {
                  "nombre": "puesto",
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
                    "valor": "90"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "80"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": true,
                    "valor": "80"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": false,
                    "valor": "70"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "el concurso"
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
            "value": "El número tiene que estar en la lista. Si preguntas por el puesto de 250 en estos importes, sale un error ("
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ")."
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
            "value": "A saber qué puesto ocupa un número en una lista, también si hay empate."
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
            "value": "Con LARGE (K.ESIMO.MAYOR) preguntabas qué número va en segundo lugar. Ahora tienes la pregunta contraria: un pedido vale 300 y quieres saber en qué puesto queda."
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
            "value": "Antes de repartir premios, decide qué haces con los empates."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/rank-eq-function",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/large-y-small"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con RANK.EQ, el 5: cuatro pedidos valen más. Con RANK.AVG, 5.5, la media de los lugares 5 y 6."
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
            "value": "Un 1, porque el primero es el menor."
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
                    "value": "Ana y Eva empatan en el 1."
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
                    "value": "Luis es el 3, porque hay dos personas delante."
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
                    "value": "Leo es el 4."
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
            "value": "RANK.AVG da a Ana 1.5, la media de los lugares 1 y 2, que comparte con Eva."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "RANK.EQ",
      "RANK.AVG",
      "JERARQUIA.EQV",
      "JERARQUIA.MEDIA"
    ],
    "titulo": "RANK.EQ y RANK.AVG"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una máquina llena ocho botes y todos pesan 250 gramos. ¿Cuánto vale la desviación estándar? Al día siguiente todos pesan 255. ¿Cambia?"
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
                "value": "desviación estándar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (standard deviation) dice con una sola cifra cuánto se apartan los números de su media. Se mide en lo mismo que ellos: aquí, en minutos. Si es 0, todos son iguales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Casi nunca se apartan todos lo mismo. Con estos cuatro viajes, 13, 19, 21 y 27, también con media 20, se calcula así:"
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
                    "value": "Resta la media a cada número. Por ejemplo, 13 − 20 = −7."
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
                    "value": "Multiplica cada resultado por sí mismo: −7 × −7 = 49. Eso se llama elevar al cuadrado, y así ninguno queda negativo."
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
                    "value": "Haz la media de esos resultados: (49 + 1 + 1 + 49) ÷ 4 = 100 ÷ 4 = 25."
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
                    "value": "Busca el número que, multiplicado por sí mismo, da 25. Es el 5, porque 5 × 5 = 25. Se llama raíz cuadrada de 25, y es la desviación estándar."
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
            "value": "Estos son los pasos 1 y 2, viaje por viaje:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "13 menos 20 es −7, que al cuadrado da 49. 19 menos 20 es −1 y da 1. 21 menos 20 es 1 y da 1. 27 menos 20 es 7 y da 49.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "minutos",
                  "resaltada": false
                },
                {
                  "nombre": "menos 20",
                  "resaltada": false
                },
                {
                  "nombre": "al cuadrado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "13"
                  },
                  {
                    "resaltada": false,
                    "valor": "−7"
                  },
                  {
                    "resaltada": false,
                    "valor": "49"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "19"
                  },
                  {
                    "resaltada": false,
                    "valor": "−1"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "21"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "27"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "49"
                  }
                ]
              ],
              "nombre": "los pasos 1 y 2"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las distancias son 7, 1, 1 y 7, y su media es 4. La desviación sale mayor, 5, porque al elevar al cuadrado los que más se apartan pesan más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "STDEV.P (DESVEST.P) hace los cuatro pasos."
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
                        "value": "En la hoja de ventas (Sales), los ocho importes (amount) son 200, 300, 600, 300, 100, 200, 300 y 100. Su media es 262.5."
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
                        "value": "En A2311 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar."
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
              "code": "=STDEV.P(tSales[amount])",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p/1",
              "exampleTitle": "Cuánto varían los importes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p/1",
        "resultado": [
          {
            "datos": {
              "code": "149.478259289",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2311. La celda muestra los decimales que caben:"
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
              "descripcion": "Excel en la hoja Scratch. A2311, seleccionada, muestra 149.478259, con menos decimales porque no caben más. La barra de fórmulas contiene =STDEV.P(tSales[amount]).",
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
                        "ref": "A2311",
                        "selected": true,
                        "tabla": null,
                        "value": "149.478259"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2311",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2311
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2312",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2312",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2312
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2313",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2313",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2313
                  }
                ],
                "selection": "A2311",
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
                  "valor": "A2311"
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
                  "valor": "=STDEV.P(tSales[amount])"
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
                "value": "Los importes se apartan unos 149 de su media, 262.5. Varios se apartan menos, y el de 600, mucho más. Como 149 es más de la mitad de la media, los pedidos se parecen poco entre sí."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Cuánto varían los importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres panaderos cortan barras que deberían pesar 250 gramos. Las del primero pesan 247, 253, 247 y 253. Las del segundo, 240, 260, 240 y 260. Las del tercero, 236, 248, 252 y 264. Los tres tienen una media de 250. Calcula a mano la desviación estándar de cada uno. ¿A quién le salen las barras más parecidas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "desviacion-estandar",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Leerla como un límite. Si la restas y la sumas a la media, vas de unos 113 a unos 412. Ahí no están todos los pedidos: quedan fuera los dos de 100 y el de 600. No es lo máximo que se aparta un número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira cuatro viajes de cada uno. El azul se aparta siempre 2 minutos de los 20. El rojo se aparta 10."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El azul tarda 18, 22, 18 y 22 minutos. El rojo tarda 10, 30, 10 y 30. Los dos tienen una media de 20.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "viaje",
                  "resaltada": false
                },
                {
                  "nombre": "azul",
                  "resaltada": false
                },
                {
                  "nombre": "rojo",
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
                    "valor": "18"
                  },
                  {
                    "resaltada": false,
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
                    "valor": "22"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "18"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "22"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "minutos por viaje"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Esos dos números, 2 y 10, dicen lo que la media calla."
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
            "value": "STDEV.P sirve cuando la lista tiene todos los datos que te interesan. En la ficha siguiente verás qué hacer si solo tienes una parte."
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
            "value": "A medir cuánto se apartan unos números de su media."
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
            "value": "Dos autobuses tardan 20 minutos de media. Con el azul llegas casi siempre a tu hora. Con el rojo, un día te sobran diez minutos y al siguiente llegas tarde. La media no los distingue."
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
            "value": "Cuanto más pequeña es, más puedes fiarte de la media para hacer planes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/stdev-p-function",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/average"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vale 0 los dos días. Ningún bote se aparta de la media de su día. La desviación no dice si pesan mucho o poco, solo si son distintos entre sí."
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
                    "value": "El primero: todas se apartan 3, así que la desviación es 3."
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
                    "value": "El segundo: todas se apartan 10, así que es 10."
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
                    "value": "El tercero: se apartan 14, 2, 2 y 14. Al cuadrado son 196, 4, 4 y 196, que suman 400. 400 ÷ 4 = 100, y 10 × 10 = 100. La desviación es 10, como la del segundo."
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
            "value": "Al primero le salen más parecidas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "desviación estándar",
      "al cuadrado",
      "raíz cuadrada",
      "STDEV.P",
      "DESVEST.P"
    ],
    "titulo": "Desviación estándar"
  },
  "analisis-de-datos/excel/estadistica-descriptiva/var-s-y-var-p": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos máquinas llenan botes. La varianza del peso es 4 en la primera y 16 en la segunda, en gramos al cuadrado. ¿Los botes de la segunda se apartan cuatro veces más?"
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
                "value": "varianza"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (variance) mide cuánto se separan unos números de su media, pero al cuadrado. Es el paso anterior a la raíz cuadrada en la desviación estándar."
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
                    "value": "VAR.P la calcula para una población."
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
                    "value": "VAR.S la calcula para una muestra."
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
            "value": "En español se llaman igual. Si los datos son minutos, la varianza está en minutos al cuadrado, y eso nadie se lo imagina. Para volver a los minutos, haz la raíz cuadrada con SQRT (RAIZ)."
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
                        "value": "Hubo muchas entregas y cronometraste tres: 10, 20 y 30 minutos. Es una muestra."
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
                        "value": "En A2331, A2332 y A2333 de Scratch, la hoja de pruebas, escribe estas fórmulas y pulsa Entrar después de cada una. La primera da la varianza. La segunda hace su raíz cuadrada. La tercera es la desviación estándar, para comparar."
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
              "code": "=VAR.S(10,20,30)\n=SQRT(VAR.S(10,20,30))\n=STDEV.S(10,20,30)",
              "exampleId": "analisis-de-datos/excel/estadistica-descriptiva/var-s-y-var-p/1",
              "exampleTitle": "De la varianza a los minutos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/estadistica-descriptiva/var-s-y-var-p/1",
        "resultado": [
          {
            "datos": {
              "code": "100\n10\n10",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2332 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2331, A2332 y A2333 muestran 100, 10 y 10. A2332 está seleccionada y la barra de fórmulas contiene =SQRT(VAR.S(10,20,30)).",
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
                        "ref": "A2331",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2331",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2331
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2332",
                        "selected": true,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2332",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2332
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2333",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2333",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2333
                  }
                ],
                "selection": "A2332",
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
                  "valor": "A2332"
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
                  "valor": "=SQRT(VAR.S(10,20,30))"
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
                "value": "La frase del informe quiere decir que las entregas se apartan unos 10 minutos de los 20."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "De la varianza a los minutos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El autobús A tarda 30 minutos de media, con una varianza de 36. El autobús B tarda lo mismo de media, con una desviación estándar de 9. ¿Cuánto se aparta cada uno? ¿Con cuál es más fácil llegar a tu hora?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "varianza",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Comparar una varianza con una desviación estándar. Un informe dice «varianza 25» y otro, «desviación estándar 8». Parece que varía más el primero. La raíz cuadrada de 25 es 5, y 5 es menos que 8: varía más el segundo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/estadistica-descriptiva/var-s-y-var-p",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una habitación cuadrada mide 10 metros de lado. Su suelo tiene 100 metros cuadrados, porque 10 × 10 = 100. El 10 y el 100 hablan de la misma habitación. La varianza es como el suelo, y la desviación estándar, como el lado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con un lado de 2 metros, el suelo es de 4 metros cuadrados. Con 4, de 16. Con 10, de 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lado",
                  "resaltada": false
                },
                {
                  "nombre": "suelo",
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
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "16"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "tres habitaciones cuadradas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira las dos primeras. El lado de la segunda es el doble que el de la primera, y su suelo es cuatro veces más grande."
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
            "value": "A entender una varianza y a convertirla en una cifra fácil de explicar."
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
            "value": "Un informe dice: «Las entregas tardan 20 minutos de media, con una varianza de 100». ¿100 qué? Si se apartaran 100 minutos de la media, algunas llegarían antes de salir."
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
            "value": "La varianza es para seguir haciendo cuentas. La desviación estándar es para contárselo a alguien."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/var-s-function",
    "requiere": [
      "analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p",
      "analisis-de-datos/excel/estadistica-descriptiva/muestra-y-poblacion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No, el doble. La raíz cuadrada de 4 es 2 y la de 16 es 4. Los botes de la primera se apartan unos 2 gramos, y los de la segunda, unos 4."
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
            "value": "El A se aparta unos 6 minutos, porque 6 × 6 = 36. El B se aparta unos 9."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con el A es más fácil, aunque 36 parezca mucho mayor que 9."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "varianza",
      "VAR.S",
      "VAR.P"
    ],
    "titulo": "Varianza"
  }
};
