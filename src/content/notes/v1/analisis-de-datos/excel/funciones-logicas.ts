// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/funciones-logicas/and": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 103 vale 600 y está cancelado. ¿Qué daría la misma fórmula con G4 e I4?"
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
            "value": "La función AND, llamada Y en español, devuelve TRUE si todas las pruebas son verdaderas. Una sola prueba falsa hace que devuelva FALSE."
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
              "descripcion": "El número de pedido (order_id), su estado (status) y su importe (amount) están en las columnas A, G e I. El 101 está completado y vale 200. El 103 está cancelado y vale 600.",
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
                    ]
                  ],
                  "nombre": "pedidos de Sales"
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
                        "value": "En Sales, mira el estado (status) en G y el importe (amount) en I. Comprueba que G2 contiene "
                      },
                      {
                        "type": "inlineCode",
                        "value": "completed"
                      },
                      {
                        "type": "text",
                        "value": ", que significa «completado», e I2 contiene 200."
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
                        "value": "En Scratch escribe en A221 las dos comparaciones dentro de AND, separadas por una coma. Pulsa Entrar y selecciona otra vez A221."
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
              "code": "=AND(Sales!G2=\"completed\",Sales!I2>=200)",
              "exampleId": "analisis-de-datos/excel/funciones-logicas/and/1",
              "exampleTitle": "Comprobar dos requisitos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-logicas/and/1",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A221 muestra TRUE. Con A221 seleccionada, la barra de fórmulas muestra =AND(Sales!G2=\"completed\",Sales!I2>=200).",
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
                        "ref": "A221",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B221",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 221
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A222",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B222",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 222
                  }
                ],
                "selection": "A221",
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
                  "valor": "A221"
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
                  "valor": "=AND(Sales!G2=\"completed\",Sales!I2>=200)"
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
                "value": "La primera comparación reconoce el estado y la segunda admite el importe exacto de 200. Ambas dan TRUE."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar dos requisitos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 104 lleva tres unidades en E5 y cuesta 300 en I5. Se exigen al menos tres unidades y un importe máximo de 300. ¿Cómo compruebas ambas cosas con la fila 5?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-and",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir "
          },
          {
            "type": "inlineCode",
            "value": "Sales!I2>200"
          },
          {
            "type": "text",
            "value": " en la segunda prueba excluye el pedido de 200. Para contar también el límite usa >=."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-logicas/and",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en una lista de requisitos. Para aprobar el pedido debes poder marcar todas las casillas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Solo la primera fila, resaltada, reúne los dos requisitos. Las otras tres dejan al menos uno sin cumplir.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "completo",
                  "resaltada": false
                },
                {
                  "nombre": "≥ 200",
                  "resaltada": false
                },
                {
                  "nombre": "cupón",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "cupón"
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
            "value": "A averiguar si se cumplen todas las condiciones a la vez."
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
            "value": "Para conceder un cupón exiges un pedido completado y un importe mínimo de 200. Un importe alto por sí solo no basta."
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
            "value": "Busca primero una condición que falle. Con una sola ya sabes qué responderá AND."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/and-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "FALSE. El importe alcanza el mínimo, pero el estado es "
          },
          {
            "type": "inlineCode",
            "value": "cancelled"
          },
          {
            "type": "text",
            "value": ", que significa «cancelado»."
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
            "value": "=AND(Sales!E5>=3,Sales!I5<=300)"
          },
          {
            "type": "text",
            "value": " da TRUE. Tiene tres unidades y cuesta 300, justo los dos límites permitidos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "AND",
      "función Y"
    ],
    "titulo": "AND"
  },
  "analisis-de-datos/excel/funciones-logicas/choose": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué devuelve "
          },
          {
            "type": "inlineCode",
            "value": "=CHOOSE(2,\"Q4\",\"Q3\",\"Q2\",\"Q1\")"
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
            "value": "CHOOSE, llamada ELEGIR en español, toma como primer argumento un número de posición o índice. Después vienen los valores entre los que elige. El primer valor de esa lista ocupa la posición 1."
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
                        "value": "En Scratch, selecciona A261. Escribe la fórmula con el índice 2 seguido de las cuatro etiquetas entre comillas."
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
                        "value": "Pulsa Entrar y vuelve a seleccionar A261. Cuenta los textos desde Q1."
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
              "code": "=CHOOSE(2,\"Q1\",\"Q2\",\"Q3\",\"Q4\")",
              "exampleId": "analisis-de-datos/excel/funciones-logicas/choose/1",
              "exampleTitle": "Etiqueta de trimestre",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-logicas/choose/1",
        "resultado": [
          {
            "datos": {
              "code": "Q2",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A261 muestra Q2. Con A261 seleccionada, la barra de fórmulas muestra =CHOOSE(2,\"Q1\",\"Q2\",\"Q3\",\"Q4\").",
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
                        "ref": "A261",
                        "selected": true,
                        "tabla": null,
                        "value": "Q2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B261",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 261
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A262",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B262",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 262
                  }
                ],
                "selection": "A261",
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
                  "valor": "A261"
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
                  "valor": "=CHOOSE(2,\"Q1\",\"Q2\",\"Q3\",\"Q4\")"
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
                "value": "El segundo texto de la lista es Q2, el trimestre de abril a junio. El número que fija la posición queda fuera del recuento."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Etiqueta de trimestre"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 104 tiene 3 en E5. Si cada cantidad de una a cuatro unidades tiene un coste de envío de 20, 15, 10 o 0 respectivamente, ¿qué fórmula calcula su coste?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-choose",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Intentar empezar en cero con "
          },
          {
            "type": "inlineCode",
            "value": "=CHOOSE(0,\"Q1\",\"Q2\")"
          },
          {
            "type": "text",
            "value": " produce "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ", un error de valor. Usa un número del 1 al total de opciones."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con dos opciones, el índice cero provoca #VALUE! y el uno resaltado elige Q1. El dos elige Q2.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "índice",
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
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "#VALUE!"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "Q1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Q2"
                  }
                ]
              ],
              "nombre": "dos opciones"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-logicas/choose",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Como al contar asientos desde la puerta, el primero ocupa el puesto 1. El orden de la lista determina qué hay en cada posición."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La etiqueta Q seguida del número identifica cada trimestre. El segundo, de abril a junio, lleva Q2 y aparece resaltado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
                  "resaltada": false
                },
                {
                  "nombre": "meses",
                  "resaltada": false
                },
                {
                  "nombre": "rótulo",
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
                    "valor": "ene a mar"
                  },
                  {
                    "resaltada": false,
                    "valor": "Q1"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "abr a jun"
                  },
                  {
                    "resaltada": true,
                    "valor": "Q2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "jul a sep"
                  },
                  {
                    "resaltada": false,
                    "valor": "Q3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "oct a dic"
                  },
                  {
                    "resaltada": false,
                    "valor": "Q4"
                  }
                ]
              ],
              "nombre": "trimestres"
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
            "value": "A elegir un elemento de una lista por el lugar que ocupa."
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
            "value": "Divides el año en cuatro periodos de tres meses llamados trimestres. Te llega el número de trimestre y necesitas la etiqueta del informe."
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
            "value": "Para elegir por posición, cuenta solo las opciones que siguen al índice."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/choose-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Q3. Al invertir los textos, Q3 pasó a ocupar la segunda posición."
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
            "value": "=CHOOSE(Sales!E5,20,15,10,0)"
          },
          {
            "type": "text",
            "value": " devuelve 10. Las tres unidades hacen que se lea el tercer precio."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "CHOOSE",
      "ELEGIR"
    ],
    "titulo": "CHOOSE"
  },
  "analisis-de-datos/excel/funciones-logicas/definicion": {
    "anticipa": [
      "funcion-if"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué diría el informe si se hubieran logrado exactamente 600?"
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
                "value": "condición"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una prueba que da un valor lógico, también llamado booleano. La comparación devuelve TRUE si se cumple y FALSE si falla. Las funciones lógicas usan esas respuestas para tomar decisiones o combinar pruebas."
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
              "descripcion": "En la fila 2 de Targets se ven la meta de enero, 600, y lo logrado, 500. La fila 3 corresponde a febrero.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "mes",
                      "resaltada": false
                    },
                    {
                      "nombre": "meta",
                      "resaltada": false
                    },
                    {
                      "nombre": "logrado",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "enero"
                      },
                      {
                        "resaltada": true,
                        "valor": "600"
                      },
                      {
                        "resaltada": true,
                        "valor": "500"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "febrero"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Targets, localiza la meta de enero en B2 y lo logrado en C2. La comparación "
                      },
                      {
                        "type": "inlineCode",
                        "value": "C2>=B2"
                      },
                      {
                        "type": "text",
                        "value": " pregunta si se alcanzó o superó el objetivo."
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
                        "value": "En Scratch, escribe en A201 la fórmula completa. La función IF (SI en español) recibe tres argumentos separados por comas. Primero va la comparación y después los mensajes entre comillas. Elige el primero si la condición se cumple y el segundo si falla. Pulsa Entrar y vuelve a seleccionar A201."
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
              "code": "=IF(Targets!C2>=Targets!B2,\"Cumple\",\"No cumple\")",
              "exampleId": "analisis-de-datos/excel/funciones-logicas/definicion/1",
              "exampleTitle": "Etiquetar la meta de enero",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-logicas/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "No cumple",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A201 muestra No cumple. Con A201 seleccionada, la barra de fórmulas muestra =IF(Targets!C2>=Targets!B2,\"Cumple\",\"No cumple\").",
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
                        "ref": "A201",
                        "selected": true,
                        "tabla": null,
                        "value": "No cumple"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B201",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 201
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A202",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B202",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 202
                  }
                ],
                "selection": "A201",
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
                  "valor": "A201"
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
                  "valor": "=IF(Targets!C2>=Targets!B2,\"Cumple\",\"No cumple\")"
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
                "value": "Los 500 logrados quedan por debajo de 600. La comparación da FALSE e IF elige el segundo mensaje."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Etiquetar la meta de enero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En febrero la meta fue 650 y se lograron 700. ¿Qué fórmula usa la fila 3 y qué mensaje aparece?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "condicion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Probar "
          },
          {
            "type": "inlineCode",
            "value": "B2>=C2"
          },
          {
            "type": "text",
            "value": " en Targets da TRUE en enero. Así preguntas si la meta supera o iguala lo vendido. Coloca primero lo logrado para comprobar si fue suficiente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-logicas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en una puerta que se abre al alcanzar una cantidad. La pregunta «¿llegué al mínimo?» tiene dos respuestas posibles."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con 599 falta una unidad. La fila resaltada llega justo a 600 y con 620 también se cumple la meta.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "logrado",
                  "resaltada": false
                },
                {
                  "nombre": "¿alcanza?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "599"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "600"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "620"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "meta de 600"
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
            "value": "El botón de práctica de la web coloca la primera fórmula en A1 de Scratch y la segunda, si la hay, en A11. Las direcciones de los pasos reservan espacio en tu libro de Excel."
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
            "value": "A decidir qué mensaje mostrar según la respuesta a una pregunta."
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
            "value": "Una tienda se propone vender 600 en enero. Quieres que el informe indique si alcanzó la meta aunque luego se corrija el importe."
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
            "value": "Antes de elegir un mensaje, prueba la pregunta con una cantidad justo en el límite."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/if-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Diría «Cumple». El signo >= admite también la igualdad."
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
            "value": "=IF(Targets!C3>=Targets!B3,\"Cumple\",\"No cumple\")"
          },
          {
            "type": "text",
            "value": " devuelve «Cumple» porque 700 supera 650."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "condición",
      "condiciones",
      "función lógica",
      "funciones lógicas",
      "booleano",
      "booleanos"
    ],
    "titulo": "Funciones lógicas"
  },
  "analisis-de-datos/excel/funciones-logicas/if": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 102 tiene 300 en I3. ¿Cambiaría la etiqueta si sustituyeras >= por >?"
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
            "value": "La función IF, llamada SI en español, admite una condición y dos resultados. El segundo argumento corresponde a TRUE y el tercero a FALSE. Las comillas dobles delimitan el texto."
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
                        "value": "En Sales, lee el importe de I2. El pedido 101 vale 200."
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
                        "value": "En A211 de Scratch escribe la fórmula. Primero compara el importe con 300. A continuación coloca «Alto» para el sí y «Bajo» para el no. Pulsa Entrar y selecciona de nuevo A211."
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
              "code": "=IF(Sales!I2>=300,\"Alto\",\"Bajo\")",
              "exampleId": "analisis-de-datos/excel/funciones-logicas/if/1",
              "exampleTitle": "Clasificar un pedido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-logicas/if/1",
        "resultado": [
          {
            "datos": {
              "code": "Bajo",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A211 muestra Bajo. Con A211 seleccionada, la barra de fórmulas muestra =IF(Sales!I2>=300,\"Alto\",\"Bajo\").",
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
                        "ref": "A211",
                        "selected": true,
                        "tabla": null,
                        "value": "Bajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B211",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 211
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A212",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B212",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 212
                  }
                ],
                "selection": "A211",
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
                  "valor": "A211"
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
                  "valor": "=IF(Sales!I2>=300,\"Alto\",\"Bajo\")"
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
                "value": "La prueba "
              },
              {
                "type": "inlineCode",
                "value": "200>=300"
              },
              {
                "type": "text",
                "value": " da FALSE. Excel toma el tercer argumento y muestra Bajo sin las comillas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Clasificar un pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales, E7 contiene las cuatro unidades del pedido 106. Si hay al menos tres, el envío cuesta 0. En otro caso cuesta 15. ¿Qué fórmula y qué coste corresponden?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-if",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con "
          },
          {
            "type": "inlineCode",
            "value": "=IF(Sales!I2>=300,\"Bajo\",\"Alto\")"
          },
          {
            "type": "text",
            "value": " el pedido de 200 aparece como Alto. Intercambia los resultados para que el primer texto corresponda a la condición verdadera."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-logicas/if",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos cajas con rótulos. Lees el importe una vez y eliges la caja que corresponda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "299 recibe Bajo. El 300 resaltado y el 301 reciben Alto porque alcanzan el mínimo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "importe",
                  "resaltada": false
                },
                {
                  "nombre": "¿llega a 300?",
                  "resaltada": false
                },
                {
                  "nombre": "etiqueta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "299"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "Bajo"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "300"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "Alto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "301"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "Alto"
                  }
                ]
              ],
              "nombre": "importe y etiqueta"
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
            "value": "A elegir entre dos resultados con IF."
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
            "value": "En una lista de pedidos quieres marcar como altos los importes de 300 o más. Los demás deben quedar como bajos."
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
            "value": "Lee la fórmula en voz alta en este orden. Haz la pregunta, di la respuesta para el sí y después la del no."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/if-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sí. Con >= recibe Alto. Con > recibe Bajo porque 300 no supera 300."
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
            "value": "=IF(Sales!E7>=3,0,15)"
          },
          {
            "type": "text",
            "value": " da 0 porque hay cuatro unidades. Los dos costes van sin comillas para poder sumarlos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "IF",
      "SI"
    ],
    "titulo": "IF"
  },
  "analisis-de-datos/excel/funciones-logicas/if-anidado-e-ifs": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si pruebas primero el mínimo de 200 y le das la etiqueta Medio, ¿cómo quedaría un importe de 600?"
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
            "value": "En un IF anidado, un IF ocupa el lugar de uno de los resultados de otro IF. La función IFS, llamada SI.CONJUNTO, permite escribir parejas de condición y resultado. Devuelve el resultado de la primera condición verdadera."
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
                        "value": "En Sales, lee los 200 de I2. Busca primero 300 o más, luego 200 o más. El último par usa TRUE para aceptar lo que quede."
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
                        "value": "Escribe la fórmula en A241 de Scratch, pulsa Entrar y selecciona A241."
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
              "code": "=IFS(Sales!I2>=300,\"Alto\",Sales!I2>=200,\"Medio\",TRUE,\"Bajo\")",
              "exampleId": "analisis-de-datos/excel/funciones-logicas/if-anidado-e-ifs/1",
              "exampleTitle": "Separar tres niveles de importe",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-logicas/if-anidado-e-ifs/1",
        "resultado": [
          {
            "datos": {
              "code": "Medio",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A241 muestra Medio. Con A241 seleccionada, la barra de fórmulas muestra =IFS(Sales!I2>=300,\"Alto\",Sales!I2>=200,\"Medio\",TRUE,\"Bajo\").",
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
                        "ref": "A241",
                        "selected": true,
                        "tabla": null,
                        "value": "Medio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B241",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 241
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A242",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B242",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 242
                  }
                ],
                "selection": "A241",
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
                  "valor": "A241"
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
                  "valor": "=IFS(Sales!I2>=300,\"Alto\",Sales!I2>=200,\"Medio\",TRUE,\"Bajo\")"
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
                "value": "La primera comparación falla. La segunda se cumple porque el importe es exactamente 200, así que IFS devuelve Medio."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Separar tres niveles de importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales, I6 contiene 100. Clasifica ese importe con dos IF. ¿Qué etiqueta recibe?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "prioridad-logica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin el último par, un importe de 100 deja todas las condiciones en FALSE y aparece "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ", que aquí indica que falta un resultado aplicable. Añade "
          },
          {
            "type": "inlineCode",
            "value": "TRUE,\"Bajo\""
          },
          {
            "type": "text",
            "value": " al final."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-logicas/if-anidado-e-ifs",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en una fila de preguntas. Al encontrar el primer sí, ya tienes la etiqueta y dejas de preguntar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con 350 se elige Alto de inmediato. La fila resaltada de 220 llega a la segunda pregunta. Con 90 se usa Bajo como última opción.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "importe",
                  "resaltada": false
                },
                {
                  "nombre": "≥ 300",
                  "resaltada": false
                },
                {
                  "nombre": "≥ 200",
                  "resaltada": false
                },
                {
                  "nombre": "nivel",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "350"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "—"
                  },
                  {
                    "resaltada": false,
                    "valor": "Alto"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "220"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "Medio"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "90"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  },
                  {
                    "resaltada": false,
                    "valor": "Bajo"
                  }
                ]
              ],
              "nombre": "pruebas en orden"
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
            "value": "Si tu Excel no ofrece IFS, para el mismo I2 escribe "
          },
          {
            "type": "inlineCode",
            "value": "=IF(Sales!I2>=300,\"Alto\",IF(Sales!I2>=200,\"Medio\",\"Bajo\"))"
          },
          {
            "type": "text",
            "value": ". El segundo IF solo decide entre Medio y Bajo."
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
            "value": "A elegir qué condición revisar primero cuando varias pueden cumplirse."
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
            "value": "Quieres clasificar cada pedido como alto desde 300, medio desde 200 hasta menos de 300 o bajo por debajo de 200."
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
            "value": "Cuando dos límites se cumplen a la vez, el orden de las pruebas decide cuál gana."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/ifs-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quedaría como Medio. También supera 300, pero ya se encontró una condición verdadera."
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
            "value": "=IF(Sales!I6>=300,\"Alto\",IF(Sales!I6>=200,\"Medio\",\"Bajo\"))"
          },
          {
            "type": "text",
            "value": " devuelve Bajo. Los 100 de I6 fallan ambas pruebas y se llega al último resultado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "IF anidado",
      "SI anidado",
      "IFS",
      "SI.CONJUNTO"
    ],
    "titulo": "IF anidado e IFS"
  },
  "analisis-de-datos/excel/funciones-logicas/or-y-not": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si apareciera un estado nuevo, «en tránsito», ¿seguirían coincidiendo las dos fórmulas?"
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
            "value": "OR, llamada O en español, da TRUE si una o más condiciones se cumplen, incluso si se cumplen todas. NOT, llamada NO, invierte una sola respuesta. Convierte TRUE en FALSE y FALSE en TRUE."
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
                        "value": "Lee en Sales el estado de G8. El pedido 107 dice pending, que significa «pendiente»."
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
                        "value": "En Scratch escribe las fórmulas en A231 y A232, una por celda. OR pregunta si está pendiente o si dice cancelled, que significa «cancelado». NOT invierte la comparación con completed, que significa «completado». Tras pulsar Entrar, selecciona A232."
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
              "code": "=OR(Sales!G8=\"pending\",Sales!G8=\"cancelled\")\n=NOT(Sales!G8=\"completed\")",
              "exampleId": "analisis-de-datos/excel/funciones-logicas/or-y-not/1",
              "exampleTitle": "Reconocer excepciones",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-logicas/or-y-not/1",
        "resultado": [
          {
            "datos": {
              "code": "TRUE\nTRUE",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A231 muestra TRUE y A232 muestra TRUE. Con A232 seleccionada, la barra de fórmulas muestra =NOT(Sales!G8=\"completed\").",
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
                        "ref": "A231",
                        "selected": false,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B231",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 231
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A232",
                        "selected": true,
                        "tabla": null,
                        "value": "TRUE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B232",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 232
                  }
                ],
                "selection": "A232",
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
                  "valor": "A232"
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
                  "valor": "=NOT(Sales!G8=\"completed\")"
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
                "value": "OR da TRUE porque coincide el primer estado. En la segunda fórmula, comparar pending con completed da FALSE y NOT lo invierte. En la web verás ambas respuestas en A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Reconocer excepciones"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 106 lleva cuatro unidades en E7 de Sales y cuesta 200 según I7. ¿Cómo detectas si lleva más de tres unidades o cuesta más de 500?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "alternativas-logicas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar AND para pedir que una misma celda contenga a la vez pending y cancelled da FALSE en todas las filas. Usa OR para reunir las dos posibilidades."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-logicas/or-y-not",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos puertas de entrada a la revisión. Basta atravesar una. También puedes preguntar lo contrario de «¿ya se completó?»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Para estos tres estados coinciden las respuestas. Pending, resaltado, y cancelled pasan a revisión. Completed queda fuera.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "estado",
                  "resaltada": false
                },
                {
                  "nombre": "OR",
                  "resaltada": false
                },
                {
                  "nombre": "NOT",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "FALSE"
                  },
                  {
                    "resaltada": false,
                    "valor": "FALSE"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "pending"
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
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": false,
                    "valor": "TRUE"
                  },
                  {
                    "resaltada": false,
                    "valor": "TRUE"
                  }
                ]
              ],
              "nombre": "estados posibles"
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
            "value": "A reconocer si ocurre al menos una de varias cosas y a invertir una respuesta."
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
            "value": "Quieres revisar pedidos pendientes o cancelados. ¿Basta con descartar los completados?"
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
            "value": "Con OR enumeras las respuestas que aceptas. Con NOT inviertes el resultado de una prueba."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/or-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "OR daría FALSE porque ese texto no está en la lista. NOT daría TRUE porque el pedido todavía no está completado."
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
            "value": "=OR(Sales!E7>3,Sales!I7>500)"
          },
          {
            "type": "text",
            "value": " da TRUE. Las cuatro unidades bastan aunque el importe esté por debajo de 500."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "OR",
      "NOT",
      "función O",
      "función NO"
    ],
    "titulo": "OR y NOT"
  },
  "analisis-de-datos/excel/funciones-logicas/switch": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué etiqueta recibe G8, donde se lee pending, es decir, «pendiente»?"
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
            "value": "SWITCH, llamada CAMBIAR en español, compara un valor con una lista de alternativas. Cada alternativa va seguida del resultado para esa coincidencia. Un argumento final sin pareja da el resultado por defecto."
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
                        "value": "Mira G2 en Sales. Contiene completed, que significa «completado»."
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
                        "value": "En A251 de Scratch escribe primero la referencia dentro de SWITCH. A continuación empareja cada estado con su etiqueta. Deja «Otro» al final para los demás casos. Pulsa Entrar y vuelve a A251."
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
              "code": "=SWITCH(Sales!G2,\"completed\",\"Cerrado\",\"cancelled\",\"Cancelado\",\"Otro\")",
              "exampleId": "analisis-de-datos/excel/funciones-logicas/switch/1",
              "exampleTitle": "Traducir el estado de un pedido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-logicas/switch/1",
        "resultado": [
          {
            "datos": {
              "code": "Cerrado",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A251 muestra Cerrado. Con A251 seleccionada, la barra de fórmulas muestra =SWITCH(Sales!G2,\"completed\",\"Cerrado\",\"cancelled\",\"Cancelado\",\"Otro\").",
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
                        "ref": "A251",
                        "selected": true,
                        "tabla": null,
                        "value": "Cerrado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B251",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 251
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A252",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B252",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 252
                  }
                ],
                "selection": "A251",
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
                  "valor": "A251"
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
                  "valor": "=SWITCH(Sales!G2,\"completed\",\"Cerrado\",\"cancelled\",\"Cancelado\",\"Otro\")"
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
                "value": "El contenido de G2 coincide con el primer texto de la lista. El resultado es Cerrado y la celda G2 sigue diciendo completed."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Traducir el estado de un pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "descripcion": "La columna de canal (channel) de Sales indica una venta por Internet en H2 y una en Tienda en H3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "canal",
                  "resaltada": false
                },
                {
                  "nombre": "traducción",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "H2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
                    "valor": "Internet"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "H3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "Tienda"
                  }
                ]
              ],
              "nombre": "canales de Sales"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En H3, Store significa tienda. Online indica venta por internet. ¿Cómo traducirías ambos canales y qué etiqueta aparecería al usar H3 como entrada?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-switch",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si omites «Otro» y buscas pending, Excel muestra "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": " porque no encuentra coincidencia. Añade una respuesta final cuando la lista no cubra todos los casos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-logicas/switch",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina un pequeño diccionario. Buscas una palabra y lees lo escrito a su lado. Puedes reservar una respuesta para lo que falte."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Completed se presenta como Cerrado y cancelled como Cancelado. La fila resaltada recoge cualquier otro estado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "texto de G",
                  "resaltada": false
                },
                {
                  "nombre": "etiqueta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cerrado"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cancelado"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "otro estado"
                  },
                  {
                    "resaltada": true,
                    "valor": "Otro"
                  }
                ]
              ],
              "nombre": "estados"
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
            "value": "A cambiar un código por una etiqueta y prever qué mostrar si falta el código."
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
            "value": "Los estados de Sales están en inglés. Necesitas presentar en español los pedidos cerrados y cancelados sin modificar los datos originales."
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
            "value": "Usa SWITCH para comparar un mismo dato con opciones concretas. Las franjas de importes se expresan mejor con comparaciones en IFS."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/switch-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otro. El texto pending no coincide con ninguna de las dos alternativas escritas."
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
            "value": "En Scratch, "
          },
          {
            "type": "inlineCode",
            "value": "=SWITCH(Sales!H3,\"Store\",\"Tienda\",\"Online\",\"Internet\",\"Otro\")"
          },
          {
            "type": "text",
            "value": " devuelve Tienda. La primera pareja reconoce Store y H3 conserva el texto original."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SWITCH",
      "CAMBIAR"
    ],
    "titulo": "SWITCH"
  }
};
