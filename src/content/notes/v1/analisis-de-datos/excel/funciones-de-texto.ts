// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/funciones-de-texto/concat-y-textjoin": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Customers, C4 contiene Spain (España) y C5 está vacía. ¿Qué cambiaría al pasar de TRUE a FALSE en "
          },
          {
            "type": "inlineCode",
            "value": "=TEXTJOIN(\"-\",TRUE,Customers!C4:C5)"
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
            "value": "CONCAT une sus argumentos en orden. TEXTJOIN (UNIRCADENAS) comienza por el delimitador, el texto que intercala entre valores. Su segundo argumento es TRUE para omitir las celdas vacías o FALSE para conservar sus lugares. Después se indican los textos o rangos."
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
                        "value": "En Customers busca el código «C1» en la celda A2 y el nombre Ana en B2. En B3 y B4 están Luis y Marta."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A571 y A572 de Scratch escribe una fórmula por celda. Con CONCAT coloca un guion entre las referencias. Con TEXTJOIN escribe una coma y un espacio entre comillas, luego TRUE y el rango de nombres. Pulsa Entrar tras cada línea y selecciona A572."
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
              "code": "=CONCAT(Customers!A2,\"-\",Customers!B2)\n=TEXTJOIN(\", \",TRUE,Customers!B2:B4)",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/concat-y-textjoin/1",
              "exampleTitle": "Preparar una etiqueta y una lista de clientes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/concat-y-textjoin/1",
        "resultado": [
          {
            "datos": {
              "code": "C1-Ana\nAna, Luis, Marta",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A571 muestra C1-Ana y A572 muestra Ana, Luis, Marta. Con A572 seleccionada, la barra de fórmulas muestra =TEXTJOIN(\", \",TRUE,Customers!B2:B4).",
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
                        "ref": "A571",
                        "selected": false,
                        "tabla": null,
                        "value": "C1-Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B571",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 571
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A572",
                        "selected": true,
                        "tabla": null,
                        "value": "Ana, Luis, Marta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B572",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 572
                  }
                ],
                "selection": "A572",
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
                  "valor": "A572"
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
                  "valor": "=TEXTJOIN(\", \",TRUE,Customers!B2:B4)"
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
                "value": "La primera etiqueta incluye el guion pedido entre C1 y Ana. La lista de tres nombres tiene dos separaciones, una después de Ana y otra después de Luis. La web usa A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Preparar una etiqueta y una lista de clientes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Crea una lista con Luis, Marta y Leo, en B3:B5 de Customers. Usa una coma y un espacio entre los nombres y omite celdas vacías."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "union-texto",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=CONCAT(Customers!A2,Customers!B2)"
          },
          {
            "type": "text",
            "value": " devuelve C1Ana. Si hace falta un guion, inclúyelo entre los dos argumentos como texto entre comillas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/concat-y-textjoin",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que ordenas tarjetas. Puedes insertar un guion entre dos tarjetas o acordar una misma separación para toda la lista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las columnas de código (customer_id) y nombre (name) contienen C1 y Ana en la primera fila resaltada. Siguen Luis, Marta y Leo. En país (country), Marta tiene Spain, España, y Leo tiene la celda vacía.",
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
                },
                {
                  "nombre": "country",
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
                  },
                  {
                    "resaltada": true,
                    "valor": "Mexico"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "Spain"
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
                  },
                  {
                    "resaltada": false,
                    "valor": ""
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
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A reunir varios textos con un separador fijo o con signos elegidos uno a uno."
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
            "value": "Imprime una etiqueta que contenga el código y el nombre de Ana. Después redacta la lista de invitados con una coma y un espacio entre dos nombres."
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
            "value": "Usa un delimitador común para listas. Especifica cada signo cuando las separaciones son distintas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/textjoin-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con TRUE se ve Spain. Con FALSE se ve Spain- porque el segundo lugar vacío conserva su separador."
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
            "value": "=TEXTJOIN(\", \",TRUE,Customers!B3:B5)"
          },
          {
            "type": "text",
            "value": " devuelve Luis, Marta, Leo. Las tres celdas están llenas, así que aparecen los tres nombres."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "CONCAT",
      "TEXTJOIN",
      "UNIRCADENAS",
      "delimitador"
    ],
    "titulo": "CONCAT y TEXTJOIN"
  },
  "analisis-de-datos/excel/funciones-de-texto/definicion": {
    "anticipa": [
      "funcion-mayusculas"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin modificar el libro, imagina que B2 contiene «Marta». ¿Qué cambiaría en la etiqueta?"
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
                "value": "carácter"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una unidad de texto, como una letra, un dígito o un espacio. Una serie de caracteres forma una cadena de texto. Una función de texto trabaja con esa cadena. Por ejemplo, UPPER (MAYUSC) devuelve una copia en mayúsculas."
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
                        "value": "En Customers, la hoja de clientes, busca el nombre Ana en B2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la hoja de práctica Scratch, escribe en A501 la función y la referencia de ese nombre entre paréntesis. Pulsa Entrar y selecciona A501."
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
              "code": "=UPPER(Customers!B2)",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/definicion/1",
              "exampleTitle": "Preparar el nombre de una etiqueta",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "ANA",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A501 muestra ANA. Con A501 seleccionada, la barra de fórmulas muestra =UPPER(Customers!B2).",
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
                        "ref": "A501",
                        "selected": true,
                        "tabla": null,
                        "value": "ANA"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B501",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 501
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A502",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B502",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 502
                  }
                ],
                "selection": "A501",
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
                  "valor": "A501"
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
                  "valor": "=UPPER(Customers!B2)"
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
                "value": "La primera letra de Ana ya era mayúscula. La función convierte la n y la a finales. B2 conserva Ana y la etiqueta muestra ANA."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Preparar el nombre de una etiqueta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Luis está en B3 de Customers. Prepara su etiqueta. Sin cambiar B3, propón otra escritura de Luis que conservaría la misma impresión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funciones-de-texto",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=UPPER(\"B2\")"
          },
          {
            "type": "text",
            "value": " muestra B2. Las comillas indican que quieres transformar esos dos caracteres. Para leer una celda usa su referencia sin comillas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos tarjetas. En la primera lees el nombre que te dieron. En la otra imprimes ese mismo nombre con letras mayúsculas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ana pasa a ANA en la fila resaltada. Luis y Marta se imprimen como LUIS y MARTA sin tocar la primera columna.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "impresión",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "ANA"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "LUIS"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": false,
                    "valor": "MARTA"
                  }
                ]
              ],
              "nombre": "etiquetas"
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
            "value": "En la web, la primera fórmula se prueba en A1 de Scratch. Si hay más, se colocan en A11 y A21. Las celdas de los pasos sirven para guardar los ejemplos de este grupo en Excel."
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
            "value": "A transformar un texto sin perder el original."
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
            "value": "Quieres imprimir los nombres de tus clientes en mayúsculas y mantener la escritura habitual para saludarlos por correo."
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
            "value": "Conserva el original en una celda y prepara cada versión a partir de su dirección."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/upper-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mostraría MARTA. La referencia toma el nuevo contenido cada vez que se calcula."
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
            "value": "=UPPER(Customers!B3)"
          },
          {
            "type": "text",
            "value": " da LUIS. Si escribieras luis se imprimiría también LUIS porque solo cambian las mayúsculas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "función de texto",
      "funciones de texto",
      "cadena de texto"
    ],
    "titulo": "Funciones de texto"
  },
  "analisis-de-datos/excel/funciones-de-texto/exact": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si vuelves a usar ABC en ambos lados y añades un espacio al final del segundo texto, ¿coinciden?"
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
            "value": "EXACT (IGUAL) devuelve TRUE cuando los dos textos coinciden carácter por carácter, incluidas las mayúsculas. Una diferencia en el color o el tamaño de la letra no cambia el texto."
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
                        "value": "En A581 de Scratch escribe EXACT con dos textos entre comillas. En el primero usa ABC en mayúsculas y en el segundo abc en minúsculas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y selecciona A581."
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
              "code": "=EXACT(\"ABC\",\"abc\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/exact/1",
              "exampleTitle": "Verificar dos códigos letra a letra",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/exact/1",
        "resultado": [
          {
            "datos": {
              "code": "FALSE",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A581 muestra FALSE. Con A581 seleccionada, la barra de fórmulas muestra =EXACT(\"ABC\",\"abc\").",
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
                        "ref": "A581",
                        "selected": true,
                        "tabla": null,
                        "value": "FALSE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B581",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 581
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A582",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B582",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 582
                  }
                ],
                "selection": "A581",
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
                  "valor": "A581"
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
                  "valor": "=EXACT(\"ABC\",\"abc\")"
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
                "value": "Las tres letras tienen distinta forma en mayúsculas y en minúsculas. La primera diferencia ya basta para obtener FALSE."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Verificar dos códigos letra a letra"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes dos códigos, C01 y C1. Escribe una prueba para decidir si son idénticos. ¿Qué diferencia hay?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-exact",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=\"ABC\"=\"abc\""
          },
          {
            "type": "text",
            "value": " devuelve TRUE. La comparación con el signo igual acepta ese cambio de mayúsculas. Usa EXACT si el catálogo exige la misma escritura."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/exact",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Compara dos tiras de letras, posición por posición. Una sola diferencia basta para rechazar la copia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La copia resaltada usa letras minúsculas. La última tiene un espacio adicional. Solo la primera reproduce los tres caracteres.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "original",
                  "resaltada": false
                },
                {
                  "nombre": "copia",
                  "resaltada": false
                },
                {
                  "nombre": "¿idénticos?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ABC"
                  },
                  {
                    "resaltada": false,
                    "valor": "ABC"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "ABC"
                  },
                  {
                    "resaltada": true,
                    "valor": "abc"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ABC"
                  },
                  {
                    "resaltada": false,
                    "valor": "AB C"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "copias"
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
            "value": "A detectar diferencias de mayúsculas, espacios y otros caracteres."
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
            "value": "En el catálogo, ABC y abc identifican productos distintos. Necesitas comprobar si un código se copió respetando la escritura original."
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
            "value": "Comprueba los caracteres que forman el código antes de dar por buena la copia."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/exact-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. "
          },
          {
            "type": "inlineCode",
            "value": "=EXACT(\"ABC\",\"ABC \")"
          },
          {
            "type": "text",
            "value": " da FALSE porque el segundo texto tiene un cuarto carácter."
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
            "value": "=EXACT(\"C01\",\"C1\")"
          },
          {
            "type": "text",
            "value": " devuelve FALSE. El cero ocupa la segunda posición del primero y falta en el segundo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "EXACT",
      "función IGUAL"
    ],
    "titulo": "EXACT"
  },
  "analisis-de-datos/excel/funciones-de-texto/find-y-search": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el primer caso devuelve 4, ¿cuántas letras le pides a LEFT para extraer únicamente el nombre?"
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
            "value": "FIND (ENCONTRAR) y SEARCH (HALLAR) buscan un fragmento o subcadena en otro texto. Devuelven la posición inicial de la primera coincidencia contada desde 1. FIND distingue mayúsculas y minúsculas. SEARCH acepta ambas."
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
              "descripcion": "En Leads, las direcciones de correo (email) de los dos primeros contactos (lead_id) son ana@example.com y luis@example.com. Se resalta la primera. La segunda empieza por luis en minúsculas, que para SEARCH equivale a LUIS.",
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
                        "resaltada": true,
                        "valor": "1"
                      },
                      {
                        "resaltada": true,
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
                    ]
                  ],
                  "nombre": "Leads"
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
                        "value": "En Leads, la hoja de contactos, lee ana@example.com en B2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe las fórmulas en A561 y A562 de Scratch. El primer argumento es lo que buscas, la arroba o las letras ANA. El segundo es la celda donde buscar. Pulsa Entrar después de cada línea y selecciona A562."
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
              "code": "=FIND(\"@\",Leads!B2)\n=SEARCH(\"ANA\",Leads!B2)",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/find-y-search/1",
              "exampleTitle": "Localizar una parte del correo",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/find-y-search/1",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A561 muestra 4 y A562 muestra 1. Con A562 seleccionada, la barra de fórmulas muestra =SEARCH(\"ANA\",Leads!B2).",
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
                        "ref": "A561",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B561",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 561
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A562",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B562",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 562
                  }
                ],
                "selection": "A562",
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
                  "valor": "A562"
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
                  "valor": "=SEARCH(\"ANA\",Leads!B2)"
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
                "value": "Hay tres letras antes de la arroba, por eso FIND da 4. SEARCH reconoce ANA al comienzo de ana@example.com y devuelve 1. La web muestra los resultados en A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Localizar una parte del correo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En B3 de Leads aparece luis@example.com. Localiza la arroba y después LUIS sin distinguir mayúsculas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "posicion-texto",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=FIND(\"ANA\",Leads!B2)"
          },
          {
            "type": "text",
            "value": " da "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": " porque el correo empieza en minúsculas. Usa SEARCH si te sirve cualquiera de las dos escrituras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/find-y-search",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pon un número debajo de cada carácter. Si buscas un grupo de letras, anota dónde empieza la primera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En ana@example.com las letras ana empiezan en la posición 1 y la arroba resaltada ocupa la cuarta posición.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "letra",
                  "resaltada": false
                },
                {
                  "nombre": "posición",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "a"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "n"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "a"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "@"
                  },
                  {
                    "resaltada": true,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "principio del correo"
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
            "value": "A localizar la posición de un fragmento de texto con o sin distinguir mayúsculas."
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
            "value": "Necesitas separar la parte de una dirección de correo situada antes de la arroba. Su longitud cambia según quién la escribió."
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
            "value": "La posición del primer carácter encontrado también te dice cuántos hay antes. Basta restar uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/search-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres. "
          },
          {
            "type": "inlineCode",
            "value": "=LEFT(Leads!B2,FIND(\"@\",Leads!B2)-1)"
          },
          {
            "type": "text",
            "value": " resta una posición para dejar fuera la arroba y devuelve ana."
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
            "value": "=FIND(\"@\",Leads!B3)"
          },
          {
            "type": "text",
            "value": " da 5 por las cuatro letras previas. "
          },
          {
            "type": "inlineCode",
            "value": "=SEARCH(\"LUIS\",Leads!B3)"
          },
          {
            "type": "text",
            "value": " da 1 porque el nombre empieza en el primer lugar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "FIND",
      "ENCONTRAR",
      "SEARCH",
      "HALLAR",
      "subcadena"
    ],
    "titulo": "FIND y SEARCH"
  },
  "analisis-de-datos/excel/funciones-de-texto/left-right-y-mid": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué sucede con los ceros si cambias el código de la segunda fórmula a P007?"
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
            "value": "LEFT (IZQUIERDA) toma caracteres desde el comienzo. RIGHT (DERECHA) toma los últimos. Ambas reciben el texto y cuántos caracteres quieres. MID (EXTRAE) recibe el texto, la posición inicial contada desde 1 y la cantidad."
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
                        "value": "En A521, A522 y A523 de Scratch escribe una fórmula en cada celda. La primera pide un carácter por la izquierda. La segunda pide tres por la derecha. La tercera comienza en la posición 2 y lee dos caracteres."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar tras cada fórmula y vuelve a seleccionar A523."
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
              "code": "=LEFT(\"P123\",1)\n=RIGHT(\"P123\",3)\n=MID(\"P123\",2,2)",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/left-right-y-mid/1",
              "exampleTitle": "Leer un código por partes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/left-right-y-mid/1",
        "resultado": [
          {
            "datos": {
              "code": "P\n123\n12",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A521 muestra P, A522 muestra 123 y A523 muestra 12. Con A523 seleccionada, la barra de fórmulas muestra =MID(\"P123\",2,2).",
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
                        "ref": "A521",
                        "selected": false,
                        "tabla": null,
                        "value": "P"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B521",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 521
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A522",
                        "selected": false,
                        "tabla": null,
                        "texto": true,
                        "value": "123"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B522",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 522
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A523",
                        "selected": true,
                        "tabla": null,
                        "texto": true,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B523",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 523
                  }
                ],
                "selection": "A523",
                "tabla": null,
                "texto": [
                  "A522",
                  "A523"
                ]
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
                  "valor": "A523"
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
                  "valor": "=MID(\"P123\",2,2)"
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
                "value": "Del código P123 salen la letra P, el texto 123 y el texto 12. La tercera fórmula se detiene antes de la última cifra. En la web aparecen en A1, A11 y A21."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer un código por partes"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La zona MX ocupa las dos primeras posiciones. Tras un guion van las tres cifras de la serie 425.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "zona",
                  "resaltada": false
                },
                {
                  "nombre": "signo",
                  "resaltada": false
                },
                {
                  "nombre": "serie",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "MX"
                  },
                  {
                    "resaltada": false,
                    "valor": "-"
                  },
                  {
                    "resaltada": false,
                    "valor": "425"
                  }
                ]
              ],
              "nombre": "código de almacén"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En MX-425, extrae las dos letras y las tres cifras sin el guion."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "extraer-caracteres",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=MID(\"P123\",0,2)"
          },
          {
            "type": "text",
            "value": " da "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": " (error de valor). La posición 0 no existe. Empieza en 1 para incluir la P."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/left-right-y-mid",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe una posición sobre cada carácter. Si quieres dos caracteres empezando en el segundo, toma el segundo y el tercero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la fila resaltada, P ocupa el lugar 1. Las cifras 1, 2 y 3 ocupan los lugares 2, 3 y 4 respectivamente.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "posición",
                  "resaltada": false
                },
                {
                  "nombre": "1",
                  "resaltada": false
                },
                {
                  "nombre": "2",
                  "resaltada": false
                },
                {
                  "nombre": "3",
                  "resaltada": false
                },
                {
                  "nombre": "4",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "carácter"
                  },
                  {
                    "resaltada": true,
                    "valor": "P"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "código P123"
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
            "value": "A extraer caracteres de un lugar conocido de un código."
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
            "value": "En la etiqueta P123 la primera letra indica el tipo de artículo y las cifras identifican el producto. Necesitas consultar ambas partes por separado."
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
            "value": "Decide desde qué extremo contar. Si ya sabes dónde empieza el fragmento, indica la posición y la longitud."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/mid-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=RIGHT(\"P007\",3)"
          },
          {
            "type": "text",
            "value": " conserva 007. El resultado es texto y se guardan los tres caracteres."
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
            "value": "=LEFT(\"MX-425\",2)"
          },
          {
            "type": "text",
            "value": " da MX. "
          },
          {
            "type": "inlineCode",
            "value": "=MID(\"MX-425\",4,3)"
          },
          {
            "type": "text",
            "value": " da 425 porque la cuarta posición queda justo después del guion."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "LEFT",
      "IZQUIERDA",
      "RIGHT",
      "DERECHA",
      "MID",
      "EXTRAE"
    ],
    "titulo": "LEFT, RIGHT y MID"
  },
  "analisis-de-datos/excel/funciones-de-texto/len": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si añades un espacio al final de C001 dentro de las comillas, ¿seguirá pasando la prueba de cuatro caracteres?"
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
            "value": "LEN (LARGO) devuelve el número de caracteres de un texto. Incluye los espacios al principio, entre palabras y al final. Las comillas que rodean el texto en la fórmula sirven para escribirlo y quedan fuera de la cuenta."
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
                        "value": "Escribe la fórmula en A531 de Scratch con el código C001 entre comillas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y vuelve a seleccionar A531. Compara el número que aparece con las posiciones de la tabla."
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
              "code": "=LEN(\"C001\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/len/1",
              "exampleTitle": "Revisar la longitud de un código",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/len/1",
        "resultado": [
          {
            "datos": {
              "code": "4",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A531 muestra 4. Con A531 seleccionada, la barra de fórmulas muestra =LEN(\"C001\").",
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
                        "ref": "A531",
                        "selected": true,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B531",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 531
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A532",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B532",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 532
                  }
                ],
                "selection": "A531",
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
                  "valor": "A531"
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
                  "valor": "=LEN(\"C001\")"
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
                "value": "Hay una letra, dos ceros y un uno. Son cuatro caracteres, aunque solo aparezcan tres signos distintos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Revisar la longitud de un código"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El código A-12 debe tener cuatro caracteres. ¿Cómo obtienes una respuesta lógica sobre su longitud?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-len",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=LEN(001)"
          },
          {
            "type": "text",
            "value": " devuelve 1. Sin comillas, Excel recibe el número uno y pierde los ceros iniciales. Usa "
          },
          {
            "type": "inlineCode",
            "value": "=LEN(\"001\")"
          },
          {
            "type": "text",
            "value": " para contar las tres cifras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/len",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Reparte los caracteres en casillas. Un espacio también necesita una casilla, aunque no veas tinta en ella."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cada cero ocupa su propio lugar. La cifra 1 ocupa la última casilla, resaltada, así que la longitud de C001 es cuatro.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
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
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "C"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "código C001"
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
            "value": "A contar todos los caracteres de una etiqueta, incluidos los espacios."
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
            "value": "Solo se aceptan códigos de cuatro caracteres. Dos parecen iguales en pantalla, pero uno lleva un espacio al final."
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
            "value": "Cuando una longitud sorprenda, busca huecos y ceros que puedan haberse perdido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/len-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. "
          },
          {
            "type": "inlineCode",
            "value": "=LEN(\"C001 \")"
          },
          {
            "type": "text",
            "value": " devuelve 5 porque el espacio se suma a los cuatro caracteres originales."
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
            "value": "=LEN(\"A-12\")=4"
          },
          {
            "type": "text",
            "value": " devuelve TRUE. El guion ocupa el segundo lugar y las dos cifras llevan el total a cuatro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "LEN",
      "LARGO",
      "longitud de texto"
    ],
    "titulo": "LEN"
  },
  "analisis-de-datos/excel/funciones-de-texto/substitute-y-replace": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si se aplica la primera fórmula a C-00-1, ¿qué queda?"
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
            "value": "SUBSTITUTE (SUSTITUIR) recibe el texto, qué buscar y con qué sustituirlo. Si se omite el cuarto argumento, cambia todas las apariciones. Si se incluye, su número indica qué aparición cambiar. REPLACE (REEMPLAZAR) recibe el texto, la posición inicial, cuántos caracteres quitar y el texto nuevo."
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
                        "value": "En A551 de Scratch escribe el código entre comillas, seguido del guion entre comillas. Para eliminar el guion usa texto vacío como tercer argumento."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y selecciona A551 para revisar el código."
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
              "code": "=SUBSTITUTE(\"C-001\",\"-\",\"\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/substitute-y-replace/1",
              "exampleTitle": "Eliminar un guion de un código",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/substitute-y-replace/1",
        "resultado": [
          {
            "datos": {
              "code": "C001",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A551 muestra C001. Con A551 seleccionada, la barra de fórmulas muestra =SUBSTITUTE(\"C-001\",\"-\",\"\").",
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
                        "ref": "A551",
                        "selected": true,
                        "tabla": null,
                        "value": "C001"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B551",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 551
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A552",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B552",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 552
                  }
                ],
                "selection": "A551",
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
                  "valor": "A551"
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
                  "valor": "=SUBSTITUTE(\"C-001\",\"-\",\"\")"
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
                "value": "La única coincidencia es el guion. Al sustituirlo por texto vacío, la C queda unida a 001 y se conservan ambos ceros."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Eliminar un guion de un código"
      },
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
                        "value": "En A555 de Scratch escribe REPLACE con OLD001 como texto inicial. OLD significa antiguo. El 1 marca el comienzo y el 3 indica cuántas letras se quitan."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Usa NEW, que significa nuevo, como sustituto. Pulsa Entrar y selecciona A555."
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
              "code": "=REPLACE(\"OLD001\",1,3,\"NEW\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/substitute-y-replace/2",
              "exampleTitle": "Renovar un prefijo",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/substitute-y-replace/2",
        "resultado": [
          {
            "datos": {
              "code": "NEW001",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A555 muestra NEW001. Con A555 seleccionada, la barra de fórmulas muestra =REPLACE(\"OLD001\",1,3,\"NEW\").",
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
                        "ref": "A555",
                        "selected": true,
                        "tabla": null,
                        "value": "NEW001"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B555",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 555
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A556",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B556",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 556
                  }
                ],
                "selection": "A555",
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
                  "valor": "A555"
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
                  "valor": "=REPLACE(\"OLD001\",1,3,\"NEW\")"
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
                "value": "La función cambia los tres primeros lugares por NEW. Los últimos tres conservan el texto 001."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Renovar un prefijo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el código A1A2A cambia únicamente la segunda A por X. ¿Cómo conservas las otras dos?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "sustituir-texto",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=REPLACE(\"OLD001\",1,4,\"NEW\")"
          },
          {
            "type": "text",
            "value": " produce NEW01. Se ha borrado también el primer cero. Cambia solo las tres letras del prefijo, la parte inicial del código."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/substitute-y-replace",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al corregir una etiqueta puedes señalar un signo concreto o pedir que se cambien las tres primeras casillas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la primera fila, resaltada, se quita el guion. En la segunda se cambia el prefijo OLD, antiguo, por NEW, nuevo, y se mantienen los ceros.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "inicio",
                  "resaltada": false
                },
                {
                  "nombre": "qué cambiar",
                  "resaltada": false
                },
                {
                  "nombre": "final",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "C-001"
                  },
                  {
                    "resaltada": true,
                    "valor": "el guion"
                  },
                  {
                    "resaltada": true,
                    "valor": "C001"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "OLD001"
                  },
                  {
                    "resaltada": false,
                    "valor": "lugares 1 a 3"
                  },
                  {
                    "resaltada": false,
                    "valor": "NEW001"
                  }
                ]
              ],
              "nombre": "dos instrucciones"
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
            "value": "A cambiar una parte del texto por su contenido o por su posición."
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
            "value": "Un proveedor separa las letras y las cifras de sus códigos con un guion. Otro cambia las tres letras iniciales sin avisar cuáles pondrá. Necesitas atender ambos casos."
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
            "value": "Busca por contenido si el signo se mueve. Cuenta lugares si lo que se mantiene es la posición."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/substitute-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "C001. Al omitir el número de aparición se reemplazan los dos guiones."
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
            "value": "=SUBSTITUTE(\"A1A2A\",\"A\",\"X\",2)"
          },
          {
            "type": "text",
            "value": " da A1X2A. El último argumento elige la segunda aparición de A, que está en la tercera posición del texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUBSTITUTE",
      "SUSTITUIR",
      "REPLACE",
      "REEMPLAZAR",
      "prefijo"
    ],
    "titulo": "SUBSTITUTE y REPLACE"
  },
  "analisis-de-datos/excel/funciones-de-texto/textbefore-y-textafter": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": {
          "descripcion": "Los segmentos AB, 12 y XY se separan con guiones. El primer guion queda después de AB y el último justo antes de XY.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "parte 1",
                  "resaltada": false
                },
                {
                  "nombre": "parte 2",
                  "resaltada": false
                },
                {
                  "nombre": "parte 3",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "AB"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "XY"
                  }
                ]
              ],
              "nombre": "código por segmentos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si usas el primer guion de AB-12-XY como delimitador, ¿qué parte obtienes con TEXTAFTER?"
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
            "value": "TEXTBEFORE (TEXTOANTES) devuelve el texto anterior al delimitador. TEXTAFTER (TEXTODESPUES) devuelve el posterior. Por defecto usan la primera aparición y excluyen el signo. Un tercer argumento como -1 permite elegir la última."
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
                        "value": "Localiza en Leads el correo ana@example.com de B2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe en A591 y A592 de Scratch una fórmula por celda. En ambas coloca primero la referencia y luego la arroba entre comillas. Pulsa Entrar tras cada fórmula y selecciona A592."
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
              "code": "=TEXTBEFORE(Leads!B2,\"@\")\n=TEXTAFTER(Leads!B2,\"@\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/textbefore-y-textafter/1",
              "exampleTitle": "Separar un correo por la arroba",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/textbefore-y-textafter/1",
        "resultado": [
          {
            "datos": {
              "code": "ana\nexample.com",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A591 muestra ana y A592 muestra example.com. Con A592 seleccionada, la barra de fórmulas muestra =TEXTAFTER(Leads!B2,\"@\").",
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
                        "ref": "A591",
                        "selected": false,
                        "tabla": null,
                        "value": "ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B591",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 591
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A592",
                        "selected": true,
                        "tabla": null,
                        "value": "example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B592",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 592
                  }
                ],
                "selection": "A592",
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
                  "valor": "A592"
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
                  "valor": "=TEXTAFTER(Leads!B2,\"@\")"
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
                "value": "La primera fórmula devuelve las tres letras anteriores a la arroba. La segunda conserva todo lo posterior, incluido el punto de example.com. La web usa A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Separar un correo por la arroba"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Extrae la parte anterior al primer guion y la posterior al último de AB-12-XY."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "separar-texto",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=TEXTAFTER(\"C1\",\"-\")"
          },
          {
            "type": "text",
            "value": " da "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": " porque no existe el guion buscado. Revisa el signo o usa IFNA para avisar de la ausencia."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/textbefore-y-textafter",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que cortas la dirección por la arroba y retiras ese signo. Quedan dos fragmentos útiles."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los nombres ana y luis tienen distinta longitud. En el primer correo resaltado, el fragmento a la izquierda es ana y a la derecha queda example.com.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "antes",
                  "resaltada": false
                },
                {
                  "nombre": "signo",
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
                    "resaltada": true,
                    "valor": "ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "@"
                  },
                  {
                    "resaltada": true,
                    "valor": "example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "@"
                  },
                  {
                    "resaltada": false,
                    "valor": "example.com"
                  }
                ]
              ],
              "nombre": "direcciones"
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
            "value": "Estas funciones están disponibles en Microsoft 365 y Excel 2024. En versiones anteriores, "
          },
          {
            "type": "inlineCode",
            "value": "=LEFT(Leads!B2,FIND(\"@\",Leads!B2)-1)"
          },
          {
            "type": "text",
            "value": " toma lo anterior a la arroba. Para el resto usa "
          },
          {
            "type": "inlineCode",
            "value": "=MID(Leads!B2,FIND(\"@\",Leads!B2)+1,LEN(Leads!B2))"
          },
          {
            "type": "text",
            "value": ". Empieza después del signo y lee hasta el final."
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
            "value": "A extraer el texto situado a un lado de un delimitador."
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
            "value": "En una lista de contactos, el nombre anterior a la arroba tiene longitudes distintas. Quieres reunir las partes de la derecha para ver cuáles se repiten."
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
            "value": "Cuando conoces el signo que divide el texto, evita contar letras a mano."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/textbefore-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "12-XY. Solo se quita lo que llega hasta el primer guion. El segundo permanece dentro del resultado."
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
            "value": "=TEXTBEFORE(\"AB-12-XY\",\"-\")"
          },
          {
            "type": "text",
            "value": " da AB porque empieza por la izquierda. "
          },
          {
            "type": "inlineCode",
            "value": "=TEXTAFTER(\"AB-12-XY\",\"-\",-1)"
          },
          {
            "type": "text",
            "value": " devuelve XY al tomar la última aparición."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TEXTBEFORE",
      "TEXTOANTES",
      "TEXTAFTER",
      "TEXTODESPUES"
    ],
    "titulo": "TEXTBEFORE y TEXTAFTER"
  },
  "analisis-de-datos/excel/funciones-de-texto/textsplit": {
    "anticipa": [
      "texto-en-columnas"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué verías si usas una coma en lugar del guion para separar ese mismo código?"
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
            "value": "TEXTSPLIT (DIVIDIRTEXTO) toma el texto y un delimitador de columnas. Devuelve una serie de valores que se extiende a las celdas vecinas. Esta expansión desde una sola fórmula se llama derrame. Si el delimitador no aparece, todo el texto queda en la primera celda."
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
                        "value": "En Scratch revisa que desde A601 hasta C601 haya tres celdas libres. Usa otra fila vacía si ya guardaste datos ahí."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la primera celda libre que elegiste (A601 en la maqueta), escribe la fórmula con el código y el guion entre comillas. Pulsa Entrar una sola vez y selecciona de nuevo esa misma celda."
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
              "code": "=TEXTSPLIT(\"C1-MX-Online\",\"-\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/textsplit/1",
              "exampleTitle": "Separar un código en tres columnas",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/textsplit/1",
        "resultado": [
          {
            "datos": {
              "code": "C1\tMX\tOnline",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A601 muestra C1, B601 muestra MX y C601 muestra Online. Con A601 seleccionada, la barra de fórmulas muestra =TEXTSPLIT(\"C1-MX-Online\",\"-\").",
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
                        "ref": "A601",
                        "selected": true,
                        "tabla": null,
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B601",
                        "selected": false,
                        "tabla": null,
                        "value": "MX"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C601",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      }
                    ],
                    "fija": false,
                    "number": 601
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A602",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B602",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C602",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 602
                  }
                ],
                "selection": "A601",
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
                  "valor": "A601"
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
                  "valor": "=TEXTSPLIT(\"C1-MX-Online\",\"-\")"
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
                "value": "Dos guiones producen tres partes. En la maqueta, la fórmula está en A601. Las columnas B y C reciben MX y Online automáticamente. En la práctica web se usan A1, B1 y C1."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Separar un código en tres columnas"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "Se quieren tres columnas. La primera contiene P2, la segunda el color Rojo y la tercera la talla M.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "color",
                  "resaltada": false
                },
                {
                  "nombre": "talla",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "P2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rojo"
                  },
                  {
                    "resaltada": false,
                    "valor": "M"
                  }
                ]
              ],
              "nombre": "otra etiqueta"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La etiqueta P2,Rojo,M combina producto, color y talla. ¿Cómo repartes esas partes en columnas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-textsplit",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si B601 ya tiene un dato, en la práctica aparece "
          },
          {
            "type": "inlineCode",
            "value": "#SPILL!"
          },
          {
            "type": "text",
            "value": ", aviso de que falta espacio para el resultado. Conserva el dato y escribe la fórmula en una zona vacía con tres celdas libres."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/textsplit",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en una tira de etiquetas unidas por guiones. Separa la tira por cada guion y coloca las etiquetas una al lado de otra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los dos guiones marcan tres partes. C1 identifica al cliente, MX significa México y Online indica venta por internet.",
          "operacion": null,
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
                },
                {
                  "nombre": "canal",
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
              "nombre": "partes de C1-MX-Online"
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
            "value": "Disponible en Microsoft 365 y Excel 2024. Si tu versión no tiene esta función, en la pestaña Datos existe la opción Texto en columnas para separar una copia de la etiqueta."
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
            "value": "A repartir todas las partes de un texto entre varias celdas con una sola fórmula."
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
            "value": "Recibes códigos con tres datos juntos. Necesitas una columna para el cliente, otra para el país y otra para el canal de venta."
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
            "value": "Una sola fórmula puede ocupar varias celdas. Cuenta los fragmentos para reservarles sitio."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/textsplit-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El código entero en una única celda. No contiene ninguna coma que indique dónde cortarlo."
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
            "value": "=TEXTSPLIT(\"P2,Rojo,M\",\",\")"
          },
          {
            "type": "text",
            "value": " devuelve P2, Rojo y M en tres celdas consecutivas. Cada coma separa dos fragmentos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TEXTSPLIT",
      "DIVIDIRTEXTO",
      "derrame",
      "error SPILL"
    ],
    "titulo": "TEXTSPLIT"
  },
  "analisis-de-datos/excel/funciones-de-texto/trim-y-clean": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Darán el mismo resultado TRIM y CLEAN al recibir dos espacios ordinarios entre Ana y Ruiz?"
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
            "value": "TRIM (ESPACIOS) quita los espacios ordinarios de los extremos y deja uno entre palabras. CLEAN (LIMPIAR) elimina ciertos caracteres de control, señales como un tabulador o un salto de línea. Hay otros espacios especiales que estas funciones pueden conservar."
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
                        "value": "En A541 de Scratch escribe TRIM con dos espacios antes de Ana, tres entre Ana y Ruiz y dos al final, todos dentro de las comillas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y selecciona A541. Compara el hueco entre las palabras con el de la fórmula."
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
              "code": "=TRIM(\"  Ana   Ruiz  \")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/trim-y-clean/1",
              "exampleTitle": "Quitar espacios sobrantes",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/trim-y-clean/1",
        "resultado": [
          {
            "datos": {
              "code": "Ana Ruiz",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A541 muestra Ana Ruiz. Con A541 seleccionada, la barra de fórmulas muestra =TRIM(\"  Ana   Ruiz  \").",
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
                        "ref": "A541",
                        "selected": true,
                        "tabla": null,
                        "value": "Ana Ruiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B541",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 541
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A542",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B542",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 542
                  }
                ],
                "selection": "A541",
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
                  "valor": "A541"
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
                  "valor": "=TRIM(\"  Ana   Ruiz  \")"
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
                "value": "Los espacios de los extremos desaparecen y de los tres interiores queda uno. Ana, el espacio y Ruiz ocupan ocho caracteres en total."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Quitar espacios sobrantes"
      },
      {
        "contenido": [
          {
            "datos": {
              "descripcion": "CHAR, llamada CARACTER, crea con el número 9 el tabulador que separa las dos partes del nombre. CLEAN lo elimina.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "primera parte",
                      "resaltada": false
                    },
                    {
                      "nombre": "unión",
                      "resaltada": false
                    },
                    {
                      "nombre": "final",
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
                        "valor": "CHAR(9)"
                      },
                      {
                        "resaltada": false,
                        "valor": "Ruiz"
                      }
                    ]
                  ],
                  "nombre": "un nombre con tabulador"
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
                        "value": "En A545 de Scratch escribe la segunda fórmula. CHAR (CARACTER) devuelve un símbolo a partir de un número. "
                      },
                      {
                        "type": "inlineCode",
                        "value": "CHAR(9)"
                      },
                      {
                        "type": "text",
                        "value": " crea el tabulador. El signo "
                      },
                      {
                        "type": "inlineCode",
                        "value": "&"
                      },
                      {
                        "type": "text",
                        "value": " une Ana, el tabulador y Ruiz."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Rodea toda esa unión con CLEAN como se muestra. Pulsa Entrar y vuelve a A545."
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
              "code": "=CLEAN(\"Ana\"&CHAR(9)&\"Ruiz\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/trim-y-clean/2",
              "exampleTitle": "Quitar una tabulación",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/trim-y-clean/2",
        "resultado": [
          {
            "datos": {
              "code": "AnaRuiz",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A545 muestra AnaRuiz. Con A545 seleccionada, la barra de fórmulas muestra =CLEAN(\"Ana\"&CHAR(9)&\"Ruiz\").",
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
                        "ref": "A545",
                        "selected": true,
                        "tabla": null,
                        "value": "AnaRuiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B545",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 545
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A546",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B546",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 546
                  }
                ],
                "selection": "A545",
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
                  "valor": "A545"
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
                  "valor": "=CLEAN(\"Ana\"&CHAR(9)&\"Ruiz\")"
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
                "value": "CLEAN elimina el tabulador. Como no había espacios ordinarios junto a él, quedan siete letras seguidas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si ya recibiste ese nombre en una celda, por ejemplo A2, prueba en otra celda "
              },
              {
                "type": "inlineCode",
                "value": "=MID(A2,4,1)=CHAR(9)"
              },
              {
                "type": "text",
                "value": ". Extrae el cuarto carácter, justo después de Ana, y devuelve TRUE si es un tabulador."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Quitar una tabulación"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "El nombre Luis y el apellido Sol se separan con tres espacios y llevan dos espacios más en cada extremo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tramo",
                  "resaltada": false
                },
                {
                  "nombre": "longitud",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "espacios al inicio"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "espacios interiores"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sol"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "espacios al final"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "espacios de un nombre"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El texto "
          },
          {
            "type": "inlineCode",
            "value": "\"  Luis   Sol  \""
          },
          {
            "type": "text",
            "value": " tiene espacios ordinarios. ¿Cómo compruebas cuántos caracteres quedarán al limpiarlo?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "limpiar-texto",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al quitar un tabulador entre nombre y apellido, CLEAN deja AnaRuiz. Si el hueco separaba dos palabras, vuelve a colocar un espacio donde corresponde antes de usar el nombre."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/trim-y-clean",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en dos clases de separación. Unos huecos se hacen con la barra espaciadora. La tecla de tabulación permite saltar hasta la siguiente columna al escribir."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "TRIM deja un espacio entre las palabras de la primera fila resaltada. CLEAN quita el tabulador y deja las palabras juntas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "origen",
                  "resaltada": false
                },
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
                    "valor": "3 espacios"
                  },
                  {
                    "resaltada": true,
                    "valor": "TRIM"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ana Ruiz"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tabulador"
                  },
                  {
                    "resaltada": false,
                    "valor": "CLEAN"
                  },
                  {
                    "resaltada": false,
                    "valor": "AnaRuiz"
                  }
                ]
              ],
              "nombre": "separación entre Ana y Ruiz"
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
            "value": "A elegir cómo limpiar un hueco según lo que lo produce."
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
            "value": "Al copiar un nombre de una lista aparecen huecos al principio, al final y entre el nombre y el apellido. A veces un hueco grande procede de una sola pulsación de tecla."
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
            "value": "Identifica qué separa las palabras y verifica si deben quedar unidas o separadas."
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
            "value": "No. TRIM deja uno y CLEAN conserva los dos porque son espacios ordinarios. Sus longitudes son 8 y 9."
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
            "value": "=LEN(TRIM(\"  Luis   Sol  \"))"
          },
          {
            "type": "text",
            "value": " devuelve 8. Quedan cuatro letras, un espacio y tres letras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "TRIM",
      "ESPACIOS",
      "CLEAN",
      "LIMPIAR",
      "tabulador",
      "carácter de control"
    ],
    "titulo": "TRIM y CLEAN"
  },
  "analisis-de-datos/excel/funciones-de-texto/upper-lower-y-proper": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué cambiaría si vuelves a aplicar LOWER a ese resultado?"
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
            "value": "UPPER (MAYUSC) pasa las letras a mayúsculas y LOWER (MINUSC) a minúsculas. PROPER (NOMPROPIO) pone en mayúscula la primera letra y cada letra que sigue a un carácter que no sea letra. Las otras letras pasan a minúsculas."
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
                        "value": "En A511 de Scratch escribe LOWER y entre paréntesis la dirección de correo completa entre comillas. El signo @ se llama arroba."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Entrar y vuelve a A511 para ver el texto de partida en la barra de fórmulas."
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
              "code": "=LOWER(\"ANA@EXAMPLE.COM\")",
              "exampleId": "analisis-de-datos/excel/funciones-de-texto/upper-lower-y-proper/1",
              "exampleTitle": "Pasar un correo a minúsculas",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-de-texto/upper-lower-y-proper/1",
        "resultado": [
          {
            "datos": {
              "code": "ana@example.com",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A511 muestra ana@example.com. Con A511 seleccionada, la barra de fórmulas muestra =LOWER(\"ANA@EXAMPLE.COM\").",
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
                        "ref": "A511",
                        "selected": true,
                        "tabla": null,
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B511",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 511
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A512",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B512",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 512
                  }
                ],
                "selection": "A511",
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
                  "valor": "A511"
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
                  "valor": "=LOWER(\"ANA@EXAMPLE.COM\")"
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
                "value": "Todas las letras de la dirección pasan a minúsculas. La arroba y el punto conservan su lugar. La dirección de ejemplo queda como ana@example.com."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Pasar un correo a minúsculas"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "En la tarjeta de Marta Ruiz las primeras letras están en minúscula. Para un cartel se quiere que tanto MARTA como RUIZ empiecen y terminen en mayúsculas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "apellido",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "mARTA"
                  },
                  {
                    "resaltada": false,
                    "valor": "rUIZ"
                  }
                ]
              ],
              "nombre": "tarjeta para corregir"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Recibes «mARTA rUIZ». Prepara una versión para un saludo y otra para un cartel en mayúsculas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-mayusculas",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=PROPER(\"TI de Ana\")"
          },
          {
            "type": "text",
            "value": " no conserva las siglas TI, que significan tecnologías de la información. Revisa las siglas antes de usar la lista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La I de TI se vuelve minúscula en Ti. La palabra de pasa a De porque se reconoce el inicio de una palabra.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "original",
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
                    "valor": "TI"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ti"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "de"
                  },
                  {
                    "resaltada": false,
                    "valor": "De"
                  }
                ]
              ],
              "nombre": "cambios no deseados"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-de-texto/upper-lower-y-proper",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un letrero puedes destacar con mayúsculas todas las letras, ninguna o solo el comienzo de cada palabra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el texto ana RUIZ, UPPER deja todas las letras mayúsculas, LOWER las deja minúsculas en la fila resaltada y PROPER conserva una mayúscula inicial en cada palabra.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "función",
                  "resaltada": false
                },
                {
                  "nombre": "ana RUIZ",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "UPPER"
                  },
                  {
                    "resaltada": false,
                    "valor": "ANA RUIZ"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "LOWER"
                  },
                  {
                    "resaltada": true,
                    "valor": "ana ruiz"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "PROPER"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana Ruiz"
                  }
                ]
              ],
              "nombre": "tres estilos"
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
            "value": "A elegir qué letras quieres en mayúsculas y cuáles en minúsculas."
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
            "value": "Tu lista de contactos mezcla distintas formas de escribir los nombres. Necesitas iniciales en mayúscula para el saludo y minúsculas para presentar un correo de ejemplo."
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
            "value": "Elige el estilo según el destino de cada texto. Revisa las excepciones de los nombres propios."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/proper-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Nada. Las letras ya son minúsculas y los signos se conservan."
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
            "value": "=PROPER(\"mARTA rUIZ\")"
          },
          {
            "type": "text",
            "value": " da Marta Ruiz porque conserva las iniciales en mayúsculas. "
          },
          {
            "type": "inlineCode",
            "value": "=UPPER(\"mARTA rUIZ\")"
          },
          {
            "type": "text",
            "value": " da MARTA RUIZ para el cartel."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "UPPER",
      "MAYUSC",
      "LOWER",
      "MINUSC",
      "PROPER",
      "NOMPROPIO"
    ],
    "titulo": "UPPER, LOWER y PROPER"
  }
};
