// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuál de estos dos cambios limpia y cuál transforma? Uno quita los espacios de «␣␣Mexico». El otro separa C1-MX-Online en tres columnas."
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
                "value": "limpieza de datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " corrige lo que impide contar, comparar o calcular: espacios de más, filas repetidas, celdas vacías o números guardados como texto. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Transformar los datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es cambiar su forma, por ejemplo separar un código en tres columnas. La ayuda de Excel aconseja guardar antes una copia de los originales."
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
                        "value": "En A1521 de Scratch, la hoja de práctica, escribe la primera fórmula. Mexico lleva dos espacios delante y dos detrás, todos dentro de las comillas. El primer "
                      },
                      {
                        "type": "inlineCode",
                        "value": "="
                      },
                      {
                        "type": "text",
                        "value": " empieza la fórmula; el segundo pregunta si los dos textos son iguales. Pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1522 escribe la segunda. TRIM (ESPACIOS) quita esos espacios antes de comparar. Pulsa Entrar y vuelve a A1522."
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
              "code": "=\"  Mexico  \"=\"Mexico\"\n=TRIM(\"  Mexico  \")=\"Mexico\"",
              "exampleId": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/definicion/1",
              "exampleTitle": "Detectar texto con espacios",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "FALSE\nTRUE",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1521 muestra FALSE y A1522 muestra TRUE. Con A1522 seleccionada, la barra de fórmulas muestra =TRIM(\"  Mexico  \")=\"Mexico\".",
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
                        "ref": "A1521",
                        "selected": false,
                        "tabla": null,
                        "value": "FALSE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1521",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1521
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1522",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1522",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1522
                  }
                ],
                "selection": "A1522",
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
                  "valor": "A1522"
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
                  "valor": "=TRIM(\"  Mexico  \")=\"Mexico\""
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
                "value": "El FALSE de A1521 delata el problema: para Excel, un espacio es un carácter más. Sin los espacios, los dos textos son iguales. TRIM no toca el dato original; devuelve otro ya limpio."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Detectar texto con espacios"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En otra lista de productos quieres saber si el texto de B3 es igual a Mouse."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "B2 guarda Cable. B3 guarda Mouse con un espacio delante, representado con ␣.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "texto guardado",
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
                    "valor": "\"Cable\""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "\"␣Mouse\""
                  }
                ]
              ],
              "nombre": "lista de productos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula lo comprueba y qué devuelve? ¿Cómo la cambias para que no cuente ese espacio?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "limpieza-de-datos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Corregir directamente los datos originales. Si quitas algo que hacía falta y guardas el archivo, ya no tienes con qué compararlo. Copia antes la hoja, como hiciste con SalesCopy, y limpia la copia."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos llaves te parecen idénticas, pero una no abre: tiene una mota de suciedad que no habías visto. La limpias y abre. La llave es la misma; solo le quitaste lo que estorbaba. Con los datos, quien nota la mota es Excel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El país de tres clientes. Las comillas marcan dónde empieza y acaba cada texto, y ␣ representa un espacio. Antes, el de Luis lleva dos espacios delante y dos detrás. Después, los tres textos son iguales.",
          "operacion": "quitar los espacios de más",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cliente",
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
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "\"Mexico\""
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "\"␣␣Mexico␣␣\""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "\"Mexico\""
                  }
                ]
              ],
              "nombre": "antes"
            },
            {
              "columnas": [
                {
                  "nombre": "cliente",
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
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "\"Mexico\""
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "\"Mexico\""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "\"Mexico\""
                  }
                ]
              ],
              "nombre": "después"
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
            "value": "A reconocer dos datos que parecen iguales y no lo son para Excel, y a corregirlos sin perder información."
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
            "value": "Recibes una lista de clientes escrita por varias personas. Tú ves tres de Mexico, pero Excel cuenta dos. A uno le escribieron espacios de más."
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
            "value": "Si dos datos se ven iguales y Excel dice que no, busca un espacio de más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La copia es tu camino de vuelta si limpias de más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/top-ten-ways-to-clean-your-data",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El primero limpia: el espacio era un error y el país sigue siendo el mismo. El segundo transforma: el código estaba bien escrito, y ahora sus tres partes están en columnas distintas."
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
            "value": "=B3=\"Mouse\""
          },
          {
            "type": "text",
            "value": " devuelve FALSE por el espacio de delante. "
          },
          {
            "type": "inlineCode",
            "value": "=TRIM(B3)=\"Mouse\""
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
      "limpieza de datos",
      "transformar los datos"
    ],
    "titulo": "Limpieza y transformación de datos"
  },
  "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales, el cliente C1 está en los pedidos 101, 103 y 106. ¿Son filas duplicadas?"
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
            "value": "La clave es la columna, o el grupo de columnas, que debería distinguir cada fila. Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "fila duplicada"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " tiene la misma clave que otra. Por eso hay que decidir antes qué es cada fila. Si es una persona, su correo sirve de clave. Si es un pedido, sirve su número."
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
                        "value": "Copia la hoja Leads, como hiciste con Sales: haz clic con el botón derecho en su pestaña y elige Mover o copiar. En la lista de hojas elige Scratch, para que la copia quede delante de ella. Marca Crear una copia y pulsa Entrar. Haz doble clic en la pestaña nueva, escribe LeadsCopy y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En D1, justo a la derecha del último encabezado, escribe repetido y pulsa Entrar. La tabla crece hasta la columna D."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En D2 escribe la fórmula y pulsa Entrar. Excel la copia hasta D6. Vuelve a hacer clic en D2."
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
              "code": "=COUNTIF($B$2:$B$6,B2)>1",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "COUNTIF (CONTAR.SI) cuenta cuántas veces está el correo de B2 en la lista de correos, B2:B6. Los signos "
              },
              {
                "type": "inlineCode",
                "value": "$"
              },
              {
                "type": "text",
                "value": " fijan esa lista, así que todas las filas miran los mismos cinco correos. B2 va sin ellos para que en la fila siguiente sea B3. Al final, "
              },
              {
                "type": "inlineCode",
                "value": ">1"
              },
              {
                "type": "text",
                "value": " pregunta si hay más de uno."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados/1",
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
              "descripcion": "Las columnas C y D de la hoja LeadsCopy. La C, source, dice de dónde llegó cada contacto. La D, nueva, se llama repetido y muestra TRUE en las filas 2, 4 y 6 y FALSE en las filas 3 y 5. Con D2 seleccionada, la barra de fórmulas muestra =COUNTIF($B$2:$B$6,B2)>1.",
              "hoja": {
                "columns": [
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "LeadsCopy",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "source"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "repetido"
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
                        "ref": "C2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Ads"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "TRUE"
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
                        "ref": "C3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Organic"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "FALSE"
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
                        "ref": "C4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Referral"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "TRUE"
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
                        "ref": "C5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Ads"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "FALSE"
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
                        "ref": "C6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Ads"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "TRUE"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "D2",
                "tabla": "A1:D6"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=COUNTIF($B$2:$B$6,B2)>1"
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
                  "activa": "LeadsCopy",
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
                    "LeadsCopy",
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
                "value": "La columna C, source (origen), no interviene. Lo que se compara es el correo, así que lee cada respuesta junto al suyo:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "El correo y la respuesta de cada fila de LeadsCopy. Las filas 2, 4 y 6, resaltadas, tienen ana@example.com y TRUE. La fila 3, de Luis, y la 5, de Eva, tienen FALSE.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "fila",
                      "resaltada": false
                    },
                    {
                      "nombre": "email",
                      "resaltada": false
                    },
                    {
                      "nombre": "repetido",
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
                        "valor": "ana@example.com"
                      },
                      {
                        "resaltada": true,
                        "valor": "TRUE"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "luis@example.com"
                      },
                      {
                        "resaltada": false,
                        "valor": "FALSE"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "4"
                      },
                      {
                        "resaltada": true,
                        "valor": "ana@example.com"
                      },
                      {
                        "resaltada": true,
                        "valor": "TRUE"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "5"
                      },
                      {
                        "resaltada": false,
                        "valor": "eva@example.com"
                      },
                      {
                        "resaltada": false,
                        "valor": "FALSE"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "6"
                      },
                      {
                        "resaltada": true,
                        "valor": "ana@example.com"
                      },
                      {
                        "resaltada": true,
                        "valor": "TRUE"
                      }
                    ]
                  ],
                  "nombre": "LeadsCopy, columnas B y D"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los tres TRUE son los contactos 1, 3 y 5, todos con el correo de Ana. También está marcado el primero, que es el que querrás conservar. La fórmula solo señala: las cinco filas siguen ahí."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Deja LeadsCopy como estaba: pulsa Ctrl+Z (Deshacer) varias veces, hasta que desaparezca la columna repetido."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Marcar correos repetidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes cuatro facturas en una hoja nueva y sospechas que una se anotó dos veces."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro celdas con números de factura. A2 y A4 guardan F-10, A3 guarda F-11 y A5 guarda F-12.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "factura",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A2"
                  },
                  {
                    "resaltada": false,
                    "valor": "F-10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A3"
                  },
                  {
                    "resaltada": false,
                    "valor": "F-11"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A4"
                  },
                  {
                    "resaltada": false,
                    "valor": "F-10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A5"
                  },
                  {
                    "resaltada": false,
                    "valor": "F-12"
                  }
                ]
              ],
              "nombre": "facturas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula escribes en B2 para copiarla hasta B5 y qué da en cada fila?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "fila-duplicada",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la fórmula sin los "
          },
          {
            "type": "inlineCode",
            "value": "$"
          },
          {
            "type": "text",
            "value": ": "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTIF(B2:B6,B2)>1"
          },
          {
            "type": "text",
            "value": ". En la fila 6 pasa a ser "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTIF(B6:B10,B6)>1"
          },
          {
            "type": "text",
            "value": ", que ya no mira los correos de arriba, y da FALSE. El último correo de Ana parecería único."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alguien lee en voz alta los nombres de unas papeletas y tú haces una marca junto a cada nombre. Si uno acaba con más de una marca, está repetido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco contactos con su número (lead_id), su correo (email) y las veces que sale ese correo. El de Ana sale tres veces, en los contactos 1, 3 y 5, resaltados. Los de Luis y Eva salen una vez.",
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
                },
                {
                  "nombre": "veces",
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
                    "valor": "ana@example.com"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "ana@example.com"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": true,
                    "valor": "ana@example.com"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "los contactos de Leads"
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
            "value": "A señalar las filas cuyo correo aparece más de una vez, sin borrar ninguna."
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
            "value": "Vas a escribir a las personas de Leads, la hoja de posibles clientes. Alguna dejó su correo varias veces y recibiría el mismo mensaje repetido. Antes de quitar filas, quieres ver cuáles son."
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
            "value": "Antes de contar, completa la frase «cada fila es…»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si casi todo sale TRUE, quizá elegiste mal la clave."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/get-started/filter-for-unique-values-or-remove-duplicate-values",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
      "analisis-de-datos/excel/tablas-de-excel/expansion-y-redimensionamiento",
      "analisis-de-datos/excel/tablas-de-excel/columna-calculada-y"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. En Sales cada fila es un pedido y su clave es order_id, que no se repite. Un mismo cliente puede comprar varias veces."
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
            "value": "=COUNTIF($A$2:$A$5,A2)>1"
          },
          {
            "type": "text",
            "value": ". Da TRUE en B2 y B4, las dos veces que está F-10, y FALSE en B3 y B5."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "fila duplicada",
      "filas duplicadas"
    ],
    "titulo": "Detectar duplicados"
  },
  "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/espacios-invisibles": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un texto dice «zapato azul», con un espacio 160 en medio. ¿Qué queda si cambias ese espacio por nada, "
          },
          {
            "type": "inlineCode",
            "value": "\"\""
          },
          {
            "type": "text",
            "value": "? ¿Y si lo cambias por un espacio normal, "
          },
          {
            "type": "inlineCode",
            "value": "\" \""
          },
          {
            "type": "text",
            "value": ", y aplicas TRIM?"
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
                "value": "espacio de no separación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (nonbreaking space) es el carácter número 160. Las páginas web lo usan para que dos palabras no queden en líneas distintas. Según la ayuda de Excel, TRIM no lo quita. En una fórmula se obtiene con "
          },
          {
            "type": "inlineCode",
            "value": "CHAR(160)"
          },
          {
            "type": "text",
            "value": ". CHAR (CARACTER) devuelve el carácter que tiene ese número."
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
                        "value": "En A1561 de Scratch escribe la primera fórmula. "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"Ana\"&CHAR(160)"
                      },
                      {
                        "type": "text",
                        "value": " imita el nombre copiado: une Ana con el espacio 160. TRIM intenta limpiarlo y LEN (LARGO) cuenta los caracteres que quedan. Pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1562 escribe la segunda. SUBSTITUTE (SUSTITUIR) recibe el texto, lo que busca, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "CHAR(160)"
                      },
                      {
                        "type": "text",
                        "value": ", y lo que pone en su lugar, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\" \""
                      },
                      {
                        "type": "text",
                        "value": ", un espacio del teclado. Después TRIM quita ese espacio. Pulsa Entrar y vuelve a A1562."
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
              "code": "=LEN(TRIM(\"Ana\"&CHAR(160)))\n=TRIM(SUBSTITUTE(\"Ana\"&CHAR(160),CHAR(160),\" \"))",
              "exampleId": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/espacios-invisibles/1",
              "exampleTitle": "Quitar un espacio de una página web",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/espacios-invisibles/1",
        "resultado": [
          {
            "datos": {
              "code": "4\nAna",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1561 muestra 4 y A1562 muestra Ana. Con A1562 seleccionada, la barra de fórmulas muestra =TRIM(SUBSTITUTE(\"Ana\"&CHAR(160),CHAR(160),\" \")).",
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
                        "ref": "A1561",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1561",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1561
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1562",
                        "selected": true,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1562",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1562
                  }
                ],
                "selection": "A1562",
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
                  "valor": "A1562"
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
                  "valor": "=TRIM(SUBSTITUTE(\"Ana\"&CHAR(160),CHAR(160),\" \"))"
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
                "value": "El 4 delata al intruso: Ana tiene tres letras y TRIM no bastó. La segunda fórmula cambia primero el espacio 160 por uno normal, que TRIM sí quita. Con "
              },
              {
                "type": "inlineCode",
                "value": "=LEN(A1562)"
              },
              {
                "type": "text",
                "value": " obtienes 3. Si el nombre copiado está en una celda, escribe su dirección en lugar de "
              },
              {
                "type": "inlineCode",
                "value": "\"Ana\"&CHAR(160)"
              },
              {
                "type": "text",
                "value": "."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Quitar un espacio de una página web"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A2 guarda el código P1 con un espacio 160 delante y otro detrás. Escribe en B2 la fórmula que lo limpia y di cuánto da LEN antes y después."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "espacio-de-no-separacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el espacio que buscas con la barra espaciadora: "
          },
          {
            "type": "inlineCode",
            "value": "=SUBSTITUTE(\"Ana\"&CHAR(160),\" \",\"\")"
          },
          {
            "type": "text",
            "value": ". Esa fórmula busca el 32, no lo encuentra y devuelve el texto igual, con sus cuatro caracteres. Escribe "
          },
          {
            "type": "inlineCode",
            "value": "CHAR(160)"
          },
          {
            "type": "text",
            "value": " como segundo argumento."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/espacios-invisibles",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La sal y el azúcar se ven iguales en la cuchara; la etiqueta del bote dice cuál es cuál. En Excel, la etiqueta de cada carácter es un número."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El espacio que escribes con el teclado tiene el número 32 y TRIM lo quita de los extremos. El que llega de muchas páginas web, resaltado, tiene el 160 y TRIM lo deja.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "espacio",
                  "resaltada": false
                },
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "TRIM",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "del teclado"
                  },
                  {
                    "resaltada": false,
                    "valor": "32"
                  },
                  {
                    "resaltada": false,
                    "valor": "lo quita"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "de una web"
                  },
                  {
                    "resaltada": true,
                    "valor": "160"
                  },
                  {
                    "resaltada": true,
                    "valor": "lo deja"
                  }
                ]
              ],
              "nombre": "dos espacios que se ven igual"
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
            "value": "En Excel para Mac, CHAR puede numerar los caracteres de otra manera. Si la fórmula no limpia el texto, cambia "
          },
          {
            "type": "inlineCode",
            "value": "CHAR(160)"
          },
          {
            "type": "text",
            "value": " por "
          },
          {
            "type": "inlineCode",
            "value": "UNICHAR(160)"
          },
          {
            "type": "text",
            "value": ". UNICHAR (UNICAR) usa la misma numeración en todos los equipos."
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
            "value": "A encontrar y quitar un espacio que TRIM no elimina."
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
            "value": "Copias una lista de nombres de una página web. Le aplicas TRIM y, aun así, Ana no aparece al buscarla. Ves tres letras, pero LEN cuenta cuatro caracteres."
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
            "value": "Si LEN cuenta más de lo que ves, hay algo invisible."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El orden importa: primero sustituir, después recortar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/trim-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con "
          },
          {
            "type": "inlineCode",
            "value": "\"\""
          },
          {
            "type": "text",
            "value": " queda «zapatoazul», todo junto. Con "
          },
          {
            "type": "inlineCode",
            "value": "\" \""
          },
          {
            "type": "text",
            "value": " queda «zapato azul», porque TRIM conserva un espacio entre palabras."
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
            "value": "=TRIM(SUBSTITUTE(A2,CHAR(160),\" \"))"
          },
          {
            "type": "text",
            "value": " devuelve P1. "
          },
          {
            "type": "inlineCode",
            "value": "=LEN(A2)"
          },
          {
            "type": "text",
            "value": " da 4 y "
          },
          {
            "type": "inlineCode",
            "value": "=LEN(B2)"
          },
          {
            "type": "text",
            "value": " da 2: se fueron los dos espacios."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "espacio de no separación",
      "UNICHAR"
    ],
    "titulo": "Espacios invisibles"
  },
  "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/quitar-duplicados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Repites los pasos, pero marcas email y source. ¿Qué contactos quedan?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los cinco contactos, con el nombre de la persona en lugar de su correo. El correo de Ana está en el 1 y el 5, con Ads, y en el 3, con Referral. El de Luis está en el 2, con Organic, y el de Eva en el 4, con Ads.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lead_id",
                  "resaltada": false
                },
                {
                  "nombre": "correo de",
                  "resaltada": false
                },
                {
                  "nombre": "source",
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
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ads"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "Organic"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "Referral"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ads"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ads"
                  }
                ]
              ],
              "nombre": "los cinco contactos"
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
            "children": [
              {
                "type": "text",
                "value": "Quitar duplicados"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Remove Duplicates) elimina filas repetidas de una tabla o de un rango. Tú marcas qué columnas se comparan. Según la ayuda de Excel, conserva la primera aparición y elimina las demás filas de la tabla, con todas sus columnas, también las que no marcaste. Lo que haya fuera de la tabla no se mueve."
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
                        "value": "Abre LeadsCopy, la copia de Leads que hiciste para marcar los correos repetidos. Si no la tienes, copia la hoja Leads y ponle ese nombre. Haz clic en A2, una celda de la tabla."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Quitar duplicados."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Se abre un cuadro con todas las columnas marcadas. Haz clic en las casillas de lead_id y source (origen) para desmarcarlas, y deja marcada email, la que se compara. Deja marcada también Mis datos tienen encabezados (My data has headers): así la primera fila no cuenta como un contacto."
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
                "id": "excel-quitar-duplicados",
                "nombre": "Excel · Quitar duplicados",
                "plantilla": "\"titulo\" \"seleccion\" \"casilla\" \"lista\" \"botones\""
              },
              "descripcion": "El cuadro Quitar duplicados. En la lista de columnas, resaltada, solo email está marcada. La casilla Mis datos tienen encabezados está marcada y el botón Aceptar, elegido.",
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
                  "valor": "Quitar duplicados"
                },
                {
                  "activa": null,
                  "area": "seleccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Selection buttons",
                  "es": "Botones de selección",
                  "id": "botones-de-seleccion",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Seleccionar todo",
                    "Anular selección"
                  ]
                },
                {
                  "activa": null,
                  "area": "casilla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de la lista de columnas",
                  "elegido": null,
                  "en": "My data has headers",
                  "es": "Mis datos tienen encabezados",
                  "id": "encabezados",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☑ Mis datos tienen encabezados"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro, con una casilla por columna",
                  "elegido": null,
                  "en": "Columns",
                  "es": "Columnas",
                  "id": "columnas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☐ lead_id",
                    "☑ email",
                    "☐ source"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Aceptar",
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
                        "value": "Pulsa Aceptar (OK). Un aviso dice cuántas filas quitó y cuántas quedan. Ciérralo con Aceptar."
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
        "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/quitar-duplicados/1",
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
              "descripcion": "Las columnas A y B de la hoja LeadsCopy después de quitar los repetidos. Quedan tres contactos, el 1 de Ana, el 2 de Luis y el 4 de Eva, en las filas 2 a 4.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "LeadsCopy",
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
                        "value": "lead_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "email"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "ana@example.com"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "luis@example.com"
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
                        "tabla": "banda",
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "eva@example.com"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "A2",
                "tabla": "A1:C4"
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
                  "valor": "1"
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
                  "activa": "LeadsCopy",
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
                    "LeadsCopy",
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
                "value": "Quitó dos filas y quedan tres: los contactos 1, 2 y 4. Del correo de Ana se conserva el contacto 1, que está más arriba. En la columna C, source, el 1 dice Ads (anuncios). El 3 decía Referral (recomendación), y ese dato se fue con su fila."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Deja LeadsCopy como estaba: pulsa Ctrl+Z (Deshacer) y vuelven los cinco contactos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Dejar un contacto por correo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy los pedidos están del más antiguo al más reciente. Quieres quedarte con el primer pedido de cada cliente."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los ocho pedidos con su cliente. C1 está en el 101, el 103 y el 106; C2, en el 102 y el 105; C3, en el 104 y el 108; y C4, en el 107.",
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
              "nombre": "pedidos de Sales"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué columna dejas marcada y qué pedidos quedan?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "quitar-duplicados",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar marcadas las tres columnas. Cada fila tiene su propio lead_id, así que no hay dos iguales y Excel no quita ninguna. Marca solo las columnas que hacen que dos filas sean la misma cosa."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/quitar-duplicados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Repasas un montón de tarjetas de arriba abajo. La primera de cada correo se queda. Si ese correo vuelve a salir, tiras la tarjeta entera, con todo lo que lleva escrito."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Antes hay cinco contactos y el correo de Ana está en el 1, el 3 y el 5. Se quitan el 3 y el 5, resaltados, porque repiten un correo que ya salió. Quedan el 1, el 2 y el 4.",
          "operacion": "quitar los correos repetidos",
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
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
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
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": true,
                    "valor": "ana@example.com"
                  }
                ]
              ],
              "nombre": "antes"
            },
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
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "eva@example.com"
                  }
                ]
              ],
              "nombre": "después"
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
            "value": "Según la ayuda de Excel, se compara lo que se ve en la celda. La misma fecha con dos formatos distintos cuenta como dos valores diferentes."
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
            "value": "A eliminar las filas que repiten un dato y a saber cuál se queda."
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
            "value": "Quieres enviar un solo mensaje a cada persona de Leads, y ana@example.com está tres veces. Necesitas una lista con una fila por correo."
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
            "value": "Marcas poco y se va mucho: revisa qué pierdes en las otras columnas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si prefieres conservar otra fila, ordena antes la tabla para que quede arriba."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/get-started/filter-for-unique-values-or-remove-duplicate-values",
    "requiere": [
      "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quedan el 1, el 2, el 3 y el 4. Solo el 5 repite a la vez un correo y un origen que ya salieron, los del 1."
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
            "value": "Solo customer_id. Quedan el 101 de C1, el 102 de C2, el 104 de C3 y el 107 de C4. Los otros cuatro son compras posteriores de los mismos clientes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Quitar duplicados"
    ],
    "titulo": "Quitar duplicados"
  },
  "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/texto-en-columnas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A7 guarda C2-ES-Store y B7, una nota tuya. ¿Qué le pasa a la nota si separas el código con el Destino que propone Excel? ¿Cómo la salvas sin moverla?"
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
                "value": "Texto en columnas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Text to Columns) abre un asistente, varios cuadros seguidos, que reparte el texto de una columna. Puede cortar por un separador, que es un signo como el guion o la coma, o por posiciones fijas. La primera parte se queda en la misma columna y las demás van a las de su derecha. La ayuda de Excel aconseja tener vacías las de la derecha, porque se escribe encima de lo que haya."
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
                        "value": "En A1551 de Scratch escribe C1-MX-Online y pulsa Entrar. Comprueba que B1551 y C1551 están vacías y vuelve a hacer clic en A1551."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Texto en columnas. En el primer cuadro elige Delimitados (Delimited), porque un signo separa las partes. Pulsa Siguiente (Next)."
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
                "id": "excel-texto-en-columnas",
                "nombre": "Excel · Texto en columnas",
                "plantilla": "\"titulo\" \"tipo\" \"separadores\" \"formato\" \"destino\" \"vista\" \"botones\""
              },
              "descripcion": "El primer cuadro del asistente. De los dos tipos de datos, resaltados, está elegido Delimitados y no De ancho fijo. La vista previa muestra C1-MX-Online en una sola columna. El botón Siguiente está elegido.",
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
                  "valor": "Asistente para convertir texto en columnas"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del paso 1",
                  "elegido": null,
                  "en": "Original data type",
                  "es": "Tipo de los datos originales",
                  "id": "tipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "◉ Delimitados",
                    "○ De ancho fijo"
                  ]
                },
                {
                  "activa": null,
                  "area": "separadores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del paso 2",
                  "elegido": null,
                  "en": "Delimiters",
                  "es": "Separadores",
                  "id": "separadores",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formato",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en el paso 3",
                  "elegido": null,
                  "en": "Column data format",
                  "es": "Formato de los datos en columnas",
                  "id": "formato",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "destino",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del formato, en el paso 3",
                  "elegido": null,
                  "en": "Destination",
                  "es": "Destino",
                  "id": "destino",
                  "prefijo": "Destino:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de los botones",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "C1-MX-Online"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Siguiente >",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Cancelar",
                    "< Atrás",
                    "Siguiente >",
                    "Finalizar"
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
                        "value": "Separadores (Delimiters) trae casillas para la tabulación, el punto y coma, la coma y el espacio. El guion no está: marca Otro (Other), escríbelo en su cuadro y desmarca las demás. La vista previa ya muestra las tres partes."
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
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-texto-en-columnas",
                "nombre": "Excel · Texto en columnas",
                "plantilla": "\"titulo\" \"tipo\" \"separadores\" \"formato\" \"destino\" \"vista\" \"botones\""
              },
              "descripcion": "El segundo cuadro del asistente. En Separadores solo está marcada la casilla Otro, con un guion. La vista previa muestra tres columnas, C1, MX y Online. El botón Siguiente está elegido.",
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
                  "valor": "Asistente para convertir texto en columnas"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del paso 1",
                  "elegido": null,
                  "en": "Original data type",
                  "es": "Tipo de los datos originales",
                  "id": "tipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "separadores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del paso 2",
                  "elegido": null,
                  "en": "Delimiters",
                  "es": "Separadores",
                  "id": "separadores",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☐ Tabulación",
                    "☐ Punto y coma",
                    "☐ Coma",
                    "☐ Espacio",
                    "☑ Otro: -"
                  ]
                },
                {
                  "activa": null,
                  "area": "formato",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en el paso 3",
                  "elegido": null,
                  "en": "Column data format",
                  "es": "Formato de los datos en columnas",
                  "id": "formato",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "destino",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del formato, en el paso 3",
                  "elegido": null,
                  "en": "Destination",
                  "es": "Destino",
                  "id": "destino",
                  "prefijo": "Destino:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de los botones",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "C1",
                    "MX",
                    "Online"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Siguiente >",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Cancelar",
                    "< Atrás",
                    "Siguiente >",
                    "Finalizar"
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
                        "value": "Pulsa Siguiente. En el último cuadro se elige el formato de cada columna: déjalas en General. Destino (Destination) dice en qué celda irá la primera parte. Aquí es la del propio código, pero puedes escribir otra. Pulsa Finalizar (Finish)."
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
                "id": "excel-texto-en-columnas",
                "nombre": "Excel · Texto en columnas",
                "plantilla": "\"titulo\" \"tipo\" \"separadores\" \"formato\" \"destino\" \"vista\" \"botones\""
              },
              "descripcion": "El último cuadro del asistente. El formato de la columna es General y Destino, resaltado, dice $A$1551. La vista previa muestra C1, MX y Online. El botón Finalizar está elegido.",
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
                  "valor": "Asistente para convertir texto en columnas"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del paso 1",
                  "elegido": null,
                  "en": "Original data type",
                  "es": "Tipo de los datos originales",
                  "id": "tipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "separadores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del paso 2",
                  "elegido": null,
                  "en": "Delimiters",
                  "es": "Separadores",
                  "id": "separadores",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formato",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en el paso 3",
                  "elegido": null,
                  "en": "Column data format",
                  "es": "Formato de los datos en columnas",
                  "id": "formato",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "◉ General",
                    "○ Texto",
                    "○ Fecha",
                    "○ No importar columna (saltar)"
                  ]
                },
                {
                  "activa": null,
                  "area": "destino",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del formato, en el paso 3",
                  "elegido": null,
                  "en": "Destination",
                  "es": "Destino",
                  "id": "destino",
                  "prefijo": "Destino:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "$A$1551"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de los botones",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "C1",
                    "MX",
                    "Online"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Finalizar",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Cancelar",
                    "< Atrás",
                    "Siguiente >",
                    "Finalizar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/texto-en-columnas/1",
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
              "descripcion": "Excel en la hoja Scratch. A1551, seleccionada, guarda C1; B1551, MX; y C1551, Online. La barra de fórmulas muestra C1, sin ninguna fórmula.",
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
                        "ref": "A1551",
                        "selected": true,
                        "tabla": null,
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1551",
                        "selected": false,
                        "tabla": null,
                        "value": "MX"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1551",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      }
                    ],
                    "fija": false,
                    "number": 1551
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1552",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1552",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1552",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1552
                  }
                ],
                "selection": "A1551",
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
                  "valor": "A1551"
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
                  "valor": "C1"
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
                "value": "Dos guiones dan tres partes. El código entero ya no está en A1551: lo sustituyó la primera parte, C1. Como no hay fórmulas, nada cambiará si más tarde llega otro código."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Separar un código"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A5 guarda juntos el nombre, el país y el número de un socio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La celda A5 guarda Luis;Spain;0042, tres datos separados por punto y coma.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "texto guardado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A5"
                  },
                  {
                    "resaltada": false,
                    "valor": "Luis;Spain;0042"
                  }
                ]
              ],
              "nombre": "socios"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué separador marcas, qué formato das a cada columna y qué queda en A5, B5 y C5?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "texto-en-columnas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Separar P1-007 y dejar todas las columnas en General. Excel lee la segunda parte como un número y guarda 7. En el último cuadro, haz clic en esa columna de la vista previa y elige Texto (Text): quedará 007."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/texto-en-columnas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tableta de chocolate se parte por sus líneas marcadas. En el código, esas líneas son los guiones."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Antes, la columna A guarda C1-MX-Online. Después de cortar por los guiones, A guarda C1, B guarda MX y C guarda Online.",
          "operacion": "cortar por cada guion",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "A",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C1-MX-Online"
                  }
                ]
              ],
              "nombre": "antes"
            },
            {
              "columnas": [
                {
                  "nombre": "A",
                  "resaltada": false
                },
                {
                  "nombre": "B",
                  "resaltada": false
                },
                {
                  "nombre": "C",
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
                    "valor": "MX"
                  },
                  {
                    "resaltada": true,
                    "valor": "Online"
                  }
                ]
              ],
              "nombre": "después"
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
            "value": "A repartir un texto en varias columnas sin escribir una fórmula."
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
            "value": "Recibes códigos como C1-MX-Online, con el cliente, el país y el canal juntos. Quieres dejar cada parte en su columna. TEXTSPLIT lo hace con una fórmula, pero no está en todas las versiones de Excel."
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
            "value": "Cuenta las partes y deja libres esas columnas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El resultado son datos sueltos: si el código cambia, repites los pasos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/distribute-the-contents-of-a-cell-into-adjacent-columns",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/tipos-de-datos-y-formatos"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "ES se escribe en B7, encima de la nota. Cambia Destino por una celda con sitio a su derecha, como D7. Las partes irán a D7, E7 y F7, y A7 y B7 quedarán igual. Si Excel pregunta si quieres reemplazar datos, cancela y elige otro destino."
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
            "value": "Marcas Punto y coma, que ya tiene su casilla. El nombre y el país pueden quedarse en General. Para el número eliges Texto, porque sus ceros forman parte de él. Quedan Luis, Spain y 0042."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Texto en columnas"
    ],
    "titulo": "Texto en columnas"
  },
  "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/tipos-e-identificadores": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales están las columnas order_id, customer_id, quantity y amount. ¿Cuáles son identificadores?"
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
                "value": "identificador"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un dato que nombra una cosa y la distingue de las demás, aunque solo lleve cifras. Guárdalo como texto si empieza por cero o tiene más de 15 cifras. Como número, Excel quita los ceros de delante y, según su ayuda, cambia por ceros las cifras que siguen a la 15. Uno corto, como el pedido 101, puede quedarse como número."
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
                        "value": "Haz clic en A1581 de Scratch, que está vacía."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Inicio (Home) de la cinta, abre la lista de formatos de número, que ahora dice General, y elige Texto (Text). Está casi al final."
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
              "descripcion": "La cinta con la pestaña Inicio elegida. Debajo, el botón General con su lista abierta y Texto elegido.",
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
                  "elegido": "Inicio",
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
                    "Datos"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "General ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Texto",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "General",
                    "Número",
                    "Moneda",
                    "…",
                    "Texto"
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
                        "value": "Escribe 00123 y pulsa Entrar. Vuelve a hacer clic en A1581."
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
        "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/tipos-e-identificadores/1",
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
              "descripcion": "Excel en la hoja Scratch con A1581 seleccionada. La celda y la barra de fórmulas, resaltadas, muestran 00123, con sus dos ceros delante.",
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
                        "ref": "A1581",
                        "selected": true,
                        "tabla": null,
                        "value": "00123"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1581",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1581
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1582",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1582",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1582
                  }
                ],
                "selection": "A1581",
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
                  "valor": "A1581"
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
                  "valor": "00123"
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
                "value": "La celda guarda los cinco caracteres. Excel puede ponerle un triángulo verde en la esquina para avisar de que hay un número guardado como texto. Aquí es justo lo que quieres, así que déjalo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Conservar ceros iniciales"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vas a anotar tres datos de un socio: su teléfono, 0612345678; su descuento, 15 euros; y su número de socio, 1234567890123456. ¿Cuáles guardas como texto y qué pasaría si no lo hicieras?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "identificador",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir Texto cuando la celda ya muestra 123. Los dos ceros se perdieron al escribir y el formato no los devuelve. Con el formato Texto ya puesto, escribe otra vez 00123."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/tipos-e-identificadores",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un equipo, la camiseta 10 no vale el doble que la 5. El número no mide nada: solo dice quién es cada jugador."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un importe de 300 se puede sumar y lleva el formato General. El pedido 101 no se suma, pero no pierde nada con el formato General. El código 00123, resaltado, no se suma y necesita el formato Texto por sus ceros.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dato",
                  "resaltada": false
                },
                {
                  "nombre": "¿se suma?",
                  "resaltada": false
                },
                {
                  "nombre": "formato",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "importe 300"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "General"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pedido 101"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "General"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "código 00123"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  },
                  {
                    "resaltada": true,
                    "valor": "Texto"
                  }
                ]
              ],
              "nombre": "¿cantidad o código?"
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
            "value": "A distinguir un código de una cantidad y a guardarlo sin perder sus ceros."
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
            "value": "El código de un cliente es 00123. Lo escribes en Excel y la celda muestra 123. Cuando buscas 00123, no aparece."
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
            "value": "Si sumar dos de ellos no dice nada, son nombres, no cantidades."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Primero el formato Texto; después, el código."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-ES/Excel/format-numbers-as-text",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "order_id y customer_id: uno nombra un pedido y el otro, un cliente. Los números de pedido, del 101 al 108, no pierden nada como números. quantity y amount son cantidades, unidades e importe, y sumarlas tiene sentido."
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
            "value": "El teléfono y el número de socio. Como número, el teléfono perdería el 0 de delante. El número de socio tiene 16 cifras: la última pasaría de 6 a 0 y en la barra de fórmulas leerías 1234567890123450. El descuento es una cantidad y se queda como número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "identificador",
      "identificadores"
    ],
    "titulo": "Tipos e identificadores"
  },
  "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/valores-vacios-e-imputacion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alguien rellena el país de Leo con Mexico porque es el más frecuente. ¿Cuántos clientes de Mexico cuentas antes y después? ¿Qué tiene de malo?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los cinco clientes. Ana, Luis y Eva son de Mexico y Marta, de Spain. El país de Leo, resaltado, está vacío.",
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
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un valor vacío no es un cero: es un dato que no tienes. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Imputar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es escribir en su lugar un valor estimado, con una regla que puedas explicar, como la media de los demás. Sirve para seguir calculando, siempre que lo anotes. No sirve para afirmar algo de una persona, como su país. En ese caso usa una etiqueta, como Unknown (desconocido)."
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
                        "value": "Abre Customers y comprueba que C5, el país de Leo, está vacía."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A1571 de Scratch escribe la fórmula y pulsa Entrar. IF (SI) compara C5 con "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"\""
                      },
                      {
                        "type": "text",
                        "value": ", dos comillas sin nada dentro, para saber si está vacía. Si lo está, devuelve el texto Unknown (desconocido). Si no, copia lo que haya en C5."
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
              "code": "=IF(Customers!C5=\"\",\"Unknown\",Customers!C5)",
              "exampleId": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/valores-vacios-e-imputacion/1",
              "exampleTitle": "Etiquetar país faltante",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/valores-vacios-e-imputacion/1",
        "resultado": [
          {
            "datos": {
              "code": "Unknown",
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
              "descripcion": "En Scratch, con A1571 seleccionada, la celda muestra Unknown y la barra de fórmulas muestra =IF(Customers!C5=\"\",\"Unknown\",Customers!C5).",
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
                        "ref": "A1571",
                        "selected": true,
                        "tabla": null,
                        "value": "Unknown"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1571",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1571
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1572",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1572",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1572
                  }
                ],
                "selection": "A1571",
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
                  "valor": "A1571"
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
                  "valor": "=IF(Customers!C5=\"\",\"Unknown\",Customers!C5)"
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
                "value": "C5 está vacía, así que sale la etiqueta. No se ha estimado nada: solo se dice que el país no se conoce. El dato original no cambia. Si un día alguien escribe Spain en C5, A1571 mostrará Spain."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Etiquetar país faltante"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un jugador faltó a una de cuatro partidas. Te piden rellenar sus puntos, B3, con la media de las demás."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "B2 guarda 8, B4 guarda 6 y B5 guarda 13. B3, resaltada, está vacía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "puntos",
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
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "B3"
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B4"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B5"
                  },
                  {
                    "resaltada": false,
                    "valor": "13"
                  }
                ]
              ],
              "nombre": "puntos en cuatro partidas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué valor escribes y cómo evitas que parezca un resultado real?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "imputacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir 0 donde falta una cantidad. En las ventas de los tres días, con el martes vacío, AVERAGE da 15, la media de los dos días que conoces. Con un 0 da 10, como si el martes no se hubiera vendido nada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/valores-vacios-e-imputacion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un álbum falta un cromo. Puedes escribir «falta» en su hueco. También puedes dibujar cómo crees que era, si al lado pones que es un dibujo tuyo. Lo que no vale es hacerlo pasar por el original."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las ventas de tres días. Antes, el lunes tiene 10, el martes está vacío y el miércoles tiene 20. Después, el martes tiene 15, la media de 10 y 20, y una nota que dice estimado.",
          "operacion": "imputar la media de los otros dos días",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "ventas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "martes"
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "miércoles"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ]
              ],
              "nombre": "antes"
            },
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "ventas",
                  "resaltada": false
                },
                {
                  "nombre": "nota",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "martes"
                  },
                  {
                    "resaltada": true,
                    "valor": "15"
                  },
                  {
                    "resaltada": true,
                    "valor": "estimado"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "miércoles"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ]
              ],
              "nombre": "después"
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
            "value": "A decidir qué hacer con un dato que falta y a dejar claro que no lo tenías."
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
            "value": "En Customers falta el país de Leo. En un informe por país, esa casilla en blanco puede parecer un descuido tuyo. Quieres que se lea que el dato no se conoce."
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
            "value": "Un cero dice «ninguno»; un hueco no dice por qué está vacío."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quien lea tu hoja debe poder separar lo que mediste de lo que calculaste."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://csrc.nist.gov/glossary/term/imputation",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres antes y cuatro después. Elegir el más frecuente es una regla, pero aquí afirma algo de Leo que nadie comprobó."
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
            "value": "En una celda libre, "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGE(B2:B5)"
          },
          {
            "type": "text",
            "value": " ignora la celda vacía y da 9: los tres valores suman 27, y 27 entre 3 es 9. Escribe 9 en B3 y, en C3, algo como «estimado: media de las otras tres». Así nadie creerá que jugó esa partida."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "imputar",
      "imputación"
    ],
    "titulo": "Valores vacíos e imputación"
  }
};
