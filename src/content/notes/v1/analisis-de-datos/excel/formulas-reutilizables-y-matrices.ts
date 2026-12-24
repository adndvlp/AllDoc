// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/formulas-reutilizables-y-matrices/definicion": {
    "anticipa": [
      "funcion-let"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora quieres ver el 10 % que apartas, no lo que queda. ¿Qué cuenta escribes como último argumento y qué da?"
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
                "value": "fórmula reutilizable"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " escribe cada cálculo una sola vez y lo vuelve a usar en cualquier punto de esa misma fórmula. Para eso guarda el resultado con un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "nombre interno"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", una palabra que eliges tú."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La función LET crea esos nombres. Su primer argumento es el nombre, el segundo es el cálculo que guarda y el último es la cuenta que se muestra en la celda. Fuera de esa fórmula, el nombre no existe."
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
              "descripcion": "La columna amount contiene el importe de cada pedido (order_id). Los ocho importes suman 2100.",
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
                        "value": "En Sales, busca la columna amount, que contiene el importe de cada pedido. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
                      },
                      {
                        "type": "text",
                        "value": " señala sus ocho importes."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Ve a la hoja de práctica Scratch, escribe A1261 en el cuadro de nombres y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Empieza la fórmula con "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=LET("
                      },
                      {
                        "type": "text",
                        "value": " y escribe tres argumentos separados por comas. Son el nombre "
                      },
                      {
                        "type": "inlineCode",
                        "value": "total"
                      },
                      {
                        "type": "text",
                        "value": ", el cálculo "
                      },
                      {
                        "type": "inlineCode",
                        "value": "SUM(tSales[amount])"
                      },
                      {
                        "type": "text",
                        "value": " y la cuenta "
                      },
                      {
                        "type": "inlineCode",
                        "value": "total-total*10%"
                      },
                      {
                        "type": "text",
                        "value": ". Cierra el paréntesis, pulsa Entrar y selecciona A1261."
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
              "code": "=LET(total,SUM(tSales[amount]),total-total*10%)",
              "exampleId": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/definicion/1",
              "exampleTitle": "Calcular lo que queda tras apartar el 10 %",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "1890",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1261 muestra 1890. Con A1261 seleccionada, la barra de fórmulas muestra =LET(total,SUM(tSales[amount]),total-total*10%).",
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
                        "ref": "A1261",
                        "selected": true,
                        "tabla": null,
                        "value": "1890"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1261",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1261
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1262",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1262",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1262
                  }
                ],
                "selection": "A1261",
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
                  "valor": "A1261"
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
                  "valor": "=LET(total,SUM(tSales[amount]),total-total*10%)"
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
                "value": "Los ocho importes suman 2100, y eso es lo que guarda total. En la última cuenta se multiplica antes de restar. El 10 % de 2100 es 210, y 2100 menos 210 son 1890. La suma está escrita una sola vez, aunque se usa dos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular lo que queda tras apartar el 10 %"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La columna actual contiene lo vendido cada mes (month). En enero de 2026 fueron 500 y en febrero, 700.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "month",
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
            "value": "En la hoja Targets, actual es lo vendido cada mes. Los datos de enero y febrero están en C2:C3. Quieres una meta un 5 % mayor que la suma de los dos meses. ¿Qué fórmula con LET la calcula sin escribir dos veces la suma?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "formula-reutilizable",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si escribes "
          },
          {
            "type": "inlineCode",
            "value": "=total*10%"
          },
          {
            "type": "text",
            "value": " en otra celda, aparece el aviso de nombre desconocido ("
          },
          {
            "type": "inlineCode",
            "value": "#NAME?"
          },
          {
            "type": "text",
            "value": "). Fuera de su fórmula, total no significa nada. Escribe allí un LET completo, o guarda el total en una celda y usa su dirección."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una receta dice una vez «masa: harina, agua y sal». Más abajo solo pide «extiende la masa». Esa palabra sustituye a la lista entera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La suma de los importes, 2100, se guarda con el nombre total. La cuenta total-total*10% usa ese nombre dos veces y da 1890.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "SUM(tSales[amount]) = 2100"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "SUM(tSales[amount]) = 2100",
                  "hasta": "total",
                  "rotulo": "se guarda como"
                }
              ],
              "nodos": [
                {
                  "rotulo": "total"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "total",
                  "hasta": "total-total*10% = 1890",
                  "rotulo": "se usa en"
                }
              ],
              "nodos": [
                {
                  "rotulo": "total-total*10% = 1890"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "SUM(tSales[amount]) = 2100 → total: se guarda como",
            "total → total-total*10% = 1890: se usa en"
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
            "value": "LET está en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores escribe la suma en una celda y haz la segunda cuenta con la dirección de esa celda."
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
            "value": "A dar nombre a un cálculo dentro de una fórmula para no escribirlo dos veces."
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
            "value": "Sumas los importes de todos los pedidos, apartas el 10 % y quieres saber cuánto queda. "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(tSales[amount])-SUM(tSales[amount])*10%"
          },
          {
            "type": "text",
            "value": " da el número correcto, pero la suma está escrita dos veces. Si un día cambia la columna, tendrás dos copias que corregir."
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
            "value": "Elige un nombre que explique la cuenta a quien la lea por primera vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/let-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "total*10%"
          },
          {
            "type": "text",
            "value": " da 210. El nombre y la suma no cambian. Solo cambia la cuenta que se muestra."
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
            "value": "=LET(ventas,SUM(Targets!C2:C3),ventas+ventas*5%)"
          },
          {
            "type": "text",
            "value": " da 1260. El nombre ventas guarda 1200. El 5 % de 1200 es 60, y 1200 más 60 son 1260."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "fórmula reutilizable",
      "fórmulas reutilizables",
      "nombre interno",
      "nombres internos"
    ],
    "titulo": "Fórmulas reutilizables y matrices"
  },
  "analisis-de-datos/excel/formulas-reutilizables-y-matrices/formulas-matriciales-clasicas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Excel 2016 cambias un rango dentro de una fórmula con llaves. ¿Qué pulsas al terminar y qué debes ver en la barra?"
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
                "value": "fórmula matricial clásica"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " hace una cuenta en cada fila de sus rangos, aquí cantidad por precio, y después junta los resultados. En las versiones antiguas de Excel se confirma con tres teclas a la vez, Ctrl + Mayús + Entrar. Mayús (Shift) es la tecla ancha que suele estar encima de Ctrl. No es la que deja fijas las mayúsculas ni una de las cuatro teclas de dirección. También se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "fórmula CSE"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " por las iniciales de los nombres de esas teclas en inglés (Ctrl, Shift y Enter)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al confirmarla así, Excel la muestra entre llaves. Una suma normal, como "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(Sales!I2:I4)"
          },
          {
            "type": "text",
            "value": ", no necesita esas teclas porque no hace ninguna cuenta fila por fila. Desde Excel 2021, y también en Microsoft 365, basta con pulsar Entrar y no aparecen llaves."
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
              "descripcion": "La columna quantity contiene la cantidad y unit_price el precio por unidad. El pedido 101 tiene 2 unidades a 100. El 102 tiene 1 unidad a 300.",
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
                        "resaltada": false,
                        "valor": "101"
                      },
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
                        "valor": "102"
                      },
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
                        "value": "En Sales, E2:E3 contiene las cantidades de los dos primeros pedidos y F2:F3 sus precios. El asterisco multiplica cada cantidad por el precio de su misma fila. SUM suma los dos productos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1311 de Scratch escribe la fórmula. En la web, en Microsoft 365 y desde Excel 2021, pulsa Entrar. En Excel 2019 o anterior, mantén pulsadas Ctrl y Mayús y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Selecciona A1311 y mira la barra de fórmulas."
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
              "code": "=SUM(Sales!E2:E3*Sales!F2:F3)",
              "exampleId": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/formulas-matriciales-clasicas/1",
              "exampleTitle": "Multiplicar y sumar rangos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/formulas-matriciales-clasicas/1",
        "resultado": [
          {
            "datos": {
              "code": "500",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1311 muestra 500. Con A1311 seleccionada, la barra de fórmulas muestra =SUM(Sales!E2:E3*Sales!F2:F3).",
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
                        "ref": "A1311",
                        "selected": true,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1311",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1311
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1312",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1312",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1312
                  }
                ],
                "selection": "A1311",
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
                  "valor": "A1311"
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
                  "valor": "=SUM(Sales!E2:E3*Sales!F2:F3)"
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
                "value": "2 por 100 da 200 y 1 por 300 da 300. Juntos suman 500. Las dos multiplicaciones se hacen dentro de la fórmula y no ocupan celdas. La imagen de este resultado es de un Excel actual, por eso la barra no muestra llaves."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Multiplicar y sumar rangos"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La columna quantity contiene la cantidad y unit_price el precio por unidad. Los pedidos 101, 102 y 103 tienen 2 unidades a 100, 1 a 300 y 2 a 300.",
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
                    "resaltada": false,
                    "valor": "101"
                  },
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
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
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
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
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
        "datos": [
          {
            "type": "text",
            "value": "En Excel 2016 quieres el importe total de los tres primeros pedidos, en las filas 2 a 4 de la hoja Sales. ¿Qué fórmula CSE escribes y cómo la confirmas? ¿Y cómo lo harías con SUMPRODUCT (SUMAPRODUCTO)?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "formula-matricial-clasica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si escribes tú las llaves, Excel toma "
          },
          {
            "type": "inlineCode",
            "value": "{=SUM(Sales!E2:E3*Sales!F2:F3)}"
          },
          {
            "type": "text",
            "value": " como un texto. La celda muestra la fórmula escrita en lugar de 500. Empieza por el signo igual y deja las llaves al programa."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/formulas-matriciales-clasicas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber cuánto cuestan dos pedidos, calculas cada línea y después sumas. Esta fórmula hace las dos cosas en una sola celda. Las llaves son la señal de que un Excel antiguo entendió el encargo."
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
          "descripcion": "En un Excel antiguo, A1311 de Scratch está seleccionada y muestra 500. La barra de fórmulas, resaltada, muestra la fórmula =SUM(Sales!E2:E3*Sales!F2:F3) entre una llave de apertura y otra de cierre.",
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
                    "ref": "A1311",
                    "selected": true,
                    "tabla": null,
                    "value": "500"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1311",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 1311
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A1312",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1312",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 1312
              }
            ],
            "selection": "A1311",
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
              "valor": "A1311"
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
              "valor": "{=SUM(Sales!E2:E3*Sales!F2:F3)}"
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
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A reconocer una fórmula matricial clásica y confirmarla bien en un Excel antiguo."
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
            "value": "Recibes un libro hecho hace años. En la barra de fórmulas, una de ellas aparece entre llaves, los signos "
          },
          {
            "type": "inlineCode",
            "value": "{"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "}"
          },
          {
            "type": "text",
            "value": ". La corriges en Excel 2016, pulsas Entrar y, en lugar del total, puede salir "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ", error de valor."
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
            "value": "Las llaves son una respuesta de Excel, no algo que se teclea. En un libro antiguo, míralas antes y después de corregir."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/crear-una-f%C3%B3rmula-de-matriz-e43e12e0-afc6-4a12-bc7f-48361075954d",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ctrl + Mayús + Entrar. La barra debe mostrar otra vez la fórmula entre llaves. Si no aparecen, vuelve a entrar en la fórmula y pulsa las tres teclas."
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
            "value": "Escribe "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(Sales!E2:E4*Sales!F2:F4)"
          },
          {
            "type": "text",
            "value": " y pulsa Ctrl + Mayús + Entrar. "
          },
          {
            "type": "inlineCode",
            "value": "=SUMPRODUCT(Sales!E2:E4,Sales!F2:F4)"
          },
          {
            "type": "text",
            "value": " hace la misma cuenta y se confirma con Entrar. Las dos dan 1100, porque los productos son 200, 300 y 600."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "fórmula matricial clásica",
      "fórmulas matriciales clásicas",
      "fórmula CSE",
      "fórmulas CSE",
      "Ctrl + Mayús + Entrar"
    ],
    "titulo": "Fórmulas matriciales clásicas"
  },
  "analisis-de-datos/excel/formulas-reutilizables-y-matrices/lambda": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Necesitas el 10 % de 500 con la misma función. ¿Qué parte de la fórmula cambias y qué da?"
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
            "value": "LAMBDA crea una función a medida. Sus primeros argumentos son los "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "parámetros"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", los nombres de los datos que recibirá. El último es la cuenta que los usa. Admite hasta 253 parámetros."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para obtener un resultado hay que llamar a la función. Detrás del paréntesis que la cierra se abre otro con los datos, uno por parámetro y en el mismo orden."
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
                        "value": "Los datos son un importe de 200 sin impuesto y una tasa del 16 %. La tasa es el porcentaje que se paga de impuesto."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1281 de Scratch escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=LAMBDA(base,tasa,base*tasa)"
                      },
                      {
                        "type": "text",
                        "value": ". Los parámetros son "
                      },
                      {
                        "type": "inlineCode",
                        "value": "base"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tasa"
                      },
                      {
                        "type": "text",
                        "value": ". La cuenta los multiplica. Todavía no pulses Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Sin dejar espacio, añade "
                      },
                      {
                        "type": "inlineCode",
                        "value": "(200,16%)"
                      },
                      {
                        "type": "text",
                        "value": ". Pulsa Entrar y selecciona A1281."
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
              "code": "=LAMBDA(base,tasa,base*tasa)(200,16%)",
              "exampleId": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/lambda/1",
              "exampleTitle": "Crear una función que calcule un impuesto",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/lambda/1",
        "resultado": [
          {
            "datos": {
              "code": "32",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1281 muestra 32. Con A1281 seleccionada, la barra de fórmulas muestra =LAMBDA(base,tasa,base*tasa)(200,16%).",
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
                        "ref": "A1281",
                        "selected": true,
                        "tabla": null,
                        "value": "32"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1281",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1281
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1282",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1282",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1282
                  }
                ],
                "selection": "A1281",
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
                  "valor": "A1281"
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
                  "valor": "=LAMBDA(base,tasa,base*tasa)(200,16%)"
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
                "value": "El parámetro base recibe 200 y tasa recibe 16 %, que es 0.16. Su producto es 32. La cuenta solo pide el impuesto, así que no lo suma al importe. De momento la función vive en esta celda y así compruebas que está bien. El paso siguiente es ponerle un nombre, como explica la nota, para usarla con todos los importes sin copiar la cuenta."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear una función que calcule un impuesto"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una pantalla cuesta 300 y tiene un descuento del 20 %. ¿Cómo escribes una función con los parámetros precio y descuento que devuelva lo que pagas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-lambda",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=LAMBDA(base,tasa,base*tasa)"
          },
          {
            "type": "text",
            "value": " sin nada detrás muestra "
          },
          {
            "type": "inlineCode",
            "value": "#CALC!"
          },
          {
            "type": "text",
            "value": ", error de cálculo. La función está bien escrita, pero no ha recibido datos. Añade el segundo paréntesis con los dos. Si pones uno solo, como en "
          },
          {
            "type": "inlineCode",
            "value": "(200)"
          },
          {
            "type": "text",
            "value": ", el aviso es "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ", error de valor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/lambda",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en un impreso con dos huecos que dice «multiplica ___ por ___». La cuenta ya está impresa. Tú solo rellenas los huecos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los datos 200 y 16 % rellenan los huecos base y tasa. La función los multiplica y devuelve 32.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "200 y 16%"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "200 y 16%",
                  "hasta": "base y tasa",
                  "rotulo": "rellenan"
                }
              ],
              "nodos": [
                {
                  "rotulo": "base y tasa"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "base y tasa",
                  "hasta": "32",
                  "rotulo": "se multiplican"
                }
              ],
              "nodos": [
                {
                  "rotulo": "32"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "200 y 16% → base y tasa: rellenan",
            "base y tasa → 32: se multiplican"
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
            "value": "Para usar tu función en todo el libro, ponle un nombre. En Excel para Windows abre la pestaña Fórmulas (Formulas) y elige el administrador de nombres (Name Manager). Pulsa el botón para añadir uno (Nuevo, New) y rellena el cuadro que se abre. Si una casilla ya trae algo escrito, bórralo antes. La función es "
          },
          {
            "type": "inlineCode",
            "value": "=LAMBDA(base,tasa,base*tasa)"
          },
          {
            "type": "text",
            "value": ", sin los datos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la casilla Nombre (Name) se escribe IMPUESTO. En la casilla Se refiere a (Refers to) se escribe la función sin el paréntesis de los datos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "casilla",
                  "resaltada": false
                },
                {
                  "nombre": "qué escribes",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Nombre"
                  },
                  {
                    "resaltada": false,
                    "valor": "IMPUESTO"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Se refiere a"
                  },
                  {
                    "resaltada": false,
                    "valor": "la función"
                  }
                ]
              ],
              "nombre": "cuadro Nombre nuevo"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Confirma el cuadro (Aceptar, OK) y cierra el administrador. Desde entonces, "
          },
          {
            "type": "inlineCode",
            "value": "=IMPUESTO(200,16%)"
          },
          {
            "type": "text",
            "value": " da 32 en cualquier hoja de ese libro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "LAMBDA está en Microsoft 365 y Excel 2024. En versiones anteriores escribe el importe y la tasa en dos celdas y multiplícalas."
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
            "value": "A crear tu propia función y darle los datos con los que debe calcular."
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
            "value": "Calculas el impuesto de muchos importes. Cada vez copias la cuenta y cambias a mano el importe y el porcentaje. Si olvidas cambiar uno, mezclas los datos de dos pedidos."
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
            "value": "El primer paréntesis explica la cuenta. El segundo trae los datos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/lambda-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo los datos del final, que pasan a ser "
          },
          {
            "type": "inlineCode",
            "value": "(500,10%)"
          },
          {
            "type": "text",
            "value": ". Da 50. La parte de LAMBDA queda igual."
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
            "value": "=LAMBDA(precio,descuento,precio-precio*descuento)(300,20%)"
          },
          {
            "type": "text",
            "value": " da 240. El 20 % de 300 es 60, y 300 menos 60 son 240."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El parámetro precio recibe 300 y descuento recibe 20%, en el mismo orden en que están escritos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "parámetro",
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
                    "valor": "precio"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "descuento"
                  },
                  {
                    "resaltada": false,
                    "valor": "20%"
                  }
                ]
              ],
              "nombre": "huecos rellenos"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "terminos": [
      "LAMBDA",
      "parámetro",
      "parámetros"
    ],
    "titulo": "LAMBDA"
  },
  "analisis-de-datos/excel/formulas-reutilizables-y-matrices/let": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de la última cuenta añades una tercera pareja, "
          },
          {
            "type": "inlineCode",
            "value": "media"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "total/pedidos"
          },
          {
            "type": "text",
            "value": ". La última cuenta pasa a ser "
          },
          {
            "type": "inlineCode",
            "value": "media*2"
          },
          {
            "type": "text",
            "value": ". ¿Qué muestra la celda?"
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
            "value": "LET recibe parejas formadas por un nombre y su valor. Puedes escribir varias, una detrás de otra. El último argumento va sin nombre y es la cuenta que muestra la celda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un valor puede usar los nombres que ya están escritos antes, pero no los que vienen después. Cada nombre empieza por una letra y no puede parecer una celda, como A1. Evita los nombres de una sola letra. Alguno, como la c, no está permitido, y además no explican qué guardan."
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
              "descripcion": "La columna order_id contiene el número de cada pedido y amount su importe. Hay ocho pedidos.",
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
                        "value": "En Sales, localiza las columnas order_id (número de pedido) y amount (importe). En la fórmula son "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[order_id]"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[amount]"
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
                        "value": "En A1271 de Scratch escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=LET("
                      },
                      {
                        "type": "text",
                        "value": " y la primera pareja, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "total"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "SUM(tSales[amount])"
                      },
                      {
                        "type": "text",
                        "value": ". Sigue con la segunda, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "pedidos"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "COUNT(tSales[order_id])"
                      },
                      {
                        "type": "text",
                        "value": ". COUNT (CONTAR) cuenta los números de la columna. Separa todos los argumentos con comas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Termina con la cuenta "
                      },
                      {
                        "type": "inlineCode",
                        "value": "total/pedidos"
                      },
                      {
                        "type": "text",
                        "value": " y cierra el paréntesis. Pulsa Entrar y selecciona A1271."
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
              "code": "=LET(total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),total/pedidos)",
              "exampleId": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/let/1",
              "exampleTitle": "Calcular el importe medio por pedido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/let/1",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1271 muestra 262.5. Con A1271 seleccionada, la barra de fórmulas muestra =LET(total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),total/pedidos).",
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
                        "ref": "A1271",
                        "selected": true,
                        "tabla": null,
                        "value": "262.5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1271",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1271
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1272",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1272",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1272
                  }
                ],
                "selection": "A1271",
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
                  "valor": "A1271"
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
                  "valor": "=LET(total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),total/pedidos)"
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
                "value": "2100 entre 8 da 262.5, el importe medio de los ocho pedidos. Si entra un pedido nuevo en la tabla, cambian los dos datos y la división se actualiza sola."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular el importe medio por pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "En Products, product_name es el nombre del artículo y price su precio. Mouse es un ratón y cuesta 100. Monitor es una pantalla y cuesta 300. Cable cuesta 50.",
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
            "value": "Los precios están en D2:D4 de la hoja Products. ¿Qué fórmula con dos nombres calcula la diferencia entre el artículo más caro y el más barato?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-let",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=LET(media,total/pedidos,total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),media)"
          },
          {
            "type": "text",
            "value": " da el aviso de nombre desconocido ("
          },
          {
            "type": "inlineCode",
            "value": "#NAME?"
          },
          {
            "type": "text",
            "value": "). Al calcular media, total y pedidos todavía no existen. Escribe primero las parejas que las demás necesitan."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/let",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para repartir la cuenta de un restaurante, anotas en una servilleta el total y el número de personas. Después divides mirando esas dos notas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cada fila es una nota. total guarda 2100 y pedidos guarda 8. La última, resaltada, divide 2100 entre 8 y da 262.5. Es la única que se muestra en la celda.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué guarda",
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
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "suma de importes"
                  },
                  {
                    "resaltada": false,
                    "valor": "2100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pedidos"
                  },
                  {
                    "resaltada": false,
                    "valor": "cuántos hay"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "(final)"
                  },
                  {
                    "resaltada": true,
                    "valor": "total/pedidos"
                  },
                  {
                    "resaltada": true,
                    "valor": "262.5"
                  }
                ]
              ],
              "nombre": "notas de la fórmula"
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
            "value": "LET está en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores pon cada dato en su propia celda y divide una entre la otra."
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
            "value": "A guardar varios resultados con nombre y usarlos juntos en la última cuenta."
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
            "value": "El informe pide cuánto vale de media cada pedido. Hacen falta dos datos, la suma de los importes y el número de pedidos. Sin nombres, cuesta saber qué parte de la fórmula calcula cada uno."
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
            "value": "Escribe los pasos en orden, como si se los dictaras a alguien. La respuesta va al final y sin nombre."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/let-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Muestra 525, el doble de 262.5. El nombre media puede usar total y pedidos porque ya estaban escritos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "total guarda 2100, pedidos guarda 8 y media guarda 262.5. La última cuenta, resaltada, multiplica media por 2 y da 525.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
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
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "2100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pedidos"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "media"
                  },
                  {
                    "resaltada": false,
                    "valor": "262.5"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "(final)"
                  },
                  {
                    "resaltada": true,
                    "valor": "525"
                  }
                ]
              ],
              "nombre": "valores guardados"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=LET(caro,MAX(Products!D2:D4),barato,MIN(Products!D2:D4),caro-barato)"
          },
          {
            "type": "text",
            "value": " da 250."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "caro guarda 300 y barato guarda 50. La última cuenta, resaltada, los resta y da 250.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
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
                    "valor": "caro"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "barato"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "(final)"
                  },
                  {
                    "resaltada": true,
                    "valor": "250"
                  }
                ]
              ],
              "nombre": "valores guardados"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "terminos": [
      "LET"
    ],
    "titulo": "LET"
  },
  "analisis-de-datos/excel/formulas-reutilizables-y-matrices/map-y-byrow-bycol": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": {
          "descripcion": "En Targets, cada fila es un mes (month). La columna target contiene la meta y actual contiene lo vendido. En enero son 600 y 500. En febrero son 650 y 700.",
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
            "value": "En Targets, target es la meta de cada mes y actual, lo vendido. ¿Qué devuelve "
          },
          {
            "type": "inlineCode",
            "value": "=BYROW(Targets!B2:C3,LAMBDA(fila,MAX(fila)))"
          },
          {
            "type": "text",
            "value": " con esos datos?"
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
            "value": "MAP repite una cuenta con los valores de uno o varios rangos del mismo tamaño. En cada repetición entrega a una LAMBDA un valor de cada rango y guarda lo que devuelve. Los rangos van primero y la LAMBDA va al final, con un parámetro por rango."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "BYROW y BYCOL reciben un solo rango y una LAMBDA con un solo parámetro. BYROW le entrega una fila entera cada vez y coloca los resultados uno debajo de otro. BYCOL le entrega una columna entera cada vez y los coloca uno al lado del otro. La cuenta debe dar un único valor, como hacen SUM o MAX."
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
              "descripcion": "La columna quantity contiene la cantidad y unit_price el precio por unidad. El pedido 101 tiene 2 unidades a 100. El 102 tiene 1 unidad a 300.",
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
                        "resaltada": false,
                        "valor": "101"
                      },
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
                        "valor": "102"
                      },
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
                        "value": "En Sales, localiza las cantidades de los dos primeros pedidos en E2:E3 y sus precios en F2:F3."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1291 de Scratch empieza con "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=MAP("
                      },
                      {
                        "type": "text",
                        "value": ". Los dos primeros argumentos son los rangos "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Sales!E2:E3"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Sales!F2:F3"
                      },
                      {
                        "type": "text",
                        "value": ". El tercero es la LAMBDA, que va entera dentro del paréntesis de MAP. Sus parámetros, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "cantidad"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "precio"
                      },
                      {
                        "type": "text",
                        "value": ", siguen el orden de los rangos. Aquí no lleva un segundo paréntesis porque MAP le entrega los datos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Cierra el paréntesis de MAP y deja libre la celda de abajo para el derrame. Pulsa Entrar y selecciona A1291."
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
              "code": "=MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,precio,cantidad*precio))",
              "exampleId": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/map-y-byrow-bycol/1",
              "exampleTitle": "Calcular el importe pedido a pedido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/map-y-byrow-bycol/1",
        "resultado": [
          {
            "datos": {
              "code": "200\n300",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1291 muestra 200 y A1292 muestra 300. Con A1291 seleccionada, la barra de fórmulas muestra =MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,precio,cantidad*precio)).",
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
                        "ref": "A1291",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1291",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1291
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1292",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1292",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1292
                  }
                ],
                "selection": "A1291",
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
                  "valor": "A1291"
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
                  "valor": "=MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,precio,cantidad*precio))"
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
                "value": "En la primera repetición, cantidad vale 2 y precio vale 100. Su producto es 200. En la segunda valen 1 y 300, y el producto es 300. MAP coloca los resultados en el mismo orden que los pedidos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular el importe pedido a pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Targets, el rango B2:C3 tiene dos columnas, las metas de dos meses y lo vendido en ellos. ¿Cómo obtienes con una sola fórmula la suma de cada columna por separado?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "aplicar-lambda",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=MAP(Sales!E2:E3,Sales!F2:F3,LAMBDA(cantidad,cantidad*2))"
          },
          {
            "type": "text",
            "value": " muestra "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ", error de valor. MAP entrega dos datos cada vez y la LAMBDA solo tiene un parámetro. Añade el segundo parámetro o quita el segundo rango."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/map-y-byrow-bycol",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la caja de una tienda se repite la misma cuenta en cada línea, cantidad por precio. Cada línea aporta sus datos y recibe su importe."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera línea tiene 2 unidades a 100 y da un importe de 200. La segunda tiene 1 unidad a 300 y da 300. Dos líneas de entrada producen dos importes.",
          "operacion": "cantidad por precio en cada fila",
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
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "líneas"
            },
            {
              "columnas": [
                {
                  "nombre": "importe",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "importes"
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
            "value": "Para multiplicar dos rangos también basta "
          },
          {
            "type": "inlineCode",
            "value": "=Sales!E2:E3*Sales!F2:F3"
          },
          {
            "type": "text",
            "value": ". MAP hace falta con funciones que dan un solo resultado aunque reciban varios rangos. Por ejemplo, "
          },
          {
            "type": "inlineCode",
            "value": "=MAX(Sales!E2:E3,Sales!F2:F3)"
          },
          {
            "type": "text",
            "value": " da solo 300, el mayor de los cuatro números. Dentro de MAP daría el mayor de cada pedido, 100 y 300."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "MAP, BYROW y BYCOL están en Microsoft 365 y Excel 2024. En versiones anteriores escribe la cuenta para el primer pedido y cópiala hacia abajo."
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
            "value": "A repetir una función propia en cada valor, cada fila o cada columna de un rango."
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
            "value": "Tienes la cantidad y el precio de dos pedidos, y sabes escribir una función que los multiplica. Para usarla tendrías que llamarla pedido por pedido y copiar los datos a mano."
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
            "value": "Si la cuenta usa un valor de cada rango, elige MAP. Si necesita una fila completa, BYROW. Si necesita una columna completa, BYCOL."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/map-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Devuelve 600 y 700, uno debajo del otro. La primera fila entrega 600 y 500, y MAX elige 600. La segunda entrega 650 y 700, y elige 700. Sin BYROW, "
          },
          {
            "type": "inlineCode",
            "value": "=MAX(Targets!B2:C3)"
          },
          {
            "type": "text",
            "value": " da un solo número, 700."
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
            "value": "=BYCOL(Targets!B2:C3,LAMBDA(columna,SUM(columna)))"
          },
          {
            "type": "text",
            "value": " devuelve 1250 y 1200, uno al lado del otro. Cada columna llega entera a SUM. En cambio, "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(Targets!B2:C3)"
          },
          {
            "type": "text",
            "value": " mezcla las dos y da 2450."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "MAP",
      "BYROW",
      "BYCOL"
    ],
    "titulo": "MAP y BYROW/BYCOL"
  },
  "analisis-de-datos/excel/formulas-reutilizables-y-matrices/offset-e-indirect": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué número cambias en OFFSET para leer el importe del pedido 103 y qué sale?"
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
            "value": "OFFSET (DESREF) parte de una celda, avanza las filas y las columnas que le indiques y devuelve lo que hay en la celda a la que llega. En las filas, un número positivo baja y uno negativo sube. En las columnas, uno positivo va a la derecha y uno negativo a la izquierda. El 0 no se mueve."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "INDIRECT (INDIRECTO) recibe un texto que contiene una dirección y devuelve lo que hay en esa celda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel vuelve a calcular las dos cada vez que cambias un dato del libro, aunque ellas no lean ese dato. Si hay muchas, el libro va más lento."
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
              "descripcion": "La columna amount contiene el importe de cada pedido (order_id). El 102, resaltado, está en la fila 3 y vale 300.",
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
                        "value": "En Sales, localiza I2, el importe del pedido 101, e I3, el importe del 102."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1321 de Scratch escribe OFFSET con tres argumentos. "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Sales!I2"
                      },
                      {
                        "type": "text",
                        "value": " es el punto de partida, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "1"
                      },
                      {
                        "type": "text",
                        "value": " baja una fila y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "0"
                      },
                      {
                        "type": "text",
                        "value": " deja la misma columna. Pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1322 escribe INDIRECT con la dirección entre comillas, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"Sales!I3\""
                      },
                      {
                        "type": "text",
                        "value": ". Pulsa Entrar y selecciona A1322."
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
              "code": "=OFFSET(Sales!I2,1,0)\n=INDIRECT(\"Sales!I3\")",
              "exampleId": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/offset-e-indirect/1",
              "exampleTitle": "Leer el importe del segundo pedido de dos maneras",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/offset-e-indirect/1",
        "resultado": [
          {
            "datos": {
              "code": "300\n300",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1321 muestra 300 y A1322 muestra 300. Con A1322 seleccionada, la barra de fórmulas muestra =INDIRECT(\"Sales!I3\").",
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
                        "ref": "A1321",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1321",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1321
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1322",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1322",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1322
                  }
                ],
                "selection": "A1322",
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
                  "valor": "A1322"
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
                  "valor": "=INDIRECT(\"Sales!I3\")"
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
                "value": "OFFSET baja de I2 a I3. INDIRECT convierte el texto en la dirección de I3. Las dos muestran 300, el importe del pedido 102."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer el importe del segundo pedido de dos maneras"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "En Targets, actual contiene lo vendido cada mes (month). El 500 de enero está en C2 y el 700 de febrero en C3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "month",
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
            "value": "En la hoja Targets, actual es lo vendido cada mes. Te piden el dato de la fila 3. ¿Cómo lo lees con OFFSET desde C1? ¿Y con INDIRECT, si unes el texto "
          },
          {
            "type": "inlineCode",
            "value": "\"Targets!C\""
          },
          {
            "type": "text",
            "value": " y el número 3 con el signo "
          },
          {
            "type": "inlineCode",
            "value": "&"
          },
          {
            "type": "text",
            "value": ", que junta dos textos en uno?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "referencia-calculada",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=INDIRECT(Sales!I3)"
          },
          {
            "type": "text",
            "value": " sin comillas muestra "
          },
          {
            "type": "inlineCode",
            "value": "#REF!"
          },
          {
            "type": "text",
            "value": ", error de referencia. La función lee lo que hay en I3, que es 300, y 300 no es una dirección. Escribe la dirección entre comillas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/offset-e-indirect",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Puedes guiar a alguien hasta una casa de dos maneras. Una es decir «desde la farmacia, una puerta más abajo». La otra es darle la dirección escrita en un papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "OFFSET parte de I2 y baja una fila. INDIRECT lee el texto Sales!I3. Las dos llegan a I3 y devuelven 300.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "función",
                  "resaltada": false
                },
                {
                  "nombre": "indicación",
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
                    "valor": "OFFSET"
                  },
                  {
                    "resaltada": false,
                    "valor": "I2 y 1 abajo"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "INDIRECT"
                  },
                  {
                    "resaltada": false,
                    "valor": "\"Sales!I3\""
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "dos caminos a I3"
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
            "value": "Para leer una posición de una lista suele bastar INDEX (INDICE). "
          },
          {
            "type": "inlineCode",
            "value": "=INDEX(Sales!I2:I9,2)"
          },
          {
            "type": "text",
            "value": " da el segundo importe, 300, y Excel solo la recalcula cuando cambian sus datos."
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
            "value": "A llegar a una celda contando pasos desde otra o escribiendo su dirección como texto."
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
            "value": "Cada semana revisas el importe de un pedido distinto. Quieres cambiar un solo número y que la fórmula lea otra celda, sin volver a escribir la referencia."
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
            "value": "Si ya sabes qué celda quieres, señálala directamente. Reserva estas funciones para cuando la posición sale de una cuenta o de un texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/offset-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El segundo argumento pasa a ser 2. "
          },
          {
            "type": "inlineCode",
            "value": "=OFFSET(Sales!I2,2,0)"
          },
          {
            "type": "text",
            "value": " llega a I4 y da 600."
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
            "value": "=OFFSET(Targets!C1,2,0)"
          },
          {
            "type": "text",
            "value": " baja dos filas desde C1. "
          },
          {
            "type": "inlineCode",
            "value": "=INDIRECT(\"Targets!C\"&3)"
          },
          {
            "type": "text",
            "value": " forma el texto Targets!C3 y lee esa celda. Las dos dan 700. Para leer la fila 2 escribirías 1 en OFFSET, que cuenta los pasos desde C1, y 2 en INDIRECT, que usa el número de la fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "OFFSET",
      "DESREF",
      "INDIRECT",
      "INDIRECTO"
    ],
    "titulo": "OFFSET e INDIRECT"
  },
  "analisis-de-datos/excel/formulas-reutilizables-y-matrices/reduce-y-scan": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ya llevabas 100 de un pedido anterior y pones 100 como primer argumento de SCAN. ¿Qué tres números salen?"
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
                "value": "acumulador"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un nombre cuyo valor se actualiza con cada dato del rango. SCAN tiene tres argumentos. Son el valor inicial del acumulador, el rango y una LAMBDA con dos parámetros. El primer parámetro recibe lo acumulado hasta ese momento y el segundo, el dato que toca. El resultado de la cuenta pasa a ser el nuevo acumulado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "SCAN muestra lo acumulado después de cada dato. REDUCE recibe los mismos argumentos y muestra solo el último acumulado."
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
              "descripcion": "La columna amount contiene el importe de cada pedido (order_id). Los tres primeros valen 200, 300 y 600.",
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
                        "value": "En Sales, localiza I2:I4, los importes de los tres primeros pedidos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1301 de Scratch empieza con "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SCAN("
                      },
                      {
                        "type": "text",
                        "value": ". El primer argumento es "
                      },
                      {
                        "type": "inlineCode",
                        "value": "0"
                      },
                      {
                        "type": "text",
                        "value": ", porque al empezar todavía no has sumado nada. El segundo es el rango "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Sales!I2:I4"
                      },
                      {
                        "type": "text",
                        "value": ". El tercero es la LAMBDA, con los parámetros "
                      },
                      {
                        "type": "inlineCode",
                        "value": "acum"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "valor"
                      },
                      {
                        "type": "text",
                        "value": " y la cuenta "
                      },
                      {
                        "type": "inlineCode",
                        "value": "acum+valor"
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
                        "value": "Cierra el paréntesis de SCAN y deja libres las dos celdas de abajo para el derrame. Pulsa Entrar y selecciona A1301."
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
              "code": "=SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))",
              "exampleId": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/reduce-y-scan/1",
              "exampleTitle": "Ver cuánto llevas sumado tras cada pedido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/reduce-y-scan/1",
        "resultado": [
          {
            "datos": {
              "code": "200\n500\n1100",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1301 muestra 200, A1302 muestra 500 y A1303 muestra 1100. Con A1301 seleccionada, la barra de fórmulas muestra =SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor)).",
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
                        "ref": "A1301",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1301",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1301
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1302",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1302",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1302
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1303",
                        "selected": false,
                        "tabla": null,
                        "value": "1100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1303",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1303
                  }
                ],
                "selection": "A1301",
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
                  "valor": "A1301"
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
                  "valor": "=SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))"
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
                "value": "Con el primer pedido, acum vale 0 y valor vale 200, y su suma es 200. Con el segundo, 200 más 300 da 500. Con el tercero, 500 más 600 da 1100. Se pasa de 400 con el segundo pedido."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Con los mismos argumentos, "
              },
              {
                "type": "inlineCode",
                "value": "=REDUCE(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))"
              },
              {
                "type": "text",
                "value": " da solo 1100, el último paso."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ver cuánto llevas sumado tras cada pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La columna quantity contiene las unidades de cada pedido (order_id). Los cuatro primeros pedidos tienen 2, 1, 2 y 3 unidades.",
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
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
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
            "value": "En la hoja Sales, E2:E5 contiene las unidades de los cuatro primeros pedidos. ¿Qué fórmula muestra cuántas llevabas después de cada uno? ¿Y cuál muestra solo la última cifra?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "acumulador",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,valor))"
          },
          {
            "type": "text",
            "value": " devuelve 200, 300 y 600, los importes tal como estaban. La cuenta olvida lo acumulado y se queda con cada dato. Escribe "
          },
          {
            "type": "inlineCode",
            "value": "acum+valor"
          },
          {
            "type": "text",
            "value": " para que cada paso parta del anterior."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-reutilizables-y-matrices/reduce-y-scan",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada vez que metes dinero en una hucha o alcancía, apuntas cuánto hay dentro. Lo que apuntas parte siempre de lo que ya había."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La hucha empieza en 0. Entran 200 y quedan 200. Entran 300 y quedan 500. En la última fila, resaltada, entran 600 y quedan 1100. Cada fila empieza con lo que quedó en la anterior.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "había",
                  "resaltada": false
                },
                {
                  "nombre": "entra",
                  "resaltada": false
                },
                {
                  "nombre": "queda",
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
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "500"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  },
                  {
                    "resaltada": true,
                    "valor": "1100"
                  }
                ]
              ],
              "nombre": "hucha"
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
            "value": "SCAN está en Microsoft 365 y Excel 2024. La ayuda oficial de REDUCE cita solo Microsoft 365. Si tu Excel no conoce una de las dos, muestra el aviso de nombre desconocido ("
          },
          {
            "type": "inlineCode",
            "value": "#NAME?"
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
            "value": "En ese caso, escribe "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(Sales!I$2:I2)"
          },
          {
            "type": "text",
            "value": " en una celda libre y arrastra el controlador de relleno hasta cubrir las dos de abajo. El signo "
          },
          {
            "type": "inlineCode",
            "value": "$"
          },
          {
            "type": "text",
            "value": " deja fijo el comienzo del rango y el final avanza al copiar. Verás los mismos tres números."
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
            "value": "A llevar una suma que crece pedido a pedido y ver todos sus pasos o solo el final."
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
            "value": "Sabes que los importes de los tres primeros pedidos suman 1100. Ahora quieres ver con qué pedido se pasa de 400. La suma final no te lo dice."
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
            "value": "SCAN enseña el camino completo. REDUCE enseña solo la llegada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/scan-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Salen 300, 600 y 1200. El primer paso suma 100 y 200, y los siguientes parten de ese resultado."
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
            "value": "=SCAN(0,Sales!E2:E5,LAMBDA(acum,valor,acum+valor))"
          },
          {
            "type": "text",
            "value": " devuelve 2, 3, 5 y 8. "
          },
          {
            "type": "inlineCode",
            "value": "=REDUCE(0,Sales!E2:E5,LAMBDA(acum,valor,acum+valor))"
          },
          {
            "type": "text",
            "value": " devuelve 8, el último acumulado. Para una suma sencilla como esta basta "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(Sales!E2:E5)"
          },
          {
            "type": "text",
            "value": ", que también da 8. REDUCE sirve cuando cada paso lleva una cuenta que SUM no sabe hacer."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "acumulador",
      "acumuladores",
      "REDUCE",
      "SCAN"
    ],
    "titulo": "REDUCE y SCAN"
  }
};
