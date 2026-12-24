// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/funciones-numericas/abs-y-sign": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si las ventas fueran justo 600, ¿qué dos resultados obtendrías?"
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
            "value": "ABS devuelve el valor absoluto, la distancia al cero. SIGN (SIGNO) devuelve -1 si el valor es negativo, 0 si es cero y 1 si es positivo. Para interpretar el signo decide primero qué cantidad restas de cuál."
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
                        "value": "En Targets, la hoja de metas, B2 contiene la meta de enero, 600, y C2 lo logrado, 500. Calcula lo logrado menos la meta."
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
                        "value": "En A641 y A642 de Scratch usa la misma resta como único argumento de las funciones ABS y SIGN. Escribe una fórmula por celda. Pulsa Entrar después de cada una y selecciona A642."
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
              "code": "=ABS(Targets!C2-Targets!B2)\n=SIGN(Targets!C2-Targets!B2)",
              "exampleId": "analisis-de-datos/excel/funciones-numericas/abs-y-sign/1",
              "exampleTitle": "Medir la distancia a la meta",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-numericas/abs-y-sign/1",
        "resultado": [
          {
            "datos": {
              "code": "100\n-1",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A641 muestra 100 y A642 muestra -1. Con A642 seleccionada, la barra de fórmulas muestra =SIGN(Targets!C2-Targets!B2).",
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
                        "ref": "A641",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B641",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 641
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A642",
                        "selected": true,
                        "tabla": null,
                        "value": "-1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B642",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 642
                  }
                ],
                "selection": "A642",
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
                  "valor": "A642"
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
                  "valor": "=SIGN(Targets!C2-Targets!B2)"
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
                "value": "500 menos 600 da -100. La distancia es 100 y el signo es -1, por lo que faltaron 100. En la práctica se leen en A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Medir la distancia a la meta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En febrero B3 contiene una meta de 650 y C3 registra 700. Calcula la distancia y la dirección."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "distancia-y-signo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si escribes "
          },
          {
            "type": "inlineCode",
            "value": "=SIGN(Targets!B2-Targets!C2)"
          },
          {
            "type": "text",
            "value": " da 1. La resta invertida haría parecer que superaste la meta. Coloca primero lo logrado y después del signo menos, la meta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-numericas/abs-y-sign",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en una línea con el cero en el centro. Dos puntos a cien pasos del centro pueden estar en lados opuestos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fila resaltada muestra un cambio de menos 100. Las dos diferencias de cien unidades tienen la misma distancia al cero, pero signos opuestos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cambio",
                  "resaltada": false
                },
                {
                  "nombre": "distancia",
                  "resaltada": false
                },
                {
                  "nombre": "signo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "−100"
                  },
                  {
                    "resaltada": true,
                    "valor": "100"
                  },
                  {
                    "resaltada": true,
                    "valor": "−1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "diferencias"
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
            "value": "A separar el tamaño de una diferencia de la dirección del cambio."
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
            "value": "Las ventas se desviaron de la meta. Quieres responder cuánto faltó y si algún mes se vendió más de lo previsto."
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
            "value": "La distancia responde cuánto. El signo responde de qué lado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/abs-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cero y cero. La resta es 0 y el punto no queda a ningún lado del centro."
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
            "value": "=ABS(Targets!C3-Targets!B3)"
          },
          {
            "type": "text",
            "value": " da 50 y "
          },
          {
            "type": "inlineCode",
            "value": "=SIGN(Targets!C3-Targets!B3)"
          },
          {
            "type": "text",
            "value": " da 1. La resta positiva indica que se vendieron 50 más de lo previsto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "ABS",
      "SIGN",
      "SIGNO",
      "valor absoluto"
    ],
    "titulo": "ABS y SIGN"
  },
  "analisis-de-datos/excel/funciones-numericas/ceiling-math-y-floor-math": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con un pedido exacto de diez etiquetas, ¿se compraría algo de más usando la primera fórmula?"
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
            "value": "Un múltiplo de 5 se obtiene multiplicando 5 por un entero. Con los ajustes habituales, CEILING.MATH (MULTIPLO.SUPERIOR.MAT) da el menor múltiplo que alcanza o supera la cantidad y FLOOR.MATH (MULTIPLO.INFERIOR.MAT) el mayor que no la supera. Aquí usamos cantidades positivas y un segundo argumento que indica el tamaño del paquete."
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
                        "value": "En Scratch escribe las fórmulas en A651 y A652, una en cada celda. Primero indica las doce etiquetas que buscas y después las cinco que trae cada paquete."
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
                        "value": "Pulsa Entrar después de cada fórmula y selecciona A652."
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
              "code": "=CEILING.MATH(12,5)\n=FLOOR.MATH(12,5)",
              "exampleId": "analisis-de-datos/excel/funciones-numericas/ceiling-math-y-floor-math/1",
              "exampleTitle": "Pedir paquetes completos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-numericas/ceiling-math-y-floor-math/1",
        "resultado": [
          {
            "datos": {
              "code": "15\n10",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A651 muestra 15 y A652 muestra 10. Con A652 seleccionada, la barra de fórmulas muestra =FLOOR.MATH(12,5).",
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
                        "ref": "A651",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B651",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 651
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A652",
                        "selected": true,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B652",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 652
                  }
                ],
                "selection": "A652",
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
                  "valor": "A652"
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
                  "valor": "=FLOOR.MATH(12,5)"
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
                "value": "La opción superior da 15 etiquetas, tres más de las que necesitas. La inferior da 10 y faltarían dos. En la práctica se muestran en A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Pedir paquetes completos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora necesitas 23 botellas y cada paquete trae cuatro. ¿Qué cantidades quedan a ambos lados y cuál elegirías para cubrir el pedido?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "ajuste-a-multiplos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Interpretar el 15 como número de paquetes haría que compraras 75 etiquetas. La respuesta viene en etiquetas. Divide 15 entre 5 para conocer los tres paquetes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-numericas/ceiling-math-y-floor-math",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuenta de cinco en cinco. La cantidad 12 queda entre dos opciones de compra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera opción que alcanza para doce es la fila resaltada con tres paquetes y quince etiquetas. Dos paquetes dan diez.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "paquetes",
                  "resaltada": false
                },
                {
                  "nombre": "etiquetas",
                  "resaltada": false
                },
                {
                  "nombre": "¿alcanzan?",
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
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "15"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "paquetes de cinco"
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
            "value": "A ajustar una cantidad al siguiente paquete permitido o al anterior."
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
            "value": "Necesitas doce etiquetas y la tienda solo vende paquetes de cinco. ¿Cuántas etiquetas tendrás que comprar? ¿Cuántas podrías comprar sin sobrepasar doce?"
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
            "value": "Usa la misma unidad para la necesidad, el tamaño del paquete y el resultado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/ceiling-math-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. Diez ya es múltiplo de cinco y ambas fórmulas devuelven 10."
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
            "value": "=CEILING.MATH(23,4)"
          },
          {
            "type": "text",
            "value": " da 24 y "
          },
          {
            "type": "inlineCode",
            "value": "=FLOOR.MATH(23,4)"
          },
          {
            "type": "text",
            "value": " da 20. Elegiría 24 botellas porque seis paquetes alcanzan y cinco se quedan cortos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "CEILING.MATH",
      "FLOOR.MATH",
      "MULTIPLO.SUPERIOR.MAT",
      "MULTIPLO.INFERIOR.MAT",
      "múltiplo",
      "múltiplos"
    ],
    "titulo": "CEILING.MATH y FLOOR.MATH"
  },
  "analisis-de-datos/excel/funciones-numericas/definicion": {
    "anticipa": [
      "funcion-round"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si todos pagan lo mismo, ¿alcanza para cubrir la cuenta? ¿Cómo la completarías?"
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
                "value": "Redondear"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es aproximar un número a una precisión elegida, por ejemplo a dos cifras después del punto. Con la función ROUND (REDONDEAR) el primer argumento es el número y el segundo indica cuántos decimales conservar si es positivo. El resultado se puede usar en otros cálculos."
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
                        "value": "En Scratch, la hoja de práctica, selecciona A611. Escribe la fórmula de abajo. La barra "
                      },
                      {
                        "type": "inlineCode",
                        "value": "/"
                      },
                      {
                        "type": "text",
                        "value": " divide 100 entre 3. Después de la coma, el 2 indica dos cifras decimales porque un peso tiene cien centavos."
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
              "code": "=ROUND(100/3,2)",
              "exampleId": "analisis-de-datos/excel/funciones-numericas/definicion/1",
              "exampleTitle": "Repartir una cuenta en centavos",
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
                        "value": "Pulsa Entrar y selecciona A611 para comparar el pago con la fórmula."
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
        "id": "analisis-de-datos/excel/funciones-numericas/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "33.33",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A611 muestra 33.33. Con A611 seleccionada, la barra de fórmulas muestra =ROUND(100/3,2).",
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
                        "ref": "A611",
                        "selected": true,
                        "tabla": null,
                        "value": "33.33"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B611",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 611
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A612",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B612",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 612
                  }
                ],
                "selection": "A611",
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
                  "valor": "A611"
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
                  "valor": "=ROUND(100/3,2)"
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
                "value": "100 entre 3 empieza por 33.333. La tercera cifra decimal es 3. Al ser menor que 5, se conservan los dos primeros decimales sin subir el último. El pago queda en 33.33."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Repartir una cuenta en centavos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuatro personas reparten 37 pesos por igual. ¿Cómo calculas el importe de cada pago con dos decimales y compruebas el total?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "redondeo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mostrar dos decimales en el formato de número solo cambia la apariencia. Con "
          },
          {
            "type": "inlineCode",
            "value": "=100/3*3"
          },
          {
            "type": "text",
            "value": " se recuperan 100, mientras que "
          },
          {
            "type": "inlineCode",
            "value": "=ROUND(100/3,2)*3"
          },
          {
            "type": "text",
            "value": " da 99.99. Redondea dentro de la fórmula si quieres usar el importe cobrado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-numericas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina las dos cantidades posibles más cercanas. Entre 33.33 y 33.34, el reparto exacto queda más cerca de la primera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con 33.33 por persona falta un centavo para 100. Con 33.34 sobran dos. La primera opción, resaltada, es la más cercana.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cada pago",
                  "resaltada": false
                },
                {
                  "nombre": "total",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "33.33"
                  },
                  {
                    "resaltada": true,
                    "valor": "99.99"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "33.34"
                  },
                  {
                    "resaltada": false,
                    "valor": "100.02"
                  }
                ]
              ],
              "nombre": "tres pagos iguales"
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
            "value": "En la práctica web la primera fórmula se escribe en A1 de Scratch. Si hay más, se colocan en A11 y A21. Las direcciones de los pasos permiten conservar cada ejemplo en tu libro de Excel."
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
            "value": "A elegir cuántas cifras decimales conservar al calcular un importe."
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
            "value": "Tres personas comparten una cuenta de 100 pesos. Al dividir, los treses después del punto no terminan. Necesitas indicar una cantidad que puedas cobrar en centavos."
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
            "value": "Decide en qué momento se fijan los centavos. El momento puede cambiar el total."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/round-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los tres pagos suman 99.99. Faltaría un centavo. Con dos pagos de 33.33 y uno de 33.34 se llega a 100."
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
            "value": "=ROUND(37/4,2)"
          },
          {
            "type": "text",
            "value": " devuelve 9.25. Al multiplicar por cuatro se obtienen exactamente 37 pesos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "redondeo",
      "redondear",
      "función numérica",
      "funciones numéricas"
    ],
    "titulo": "Funciones numéricas"
  },
  "analisis-de-datos/excel/funciones-numericas/int-y-trunc": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si la temperatura sube a 2.7 grados, ¿seguirán siendo diferentes los resultados?"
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
            "value": "INT (ENTERO) devuelve el mayor entero que no supera al número. TRUNC (TRUNCAR), sin segundo argumento, quita los decimales y se acerca a cero. Puedes indicar cuántas cifras decimales conservar en un segundo argumento."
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
                        "value": "En A631 y A632 de Scratch escribe una fórmula por celda. Incluye el signo menos en las dos para representar la misma temperatura."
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
                        "value": "Pulsa Entrar tras cada fórmula y selecciona A632 para ver qué hizo TRUNC."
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
              "code": "=INT(-2.7)\n=TRUNC(-2.7)",
              "exampleId": "analisis-de-datos/excel/funciones-numericas/int-y-trunc/1",
              "exampleTitle": "Comparar dos formas de quitar decimales",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-numericas/int-y-trunc/1",
        "resultado": [
          {
            "datos": {
              "code": "-3\n-2",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A631 muestra -3 y A632 muestra -2. Con A632 seleccionada, la barra de fórmulas muestra =TRUNC(-2.7).",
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
                        "ref": "A631",
                        "selected": false,
                        "tabla": null,
                        "value": "-3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B631",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 631
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A632",
                        "selected": true,
                        "tabla": null,
                        "value": "-2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B632",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 632
                  }
                ],
                "selection": "A632",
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
                  "valor": "A632"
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
                  "valor": "=TRUNC(-2.7)"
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
                "value": "INT da -3 porque -2 ya supera a -2.7. La franja empieza en -3 y llega hasta antes de -2. TRUNC conserva el signo y el 2 al quitar la parte decimal. En la web se usan A1 y A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comparar dos formas de quitar decimales"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un sensor marca -4.98. ¿Cómo conservas solo una cifra decimal sin redondear y qué entero inicia su franja?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "enteros-sin-decimales",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=TRUNC(-0.4)"
          },
          {
            "type": "text",
            "value": " devuelve 0. Con eso asignarías una temperatura bajo cero a la franja que empieza en cero. Usa "
          },
          {
            "type": "inlineCode",
            "value": "=INT(-0.4)"
          },
          {
            "type": "text",
            "value": " para obtener -1."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-numericas/int-y-trunc",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una regla de temperaturas. De izquierda a derecha aparecen -3, luego -2.7 y luego -2. Bajar hasta el entero de la izquierda y borrar la parte decimal te llevan a dos puntos distintos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fila resaltada sitúa −2.7 entre −3 y −2. Hacia abajo se llega a −3 y hacia el cero se llega a −2. Para 2.7 se llega a 2 en ambos casos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lectura",
                  "resaltada": false
                },
                {
                  "nombre": "inferior",
                  "resaltada": false
                },
                {
                  "nombre": "sin decimales",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "−2.7"
                  },
                  {
                    "resaltada": true,
                    "valor": "−3"
                  },
                  {
                    "resaltada": true,
                    "valor": "−2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2.7"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "temperatura"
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
            "value": "A elegir si necesitas el entero inferior o solo quitar la parte decimal."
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
            "value": "Un termómetro registra -2.7 grados. Quieres identificar la franja de un grado que empieza en un entero y contiene esa temperatura."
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
            "value": "Cuando hay números negativos, distingue bajar un escalón de acercarte al cero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/trunc-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. Las dos funciones dan 2. Para este número positivo, quitar los decimales también lleva al entero inferior."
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
            "value": "=TRUNC(-4.98,1)"
          },
          {
            "type": "text",
            "value": " deja -4.9 porque corta después del 9. "
          },
          {
            "type": "inlineCode",
            "value": "=INT(-4.98)"
          },
          {
            "type": "text",
            "value": " da -5, el entero inmediatamente inferior."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "INT",
      "ENTERO",
      "TRUNC",
      "TRUNCAR",
      "truncar"
    ],
    "titulo": "INT y TRUNC"
  },
  "analisis-de-datos/excel/funciones-numericas/mod-y-quotient": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si apartas las dos piezas sueltas, ¿qué resultados dan las fórmulas con 15 piezas?"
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
            "value": "Con enteros positivos, QUOTIENT (COCIENTE) devuelve el cociente entero, la cantidad de grupos completos. MOD (RESIDUO) devuelve el resto, las unidades que quedan fuera de esos grupos. Las dos funciones reciben dos argumentos separados por una coma. Primero va el total y después el tamaño del grupo."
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
                        "value": "En A661 y A662 de Scratch escribe una fórmula por celda. Usa 17 como total y 5 como capacidad en las dos."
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
                        "value": "Pulsa Entrar tras cada fórmula y selecciona A662. Lee las cajas en la primera celda y las piezas sueltas en la segunda."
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
              "code": "=QUOTIENT(17,5)\n=MOD(17,5)",
              "exampleId": "analisis-de-datos/excel/funciones-numericas/mod-y-quotient/1",
              "exampleTitle": "Distribuir unidades en cajas",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-numericas/mod-y-quotient/1",
        "resultado": [
          {
            "datos": {
              "code": "3\n2",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A661 muestra 3 y A662 muestra 2. Con A662 seleccionada, la barra de fórmulas muestra =MOD(17,5).",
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
                        "ref": "A661",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B661",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 661
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A662",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B662",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 662
                  }
                ],
                "selection": "A662",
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
                  "valor": "A662"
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
                  "valor": "=MOD(17,5)"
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
                "value": "Tres cajas por cinco piezas suman 15. Las otras dos completan las 17 iniciales. La práctica web presenta 3 en A1 y 2 en A11."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Distribuir unidades en cajas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con 23 piezas y cajas de seis, calcula cuántas se llenan y cuántas piezas quedan."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "reparto-con-resto",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=MOD(17,0)"
          },
          {
            "type": "text",
            "value": " muestra "
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": " (división entre cero). Una caja de capacidad cero no sirve para repartir."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con una capacidad de cinco quedan dos piezas sueltas. Una capacidad de cero, resaltada, provoca el aviso #DIV/0! en lugar de un recuento. Comprueba la capacidad antes de dividir.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "piezas",
                  "resaltada": false
                },
                {
                  "nombre": "capacidad",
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
                    "valor": "17"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "2 sueltas"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "17"
                  },
                  {
                    "resaltada": true,
                    "valor": "0"
                  },
                  {
                    "resaltada": true,
                    "valor": "#DIV/0!"
                  }
                ]
              ],
              "nombre": "capacidad de la caja"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-numericas/mod-y-quotient",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quita un grupo de cinco cada vez hasta que queden menos de cinco piezas. Cuenta cuántos grupos formaste y qué quedó en la mesa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Después de llenar tres cajas quedan dos piezas, la fila resaltada. Con dos piezas no se llena una cuarta caja.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cajas llenas",
                  "resaltada": false
                },
                {
                  "nombre": "guardadas",
                  "resaltada": false
                },
                {
                  "nombre": "sueltas",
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
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "15"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "cajas de cinco"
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
            "value": "A contar cuántas cajas completas puedes llenar y cuántas unidades sobran."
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
            "value": "Tienes 17 piezas y cajas con espacio para cinco. Quieres enviar solo cajas llenas y reservar las piezas sueltas."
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
            "value": "Para comprobar el reparto, multiplica las cajas llenas por su capacidad y añade las piezas sueltas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/mod-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres cajas y cero piezas sueltas porque 15 es exactamente tres veces cinco."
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
            "value": "=QUOTIENT(23,6)"
          },
          {
            "type": "text",
            "value": " da 3 y "
          },
          {
            "type": "inlineCode",
            "value": "=MOD(23,6)"
          },
          {
            "type": "text",
            "value": " da 5. Al juntar 18 piezas en cajas y 5 sueltas recuperas 23."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "MOD",
      "RESIDUO",
      "QUOTIENT",
      "COCIENTE",
      "cociente entero",
      "residuo de una división"
    ],
    "titulo": "MOD y QUOTIENT"
  },
  "analisis-de-datos/excel/funciones-numericas/round-roundup-y-rounddown": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cómo quedaría 12.341 si la primera fórmula usara esa cantidad en lugar de 12.346?"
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
            "value": "ROUND (REDONDEAR) elige el más cercano. En un empate se aleja de cero. ROUNDUP (REDONDEAR.MAS) se aleja de cero y ROUNDDOWN (REDONDEAR.MENOS) se acerca a cero si hay cifras que descartar distintas de cero. Con la precisión indicada eliges cuántas cifras decimales conservar. Las tres reciben un número y una precisión. Con 0 ajustan al entero."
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
                        "value": "En A621, A622 y A623 de Scratch escribe una fórmula por celda. En las tres conserva dos decimales. Distingue el 6, el 1 y el 9 que siguen a 12.34."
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
                        "value": "Pulsa Entrar tras cada línea y selecciona A623 para revisar el caso que se acerca a cero."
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
              "code": "=ROUND(12.346,2)\n=ROUNDUP(12.341,2)\n=ROUNDDOWN(12.349,2)",
              "exampleId": "analisis-de-datos/excel/funciones-numericas/round-roundup-y-rounddown/1",
              "exampleTitle": "Escoger cómo redondear",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/funciones-numericas/round-roundup-y-rounddown/1",
        "resultado": [
          {
            "datos": {
              "code": "12.35\n12.35\n12.34",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A621 muestra 12.35, A622 muestra 12.35 y A623 muestra 12.34. Con A623 seleccionada, la barra de fórmulas muestra =ROUNDDOWN(12.349,2).",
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
                        "ref": "A621",
                        "selected": false,
                        "tabla": null,
                        "value": "12.35"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B621",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 621
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A622",
                        "selected": false,
                        "tabla": null,
                        "value": "12.35"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B622",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 622
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A623",
                        "selected": true,
                        "tabla": null,
                        "value": "12.34"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B623",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 623
                  }
                ],
                "selection": "A623",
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
                  "valor": "A623"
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
                  "valor": "=ROUNDDOWN(12.349,2)"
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
                "value": "ROUND lleva 12.346 al valor más próximo, 12.35. ROUNDUP lleva 12.341 a 12.35 aunque la diferencia sea solo 0.001. ROUNDDOWN corta 12.349 en 12.34. La práctica web usa A1, A11 y A21."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Escoger cómo redondear"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Redondea -2.5 al entero más próximo y luego hacia cero. ¿Qué dos números se obtienen?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-round",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ROUNDUP(-2.1,0)"
          },
          {
            "type": "text",
            "value": " da -3. En un número negativo alejarse de cero significa ir a un número menor. Para obtener -2 usa ROUNDDOWN."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/funciones-numericas/round-roundup-y-rounddown",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Marca dos medidas vecinas. Para 12.341 metros, elegir la más cercana da 12.34. Si hay que cubrir todo el pedido tendrás que cortar 12.35."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "12.341 está más cerca de 12.34. Para cubrir toda la longitud, la fila resaltada sube a 12.35.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "regla",
                  "resaltada": false
                },
                {
                  "nombre": "metros",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "más cerca"
                  },
                  {
                    "resaltada": false,
                    "valor": "12.34"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "sin quedarse corto"
                  },
                  {
                    "resaltada": true,
                    "valor": "12.35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sin pasarse"
                  },
                  {
                    "resaltada": false,
                    "valor": "12.34"
                  }
                ]
              ],
              "nombre": "corte de 12.341 metros"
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
            "value": "A distinguir el valor más cercano de un ajuste obligado hacia el cero o en sentido contrario."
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
            "value": "Una máquina corta tela con dos decimales de metro. A veces se busca la medida más cercana y otras veces interesa que nunca falte tela."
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
            "value": "Cuando el dato sea negativo, decide si quieres un valor más cerca o más lejos de cero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/round-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Daría 12.34. Para ROUND, la primera cifra descartada es 1 y el valor más cercano es el inferior."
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
            "value": "=ROUND(-2.5,0)"
          },
          {
            "type": "text",
            "value": " da -3 porque el empate se resuelve alejándose de cero. "
          },
          {
            "type": "inlineCode",
            "value": "=ROUNDDOWN(-2.5,0)"
          },
          {
            "type": "text",
            "value": " da -2 porque descarta la parte decimal."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "ROUND",
      "REDONDEAR",
      "ROUNDUP",
      "REDONDEAR.MAS",
      "ROUNDDOWN",
      "REDONDEAR.MENOS"
    ],
    "titulo": "ROUND, ROUNDUP y ROUNDDOWN"
  }
};
