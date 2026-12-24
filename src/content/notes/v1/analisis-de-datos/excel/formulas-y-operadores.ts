// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "MIN hace lo contrario: devuelve el menor. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=MIN(Sales!I2,Sales!I3,Sales!I4)"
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
            "value": "Según la ayuda de Excel, una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "función"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " devuelve un valor. Se escribe con su nombre y, entre paréntesis, sus "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "argumentos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": los datos que recibe, separados por comas. Un argumento puede ser un número, una celda o un rango de celdas. Un rango de otra hoja se escribe como una celda: "
          },
          {
            "type": "inlineCode",
            "value": "Sales!I2:I5"
          },
          {
            "type": "text",
            "value": " es el rango I2:I5 de Sales."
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
                        "value": "En Scratch, ve a Z1 con el cuadro de nombres."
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
                        "value": "Escribe esta fórmula y pulsa Entrar:"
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
              "code": "=MAX(10,30,20)",
              "exampleId": "analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones/1",
              "exampleTitle": "Elegir máximo",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones/1",
        "resultado": [
          {
            "datos": {
              "code": "30",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. Z1, seleccionada, muestra 30, y la barra de fórmulas, resaltada, muestra =MAX(10,30,20).",
              "hoja": {
                "columns": [
                  "Z"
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
                        "ref": "Z1",
                        "selected": true,
                        "tabla": null,
                        "value": "30"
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
                        "ref": "Z2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "Z1",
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
                  "valor": "Z1"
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
                  "valor": "=MAX(10,30,20)"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "MAX recibió tres argumentos y devolvió el mayor."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Elegir máximo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres el mayor importe de los pedidos 101 a 104, que están en I2:I5 de Sales. ¿Qué fórmula escribes y qué da?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Copiar el separador sin mirar tu Excel. Este curso escribe los decimales con punto y separa los argumentos con coma. Si tu Excel escribe los decimales con coma, como 0,25, suele separar con punto y coma: "
          },
          {
            "type": "inlineCode",
            "value": "=MAX(10;30;20)"
          },
          {
            "type": "text",
            "value": ". El curso usa los nombres en inglés; MAX y MIN se llaman igual en español, y cada ficha te dirá el nombre cuando cambie."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una función es una máquina con nombre: le das datos y te devuelve un resultado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los números 10, 30 y 20 entran en la función MAX, que devuelve el mayor, 30.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "10 · 30 · 20"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "10 · 30 · 20",
                  "hasta": "MAX",
                  "rotulo": "entran"
                }
              ],
              "nodos": [
                {
                  "rotulo": "MAX"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "MAX",
                  "hasta": "30",
                  "rotulo": "devuelve el mayor"
                }
              ],
              "nodos": [
                {
                  "rotulo": "30"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "10 · 30 · 20 → MAX: entran",
            "MAX → 30: devuelve el mayor"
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
            "value": "A usar una función: un cálculo que Excel ya trae hecho y que recibe sus datos entre paréntesis."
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
            "value": "Quieres el mayor de varios importes. Compararlos de dos en dos sería largo; Excel ya tiene una función que lo hace de una vez."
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
            "value": "Nombre, paréntesis y argumentos separados por comas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda o un rango también sirven de argumento."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/informaci%C3%B3n-general-sobre-f%C3%B3rmulas-en-excel-ecfdc708-9162-49e8-b993-c311f47ca173",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "200: los importes son 200, 300 y 600."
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
            "value": "=MAX(Sales!I2:I5)"
          },
          {
            "type": "text",
            "value": ", que da 600. Un rango es un solo argumento con varias celdas dentro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "función",
      "funciones",
      "argumento",
      "argumentos",
      "MAX",
      "MIN"
    ],
    "titulo": "Argumentos y funciones"
  },
  "analisis-de-datos/excel/formulas-y-operadores/comparaciones": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En febrero, fila 3, la meta es 650 y lo logrado, 700. ¿Qué responde "
          },
          {
            "type": "inlineCode",
            "value": "=Targets!C3>=Targets!B3"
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
            "value": "Según la ayuda de Excel, estos signos hacen una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "comparación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " entre dos valores: = igual, <> distinto, > mayor, < menor, >= mayor o igual y <= menor o igual. El resultado es un valor lógico: TRUE o FALSE, que en Excel en español se escriben VERDADERO y FALSO."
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
                        "value": "En Scratch, ve a W1 con el cuadro de nombres."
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
                        "value": "Escribe esta fórmula y pulsa Entrar. Pregunta si lo logrado (C2) es mayor o igual que la meta (B2):"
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
              "code": "=Targets!C2>=Targets!B2",
              "exampleId": "analisis-de-datos/excel/formulas-y-operadores/comparaciones/1",
              "exampleTitle": "Comprobar meta",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-y-operadores/comparaciones/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. W1, seleccionada, muestra FALSE, y la barra de fórmulas, resaltada, muestra =Targets!C2>=Targets!B2.",
              "hoja": {
                "columns": [
                  "W",
                  "X"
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
                        "ref": "W1",
                        "selected": true,
                        "tabla": null,
                        "value": "FALSE"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "X1",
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
                        "ref": "W2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "X2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "W1",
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
                  "valor": "W1"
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
                  "valor": "=Targets!C2>=Targets!B2"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "500 no llega a 600: enero no alcanzó la meta. En Excel en español verás FALSO."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar meta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿El pedido 103 costó más de 500? Su importe está en I4 de Sales. Escribe la comparación y di qué responde."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "comparacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que el = de en medio copia un valor. "
          },
          {
            "type": "inlineCode",
            "value": "=Targets!C2=Targets!B2"
          },
          {
            "type": "text",
            "value": " no cambia nada: pregunta si 500 es igual a 600 y responde FALSE."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-y-operadores/comparaciones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una comparación es una pregunta de sí o no. Excel responde TRUE, que es sí, o FALSE, que es no."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres preguntas. ¿500 es mayor o igual que 600? Responde FALSE. ¿5 es menor o igual que 5? Responde TRUE. ¿3 es distinto de 4? Responde TRUE.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fórmula",
                  "resaltada": false
                },
                {
                  "nombre": "responde",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "=500>=600"
                  },
                  {
                    "resaltada": false,
                    "valor": "FALSE"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "=5<=5"
                  },
                  {
                    "resaltada": false,
                    "valor": "TRUE"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "=3<>4"
                  },
                  {
                    "resaltada": false,
                    "valor": "TRUE"
                  }
                ]
              ],
              "nombre": "preguntas"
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
            "value": "A preguntar a Excel si un valor es mayor, menor o igual que otro."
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
            "value": "Quieres saber si lo logrado en enero alcanzó la meta, sin comparar tú los números de Targets."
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
            "value": "Cada comparación responde con TRUE o FALSE."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "<> significa distinto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El primer = empieza la fórmula; uno en medio compara."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "TRUE: 700 es mayor que 650."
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
            "value": "=Sales!I4>500"
          },
          {
            "type": "text",
            "value": ", que responde TRUE: costó 600."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "comparación",
      "comparaciones",
      "TRUE",
      "FALSE",
      "VERDADERO",
      "FALSO"
    ],
    "titulo": "Comparaciones"
  },
  "analisis-de-datos/excel/formulas-y-operadores/concatenacion-con": {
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
            "value": "=Customers!A3&Customers!A4"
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
            "value": "Según la ayuda de Excel, el signo & "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "concatena"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": une dos valores en un solo texto. Un texto que escribes dentro de la fórmula va entre comillas (\")."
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
                        "value": "En Scratch, ve a Y1 con el cuadro de nombres."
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
                        "value": "Escribe esta fórmula y pulsa Entrar. El guion va entre comillas, con un espacio a cada lado:"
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
              "code": "=Customers!A2&\" - \"&Customers!B2",
              "exampleId": "analisis-de-datos/excel/formulas-y-operadores/concatenacion-con/1",
              "exampleTitle": "Crear etiqueta",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-y-operadores/concatenacion-con/1",
        "resultado": [
          {
            "datos": {
              "code": "C1 - Ana",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. Y1, seleccionada, muestra C1 - Ana, y la barra de fórmulas, resaltada, muestra la fórmula con el guion entre comillas.",
              "hoja": {
                "columns": [
                  "Y",
                  "Z"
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
                        "ref": "Y1",
                        "selected": true,
                        "tabla": null,
                        "value": "C1 - Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "Z1",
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
                        "ref": "Y2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "Z2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "Y1",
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
                  "valor": "Y1"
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
                  "valor": "=Customers!A2&\" - \"&Customers!B2"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "Se juntan tres partes: C1, el guion con sus espacios y Ana."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear etiqueta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres la etiqueta «Marta (Spain)» con el nombre de B4 y el país de C4 de Customers. ¿Qué fórmula escribes?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "concatenacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar & para sumar. "
          },
          {
            "type": "inlineCode",
            "value": "=2&3"
          },
          {
            "type": "text",
            "value": " da 23, un texto, no 5. Para sumar se usa +."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-y-operadores/concatenacion-con",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El signo & es pegamento: junta lo que tiene a la izquierda con lo que tiene a la derecha, sin añadir espacios."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las filas 2 a 4 de Customers, con el código, el nombre y el país. Al unir A2, un guion entre espacios y B2 sale la etiqueta C1 - Ana.",
          "operacion": "A2 & \" - \" & B2",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "A · customer_id",
                  "resaltada": false
                },
                {
                  "nombre": "B · name",
                  "resaltada": false
                },
                {
                  "nombre": "C · country",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  },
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
                ]
              ],
              "nombre": "Customers"
            },
            {
              "columnas": [
                {
                  "nombre": "resultado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C1 - Ana"
                  }
                ]
              ],
              "nombre": "etiqueta"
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
            "value": "A unir en un solo texto lo que hay en varias celdas, con el signo &."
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
            "value": "Quieres una etiqueta como «C1 - Ana», con el código y el nombre de cada cliente de Customers juntos."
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
            "value": "& pega lo de cada lado tal cual."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Todo texto que escribes tú va entre comillas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para sumar, +; para unir, &."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "C2C3, todo junto."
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
            "value": "=Customers!B4&\" (\"&Customers!C4&\")\""
          },
          {
            "type": "text",
            "value": ". Los paréntesis y el espacio van entre comillas porque son texto que escribes tú."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "concatenar",
      "concatena"
    ],
    "titulo": "Concatenación con &"
  },
  "analisis-de-datos/excel/formulas-y-operadores/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambias E2 de Sales de 2 a 3. ¿Qué muestra ahora U1 de Scratch?"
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
            "value": "Según la ayuda de Excel, una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "fórmula"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " empieza siempre con el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "signo igual"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (=). Puede llevar números escritos tal cual, como 2, y referencias a celdas, como A2, que toman su valor."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para usar una celda de otra hoja, escribe la hoja, un signo de exclamación y la celda: "
          },
          {
            "type": "inlineCode",
            "value": "Sales!E2"
          },
          {
            "type": "text",
            "value": " es E2 de la hoja Sales."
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
                        "value": "En Scratch, escribe U1 en el cuadro de nombres y pulsa Entrar."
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
                        "value": "Escribe esta fórmula. El asterisco (*) multiplica:"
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
              "code": "=Sales!E2*Sales!F2",
              "exampleId": "analisis-de-datos/excel/formulas-y-operadores/definicion/1",
              "exampleTitle": "Calcular importe",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Probar, el botón de debajo del código, abre una hoja de práctica aparte con la fórmula ya escrita. Tu archivo no cambia."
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
                        "value": "Pulsa Entrar y vuelve a hacer clic en U1."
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
        "id": "analisis-de-datos/excel/formulas-y-operadores/definicion/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. U1, seleccionada, muestra 200, y la barra de fórmulas, resaltada, muestra =Sales!E2*Sales!F2.",
              "hoja": {
                "columns": [
                  "U",
                  "V"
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
                        "ref": "U1",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "V1",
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
                        "ref": "U2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "V2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "U1",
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
                  "valor": "U1"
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
                  "valor": "=Sales!E2*Sales!F2"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "U1 muestra 200, el mismo importe que I2 de Sales."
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
            "value": "Quieres en U2 el importe del pedido 102, que está en la fila 3 de Sales. ¿Qué fórmula escribes y qué resultado esperas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "formula",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar el signo igual. Si escribes "
          },
          {
            "type": "inlineCode",
            "value": "Sales!E2*Sales!F2"
          },
          {
            "type": "text",
            "value": " sin =, Excel lo guarda como texto: la celda muestra esas letras y no calcula nada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-y-operadores/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una fórmula es una receta que la celda guarda. La celda enseña el plato, el resultado; la receta se lee en la barra de fórmulas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La cantidad de E2, 2, y el precio de F2, 100, entran en la fórmula que guarda U1. La fórmula los multiplica y U1 muestra 200.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "E2 de Sales · 2 y F2 de Sales · 100"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "E2 de Sales · 2 y F2 de Sales · 100",
                  "hasta": "U1 guarda =Sales!E2*Sales!F2",
                  "rotulo": "entran"
                }
              ],
              "nodos": [
                {
                  "rotulo": "U1 guarda =Sales!E2*Sales!F2"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "U1 guarda =Sales!E2*Sales!F2",
                  "hasta": "U1 se ve 200",
                  "rotulo": "multiplica"
                }
              ],
              "nodos": [
                {
                  "rotulo": "U1 se ve 200"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "E2 de Sales · 2 y F2 de Sales · 100 → U1 guarda =Sales!E2*Sales!F2: entran",
            "U1 guarda =Sales!E2*Sales!F2 → U1 se ve 200: multiplica"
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
            "value": "A escribir una fórmula: una cuenta que Excel hace con los valores de otras celdas."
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
            "value": "En Sales, el importe de cada pedido es la cantidad (columna E) por el precio (columna F). Hacer cada cuenta a mano es lento, y si cambia una cantidad tendrías que rehacerla."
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
            "value": "Sin = al principio, Excel no calcula."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La celda enseña el resultado; la barra, la cuenta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si cambia un dato, el resultado cambia solo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/informaci%C3%B3n-general-sobre-f%C3%B3rmulas-en-excel-ecfdc708-9162-49e8-b993-c311f47ca173",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "300: la fórmula vuelve a calcular con el valor nuevo. Después pulsa Ctrl+Z para dejar E2 en 2."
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
            "value": "=Sales!E3*Sales!F3"
          },
          {
            "type": "text",
            "value": ". E3 vale 1 y F3 vale 300, así que U2 muestra 300, igual que I3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "fórmula",
      "signo igual"
    ],
    "titulo": "Fórmulas y operadores"
  },
  "analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Targets guarda la meta de cada mes en la columna B (target) y lo logrado en la C (actual). En enero, fila 2, la meta es 600 y lo logrado, 500. ¿Qué fórmula da cuánto faltó, y qué resultado?"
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
            "value": "Según la ayuda de Excel, los "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "operadores aritméticos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " hacen las operaciones básicas: + suma, - resta, * multiplica, / divide y ^ eleva a una potencia. El signo % convierte un número en porcentaje: 90% vale 0.9."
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
                "value": "Con un 10% de descuento, pagas el 90% del importe."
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
                        "value": "En Scratch, ve a V1 con el cuadro de nombres."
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
                        "value": "Escribe esta fórmula y pulsa Entrar:"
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
              "code": "=Sales!I2*90%",
              "exampleId": "analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos/1",
              "exampleTitle": "Aplicar descuento",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos/1",
        "resultado": [
          {
            "datos": {
              "code": "180",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. V1, seleccionada, muestra 180, y la barra de fórmulas, resaltada, muestra =Sales!I2*90%.",
              "hoja": {
                "columns": [
                  "V",
                  "W"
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
                        "ref": "V1",
                        "selected": true,
                        "tabla": null,
                        "value": "180"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "W1",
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
                        "ref": "V2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "W2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "V1",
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
                  "valor": "V1"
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
                  "valor": "=Sales!I2*90%"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "El 90% de 200 es 180. Según el formato de número de V1, puedes ver 180 o $180.00."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Aplicar descuento"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 106, en la fila 7 de Sales, costó 200 (I7) por 4 unidades (E7). ¿Qué fórmula da el precio de cada unidad?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "operador-aritmetico",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar el signo %. "
          },
          {
            "type": "inlineCode",
            "value": "=Sales!I2*90"
          },
          {
            "type": "text",
            "value": " multiplica por 90, no por 0.9, y da 18000 en lugar de 180."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los operadores son los botones de una calculadora escritos con el teclado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Seis operadores con un ejemplo cada uno. Más suma, 3 más 3 da 6. Menos resta, 3 menos 1 da 2. Asterisco multiplica, 3 por 3 da 9. Barra divide, 6 entre 3 da 2. Acento circunflejo eleva, 2 elevado a 3 da 8. Porcentaje divide entre 100, el 10% de 200 da 20.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tecla",
                  "resaltada": false
                },
                {
                  "nombre": "hace",
                  "resaltada": false
                },
                {
                  "nombre": "ejemplo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "+"
                  },
                  {
                    "resaltada": false,
                    "valor": "suma"
                  },
                  {
                    "resaltada": false,
                    "valor": "=3+3 → 6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "-"
                  },
                  {
                    "resaltada": false,
                    "valor": "resta"
                  },
                  {
                    "resaltada": false,
                    "valor": "=3-1 → 2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "*"
                  },
                  {
                    "resaltada": false,
                    "valor": "multiplica"
                  },
                  {
                    "resaltada": false,
                    "valor": "=3*3 → 9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "/"
                  },
                  {
                    "resaltada": false,
                    "valor": "divide"
                  },
                  {
                    "resaltada": false,
                    "valor": "=6/3 → 2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "^"
                  },
                  {
                    "resaltada": false,
                    "valor": "eleva"
                  },
                  {
                    "resaltada": false,
                    "valor": "=2^3 → 8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "%"
                  },
                  {
                    "resaltada": false,
                    "valor": "entre 100"
                  },
                  {
                    "resaltada": false,
                    "valor": "=200*10% → 20"
                  }
                ]
              ],
              "nombre": "operadores"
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
            "value": "A sumar, restar, multiplicar, dividir y sacar porcentajes en una fórmula."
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
            "value": "Quieres el importe del pedido 101 con un descuento del 10%, o cuánto faltó para la meta de enero. Son cuentas de calculadora, pero con los datos de la hoja."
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
            "value": "En el teclado, * es por y / es entre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El % divide entre 100 el número que lo lleva."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=Targets!B2-Targets!C2"
          },
          {
            "type": "text",
            "value": ", que da 100."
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
            "value": "=Sales!I7/Sales!E7"
          },
          {
            "type": "text",
            "value": ", que da 50: el mismo valor que F7, el precio por unidad."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "operador aritmético",
      "operadores aritméticos"
    ],
    "titulo": "Operadores aritméticos"
  },
  "analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis": {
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
            "value": "=10-4/2"
          },
          {
            "type": "text",
            "value": "? ¿Y "
          },
          {
            "type": "inlineCode",
            "value": "=(10-4)/2"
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
            "value": "Según la ayuda de Excel, cada operador tiene una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "prioridad"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ". Este es el orden, de primero a último:"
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
                    "value": "el signo "
                  },
                  {
                    "type": "inlineCode",
                    "value": "-"
                  },
                  {
                    "type": "text",
                    "value": " delante de un número, como en "
                  },
                  {
                    "type": "inlineCode",
                    "value": "-2"
                  },
                  {
                    "type": "text",
                    "value": ";"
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
                    "value": "%"
                  },
                  {
                    "type": "text",
                    "value": ";"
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
                    "value": "^"
                  },
                  {
                    "type": "text",
                    "value": ";"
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
                    "value": "*"
                  },
                  {
                    "type": "text",
                    "value": " y "
                  },
                  {
                    "type": "inlineCode",
                    "value": "/"
                  },
                  {
                    "type": "text",
                    "value": ", al mismo nivel;"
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
                    "value": "+"
                  },
                  {
                    "type": "text",
                    "value": " y "
                  },
                  {
                    "type": "inlineCode",
                    "value": "-"
                  },
                  {
                    "type": "text",
                    "value": ", al mismo nivel;"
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
                    "value": "&"
                  },
                  {
                    "type": "text",
                    "value": ";"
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
                    "value": "las comparaciones, como "
                  },
                  {
                    "type": "inlineCode",
                    "value": "="
                  },
                  {
                    "type": "text",
                    "value": " o "
                  },
                  {
                    "type": "inlineCode",
                    "value": ">"
                  },
                  {
                    "type": "text",
                    "value": "."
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
            "value": "Con el mismo nivel, Excel calcula de izquierda a derecha. Lo que escribes entre "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "paréntesis"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " se calcula primero."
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
                "value": "En Scratch, escribe la primera fórmula en X1 y la segunda en X2:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "=2+3*4\n=(2+3)*4",
              "exampleId": "analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis/1",
              "exampleTitle": "Comparar cálculos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis/1",
        "resultado": [
          {
            "datos": {
              "code": "14\n20",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. X1 muestra 14 y X2, seleccionada, muestra 20; la barra de fórmulas, resaltada, muestra =(2+3)*4.",
              "hoja": {
                "columns": [
                  "X",
                  "Y"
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
                        "ref": "X1",
                        "selected": false,
                        "tabla": null,
                        "value": "14"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "Y1",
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
                        "ref": "X2",
                        "selected": true,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "Y2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "X2",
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
                  "valor": "X2"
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
                  "valor": "=(2+3)*4"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "Los mismos números dan 14 o 20 según el orden."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comparar cálculos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres el importe medio de los pedidos 101 y 102, que están en I2 e I3 de Sales: súmalos y divide entre 2. ¿Qué fórmula escribes y qué da?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "prioridad-de-operadores",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar los paréntesis en un descuento sobre un total. "
          },
          {
            "type": "inlineCode",
            "value": "=Sales!I2+Sales!I3*90%"
          },
          {
            "type": "text",
            "value": " da 470: solo descuenta el segundo pedido. "
          },
          {
            "type": "inlineCode",
            "value": "=(Sales!I2+Sales!I3)*90%"
          },
          {
            "type": "text",
            "value": " da 450."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Como en la escuela: primero se multiplica y se divide, y después se suma y se resta. Lo que va entre paréntesis se hace antes que nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Sin paréntesis, Excel hace primero 3 por 4, 12, y suma 2, 14. Con paréntesis, hace primero 2 más 3, 5, y multiplica por 4, 20. La columna primero va resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fórmula",
                  "resaltada": false
                },
                {
                  "nombre": "primero",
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
                    "valor": "=2+3*4"
                  },
                  {
                    "resaltada": false,
                    "valor": "3*4 = 12"
                  },
                  {
                    "resaltada": false,
                    "valor": "14"
                  }
                ]
              ],
              "nombre": "sin paréntesis"
            },
            {
              "columnas": [
                {
                  "nombre": "fórmula",
                  "resaltada": false
                },
                {
                  "nombre": "primero",
                  "resaltada": true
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
                    "valor": "=(2+3)*4"
                  },
                  {
                    "resaltada": true,
                    "valor": "2+3 = 5"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ]
              ],
              "nombre": "con paréntesis"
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
            "value": "A saber qué parte de una fórmula calcula Excel primero, y a cambiar ese orden con paréntesis."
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
            "value": "Quieres el total de los pedidos 101 y 102 con un 10% de descuento. Si Excel calcula en otro orden del que piensas, el total sale mal y no te avisa."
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
            "value": "Multiplicar y dividir va antes que sumar y restar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si dudas, pon paréntesis: dicen qué va primero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "8 y 3. Sin paréntesis, Excel divide primero: 10 menos 2. Con paréntesis, resta primero: 6 entre 2."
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
            "value": "=(Sales!I2+Sales!I3)/2"
          },
          {
            "type": "text",
            "value": ", que da 250. Sin paréntesis, "
          },
          {
            "type": "inlineCode",
            "value": "=Sales!I2+Sales!I3/2"
          },
          {
            "type": "text",
            "value": " daría 350."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "prioridad",
      "paréntesis"
    ],
    "titulo": "Precedencia y paréntesis"
  }
};
