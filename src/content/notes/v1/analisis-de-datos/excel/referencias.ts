// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/referencias/absolutas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Copias C32 en D32, una columna a la derecha. ¿Qué fórmula queda y qué muestra?"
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
                "value": "referencia absoluta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", como "
          },
          {
            "type": "inlineCode",
            "value": "$A$1"
          },
          {
            "type": "text",
            "value": ", no se ajusta al copiar la fórmula. Para escribirla, pon $ delante de la columna y de la fila, o selecciona la referencia en la barra de fórmulas y pulsa F4. En muchos portátiles, F4 se pulsa junto con otra tecla (Fn)."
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
                        "value": "En Scratch, escribe 10% en A31, 200 en B32 y 300 en B33."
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
                        "value": "En C32, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B32*$A$31"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
                        "value": "Copia C32 y pégala en C33."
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
        "id": "analisis-de-datos/excel/referencias/absolutas/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar y pegar. A31 muestra 10%, B32 y B33 muestran 200 y 300, y C32 y C33 muestran 20 y 30. C33 está seleccionada y la barra de fórmulas, resaltada, muestra =B33*$A$31.",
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
                        "ref": "A31",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B31",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C31",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 31
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A32",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B32",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C32",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      }
                    ],
                    "fija": false,
                    "number": 32
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A33",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B33",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C33",
                        "selected": true,
                        "tabla": null,
                        "value": "30"
                      }
                    ],
                    "fija": false,
                    "number": 33
                  }
                ],
                "selection": "C33",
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
                  "valor": "C33"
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
                  "valor": "=B33*$A$31"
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
                "value": "B32 pasó a B33, pero $A$31 no se movió: las dos filas usan el mismo 10%."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Aplicar un descuento fijo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En E31 escribes 1.5, un tipo de cambio. Quieres en F32 y F33 cada importe de B multiplicado por E31. ¿Qué escribes en F32 antes de copiarla a F33, y qué valores salen?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "referencia-absoluta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner $ en todas las referencias por si acaso. Con "
          },
          {
            "type": "inlineCode",
            "value": "=$B$32*$A$31"
          },
          {
            "type": "text",
            "value": ", la copia de C33 vuelve a usar B32 y muestra 20 en lugar de 30."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/referencias/absolutas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El $ es un clavo: sujeta lo que va justo detrás. $A fija la columna A, y $31, la fila 31."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Sin $, la copia de C33 apunta a A32, que está vacía, y da 0. Con $A$31, la copia sigue en A31 y da 30, que va resaltado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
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
                    "valor": "C32"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B32*A31"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C33"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B33*A32"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ]
              ],
              "nombre": "copiada sin $"
            },
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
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
                    "valor": "C32"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B32*$A$31"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "C33"
                  },
                  {
                    "resaltada": true,
                    "valor": "=B33*$A$31"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "copiada con $"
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
            "value": "A fijar una referencia con el signo $ para que no se mueva al copiar la fórmula."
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
            "value": "En Scratch, A31 guarda un descuento del 10% y B32:B33, dos importes. Quieres el descuento de cada importe. Si copias la fórmula, la referencia al 10% se mueve y deja de apuntar a A31."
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
            "value": "Fija con $ solo lo que debe quedarse quieto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "F4 pone los $ por ti."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=C32*$A$31"
          },
          {
            "type": "text",
            "value": ", que da 2: la parte relativa se movió de B a C y el 10% siguió fijo."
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
            "value": "=B32*$E$31"
          },
          {
            "type": "text",
            "value": ". Al copiarla a F33 queda "
          },
          {
            "type": "inlineCode",
            "value": "=B33*$E$31"
          },
          {
            "type": "text",
            "value": ": salen 300 y 450."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "referencia absoluta",
      "referencias absolutas"
    ],
    "titulo": "Absolutas"
  },
  "analisis-de-datos/excel/referencias/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Copias A21 y lo pegas en B21 con Pegado especial, eligiendo pegar solo los valores. Después escribes 250 en I2 de Sales. ¿Qué muestran A21 y B21?"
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
            "value": "Según la ayuda de Excel, una referencia identifica una celda o un rango e indica a Excel dónde buscar los valores que usa una fórmula. Una fórmula que es solo una referencia, como "
          },
          {
            "type": "inlineCode",
            "value": "=Sales!I2"
          },
          {
            "type": "text",
            "value": ", "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "enlaza"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " dos celdas: si cambia I2, cambia también la celda de la fórmula."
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
                        "value": "En Scratch, ve a A21 con el cuadro de nombres. Las filas de arriba ya tienen tus pruebas."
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
              "code": "=Sales!I2",
              "exampleId": "analisis-de-datos/excel/referencias/definicion/1",
              "exampleTitle": "Leer un importe",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/referencias/definicion/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A21, seleccionada, muestra 200, y la barra de fórmulas, resaltada, muestra =Sales!I2.",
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
                        "ref": "A21",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B21",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 21
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A22",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B22",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 22
                  }
                ],
                "selection": "A21",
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
                  "valor": "A21"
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
                  "valor": "=Sales!I2"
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
                "value": "A21 toma el 200 de I2. Si ves $200.00, el formato de número es el mismo que el de I2."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer un importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En C21 de Scratch quieres el nombre del tercer cliente, que está en B4 de Customers. ¿Qué escribes y qué se ve?"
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
          "descripcion": "Excel en la hoja Customers. La columna A guarda los códigos C1, C2 y C3, y la columna B los nombres Ana, Luis y Marta, en las filas 2 a 4.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Customers",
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
                    "selected": true,
                    "tabla": null,
                    "value": "customer_id"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "name"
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
                    "value": "C1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "Ana"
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
                    "value": "C2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Luis"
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
                    "value": "C3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "Marta"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "A1",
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
              "valor": "A1"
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
              "valor": "customer_id"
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
              "activa": "Customers",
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
      }
    ],
    "ensena": "enlazar-celdas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el número a mano para ir más rápido. Si en A21 escribes 200 en lugar de "
          },
          {
            "type": "inlineCode",
            "value": "=Sales!I2"
          },
          {
            "type": "text",
            "value": ", nada avisa cuando Sales cambia: el dato de Scratch queda mal sin que lo notes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/referencias/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una referencia es como una ventana a otra celda: no guarda una copia, mira lo que hay al otro lado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "A21 de Scratch guarda la fórmula =Sales!I2, que mira I2 de Sales. Por eso A21 muestra 200, lo mismo que I2.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "I2 de Sales · 200"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "I2 de Sales · 200",
                  "hasta": "A21 de Scratch guarda =Sales!I2",
                  "rotulo": "mira"
                }
              ],
              "nodos": [
                {
                  "rotulo": "A21 de Scratch guarda =Sales!I2"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "A21 de Scratch guarda =Sales!I2",
                  "hasta": "A21 se ve 200",
                  "rotulo": "muestra"
                }
              ],
              "nodos": [
                {
                  "rotulo": "A21 se ve 200"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "I2 de Sales · 200 → A21 de Scratch guarda =Sales!I2: mira",
            "A21 de Scratch guarda =Sales!I2 → A21 se ve 200: muestra"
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
            "value": "A enlazar una celda con otra: la primera muestra siempre lo que guarda la segunda."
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
            "value": "En Scratch quieres tener a mano el importe del primer pedido. Si escribes el número, se queda viejo cuando Sales cambia; si lo enlazas, cambia solo."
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
            "value": "Una referencia mira la celda; no la copia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el dato cambia, lo enlazado cambia con él."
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
            "value": "A21 muestra 250, porque está enlazada. B21 sigue en 200: se pegó solo el número. Pulsa Ctrl+Z para dejar I2 en 200."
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
            "value": "=Customers!B4"
          },
          {
            "type": "text",
            "value": ": se ve Marta. Si corriges ese nombre en Customers, C21 cambia solo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "enlazar",
      "enlaza"
    ],
    "titulo": "Referencias"
  },
  "analisis-de-datos/excel/referencias/entre-hojas-y-libros": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con resumen.xlsx abierto, ¿cómo escribes una referencia a A1 de su hoja ventas enero?"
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
            "value": "Según la ayuda de Excel, un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "vínculo de libro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " lleva el nombre del archivo entre corchetes, la hoja, un signo de exclamación y la celda. Si el archivo está cerrado, Excel añade la carpeta, y la carpeta, el archivo y la hoja van juntos entre apóstrofos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "='C:\\Datos\\[clientes.xlsx]Hoja1'!$B$2",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un nombre de hoja con espacios también va entre apóstrofos."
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
                        "value": "Empieza por otra hoja, que ya conoces. En Scratch, ve a A51 y escribe:"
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
              "code": "=Customers!B2",
              "exampleId": "analisis-de-datos/excel/referencias/entre-hojas-y-libros/1",
              "exampleTitle": "Leer un nombre",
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
                        "value": "Crea un libro nuevo: haz clic en Archivo y elige un libro en blanco (Nuevo > Libro en blanco). En B2 de su hoja, Hoja1, escribe Ana y guárdalo como clientes.xlsx."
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
                        "value": "Vuelve a ventas.xlsx, ve a A52 de Scratch y escribe =. Pasa a la ventana de clientes.xlsx (Alt+Tab en Windows; menú Ventana en Mac), haz clic en B2 y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/referencias/entre-hojas-y-libros/1",
        "resultado": [
          {
            "datos": {
              "code": "Ana",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A51 y A52 muestran Ana. A52 está seleccionada y la barra de fórmulas, resaltada, muestra =[clientes.xlsx]Hoja1!$B$2.",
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
                        "ref": "A51",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B51",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 51
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A52",
                        "selected": true,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B52",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 52
                  }
                ],
                "selection": "A52",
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
                  "valor": "A52"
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
                  "valor": "=[clientes.xlsx]Hoja1!$B$2"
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
                "value": "Las dos fórmulas leen B2, pero en archivos distintos. Al hacer clic en otro libro, Excel escribe la referencia con $."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer un nombre"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con productos.xlsx abierto, quieres la categoría de la celda C3 de su hoja Products. ¿Qué fórmula escribes?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "vinculo-de-libro",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Abrir el libro y no habilitar los vínculos. Excel los considera un riesgo: actívalos tú con el botón de habilitar contenido, en la barra de mensajes de arriba de la hoja. Si no lo pulsas, Excel conserva los últimos valores y no los actualiza."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/referencias/entre-hojas-y-libros",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ya sabes leer otra hoja con "
          },
          {
            "type": "inlineCode",
            "value": "Customers!B2"
          },
          {
            "type": "text",
            "value": ". Un vínculo a otro libro añade delante el nombre del archivo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fórmula =[clientes.xlsx]Hoja1!$B$2, escrita en ventas.xlsx, lee B2 de la hoja Hoja1 del archivo clientes.xlsx. ventas.xlsx muestra Ana.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "clientes.xlsx · Hoja1 · B2 = Ana"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "clientes.xlsx · Hoja1 · B2 = Ana",
                  "hasta": "=[clientes.xlsx]Hoja1!$B$2",
                  "rotulo": "lee"
                }
              ],
              "nodos": [
                {
                  "rotulo": "=[clientes.xlsx]Hoja1!$B$2"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "=[clientes.xlsx]Hoja1!$B$2",
                  "hasta": "ventas.xlsx muestra Ana",
                  "rotulo": "muestra"
                }
              ],
              "nodos": [
                {
                  "rotulo": "ventas.xlsx muestra Ana"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "clientes.xlsx · Hoja1 · B2 = Ana → =[clientes.xlsx]Hoja1!$B$2: lee",
            "=[clientes.xlsx]Hoja1!$B$2 → ventas.xlsx muestra Ana: muestra"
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
            "value": "A usar en una fórmula la celda de otro archivo de Excel."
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
            "value": "Los datos de clientes podrían estar en otro archivo, clientes.xlsx, que mantiene otra persona. Copiarlos a mano cada semana es lento y se desactualiza."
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
            "value": "El archivo va entre corchetes, antes de la hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con espacios o con el libro cerrado, apóstrofos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/crear-una-referencia-externa-v%C3%ADnculo-a-un-rango-de-celdas-de-otro-libro-c98d1803-dd75-4668-ac6a-d7cca2a9b95f",
    "requiere": [],
    "respuesta": [
      {
        "datos": {
          "code": "='[resumen.xlsx]ventas enero'!A1",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La hoja lleva un espacio, así que el archivo y la hoja van juntos entre apóstrofos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "code": "=[productos.xlsx]Products!C3",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el libro de práctica, "
          },
          {
            "type": "inlineCode",
            "value": "=Products!C3"
          },
          {
            "type": "text",
            "value": " muestra la categoría de ese producto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "vínculo de libro",
      "vínculos de libro"
    ],
    "titulo": "Entre hojas y libros"
  },
  "analisis-de-datos/excel/referencias/mixtas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula queda en C42?"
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
                "value": "referencia mixta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " fija solo una parte. "
          },
          {
            "type": "inlineCode",
            "value": "$A1"
          },
          {
            "type": "text",
            "value": " fija la columna y deja moverse la fila. "
          },
          {
            "type": "inlineCode",
            "value": "A$1"
          },
          {
            "type": "text",
            "value": " fija la fila y deja moverse la columna. F4 pasa por los cuatro tipos: "
          },
          {
            "type": "inlineCode",
            "value": "$A$1"
          },
          {
            "type": "text",
            "value": ", "
          },
          {
            "type": "inlineCode",
            "value": "A$1"
          },
          {
            "type": "text",
            "value": ", "
          },
          {
            "type": "inlineCode",
            "value": "$A1"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "A1"
          },
          {
            "type": "text",
            "value": "."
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
                        "value": "En Scratch, escribe 100 en B41 y 300 en C41, los precios. Escribe 2 en A42 y 3 en A43, las cantidades."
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
                        "value": "En B42, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=$A42*B$41"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
                        "value": "Copia B42 y pégala en B42:C43."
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
                        "value": "Haz clic en C43."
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
        "id": "analisis-de-datos/excel/referencias/mixtas/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar y pegar. La fila 41 muestra los precios 100 y 300, la columna A las cantidades 2 y 3, y B42:C43 los importes 200, 600, 300 y 900. C43 está seleccionada y la barra de fórmulas, resaltada, muestra =$A43*C$41.",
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
                        "ref": "A41",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B41",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C41",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 41
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A42",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B42",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C42",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
                      }
                    ],
                    "fija": false,
                    "number": 42
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A43",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B43",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C43",
                        "selected": true,
                        "tabla": null,
                        "value": "900"
                      }
                    ],
                    "fija": false,
                    "number": 43
                  }
                ],
                "selection": "C43",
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
                  "valor": "C43"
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
                  "valor": "=$A43*C$41"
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
                "value": "$A sujeta la columna de las cantidades y $41, la fila de los precios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Combinar cantidades y precios"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribes 4 en A44 y copias B43:C43 a B44:C44. ¿Qué valores aparecen?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "referencia-mixta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Fijar las dos partes de la cantidad. Con "
          },
          {
            "type": "inlineCode",
            "value": "=$A$42*B$41"
          },
          {
            "type": "text",
            "value": ", la fila 43 también usa el 2 y muestra 200 y 600 en lugar de 300 y 900."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/referencias/mixtas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es una tabla de multiplicar: cada celda cruza el número de su fila con el de su columna."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las cantidades 2 y 3 van en filas y los precios 100 y 300, en columnas. Cada celda resaltada multiplica las dos, así que la primera fila da 200 y 600, y la segunda, 300 y 900.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cantidad",
                  "resaltada": false
                },
                {
                  "nombre": "precio 100",
                  "resaltada": true
                },
                {
                  "nombre": "precio 300",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  },
                  {
                    "resaltada": true,
                    "valor": "900"
                  }
                ]
              ],
              "nombre": "tabla de importes"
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
            "value": "A fijar solo la columna o solo la fila de una referencia, para rellenar una tabla con una sola fórmula."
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
            "value": "Quieres una tabla con el importe de cada cantidad (filas) por cada precio (columnas). Con una referencia absoluta todas las celdas darían lo mismo; con una relativa, nada cuadraría."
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
            "value": "$ delante de la letra fija la columna; delante del número, la fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tabla de filas por columnas se rellena con una sola fórmula mixta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=$A42*C$41"
          },
          {
            "type": "text",
            "value": ", que da 600: la columna A y la fila 41 no se movieron."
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
            "value": "400 y 1200: la fórmula de B44 es "
          },
          {
            "type": "inlineCode",
            "value": "=$A44*B$41"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "referencia mixta",
      "referencias mixtas"
    ],
    "titulo": "Mixtas"
  },
  "analisis-de-datos/excel/referencias/rangos-con-nombre": {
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
            "value": "=MIN(importes)"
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
            "value": "Un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "rango con nombre"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un rango de celdas al que le das un nombre. Según la ayuda de Excel, el nombre empieza por una letra o un guion bajo, no lleva espacios, no puede parecer una celda, como Z100, y no distingue mayúsculas de minúsculas."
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
                        "value": "En Sales, selecciona I2:I9."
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
                        "value": "Haz clic en el cuadro de nombres, escribe importes y pulsa Entrar:"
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
              "descripcion": "Excel en la hoja Sales con I2:I9 seleccionadas; I2 se ve $200.00 por su formato Moneda. En el cuadro de nombres, resaltado, está escrito importes.",
              "hoja": {
                "columns": [
                  "H",
                  "I"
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
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": null,
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": null,
                        "value": "amount"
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
                        "ref": "H2",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": true,
                        "tabla": null,
                        "value": "$200.00"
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
                        "ref": "H3",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "H4",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I4",
                        "selected": true,
                        "tabla": null,
                        "value": "600"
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
                        "ref": "H5",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "H6",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": true,
                        "tabla": null,
                        "value": "100"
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
                        "ref": "H7",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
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
                        "ref": "H8",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I8",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "H9",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I9",
                        "selected": true,
                        "tabla": null,
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "I2:I9",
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
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "importes"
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
                  "valor": "200"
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
                  "activa": "Sales",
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
                        "value": "En Scratch, ve a A71 y escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=MAX(importes)"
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
              "start": 3
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/referencias/rangos-con-nombre/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. A71, seleccionada, muestra 600, y la barra de fórmulas, resaltada, muestra =MAX(importes).",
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
                        "ref": "A71",
                        "selected": true,
                        "tabla": null,
                        "value": "600"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B71",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 71
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A72",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B72",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 72
                  }
                ],
                "selection": "A71",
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
                  "valor": "A71"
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
                  "valor": "=MAX(importes)"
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
                "value": "El rango importes abarca "
              },
              {
                "type": "inlineCode",
                "value": "Sales!I2:I9"
              },
              {
                "type": "text",
                "value": ". El mayor importe es 600. Según el formato de número, puede verse como $600.00."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Nombrar importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres llamar metas a B2:B3 de Targets y obtener la mayor. ¿Qué haces y qué da la fórmula?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "rango-con-nombre",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir un nombre con espacios, como importes de ventas. Excel no lo acepta; usa un guion bajo: importes_de_ventas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/referencias/rangos-con-nombre",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un nombre es una etiqueta pegada a un rango, como poner «especias» a un cajón en lugar de «cajón 3»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El rango I2:I9 de Sales recibe el nombre importes, y la fórmula =MAX(importes) devuelve 600.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Sales!I2:I9"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Sales!I2:I9",
                  "hasta": "importes",
                  "rotulo": "se llama"
                }
              ],
              "nodos": [
                {
                  "rotulo": "importes"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "importes",
                  "hasta": "=MAX(importes) da 600",
                  "rotulo": "se usa en"
                }
              ],
              "nodos": [
                {
                  "rotulo": "=MAX(importes) da 600"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Sales!I2:I9 → importes: se llama",
            "importes → =MAX(importes) da 600: se usa en"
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
            "value": "A poner un nombre a un rango para usarlo en las fórmulas en lugar de su dirección."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "Sales!I2:I9"
          },
          {
            "type": "text",
            "value": " no dice qué hay dentro. Si lo llamas importes, la fórmula se lee sola: "
          },
          {
            "type": "inlineCode",
            "value": "=MAX(importes)"
          },
          {
            "type": "text",
            "value": "."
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
            "value": "Un buen nombre dice qué guarda el rango."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin espacios y sin forma de celda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/nombres-en-f%C3%B3rmulas-fc2935f9-115d-4bef-a370-3aa8bb4c91f1",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "100: los pedidos 105 y 108 costaron 100."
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
            "value": "Selecciona B2:B3 en Targets, escribe metas en el cuadro de nombres y pulsa Entrar. La fórmula =MAX(metas) da 650."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "rango con nombre",
      "rangos con nombre"
    ],
    "titulo": "Rangos con nombre"
  },
  "analisis-de-datos/excel/referencias/referencias-3d": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Insertas una hoja nueva entre Jan y Feb, con 900 en A1. ¿Qué muestra ahora A61?"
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
            "value": "Según la ayuda de Excel, una referencia 3D como "
          },
          {
            "type": "inlineCode",
            "value": "Hoja2:Hoja13!B5"
          },
          {
            "type": "text",
            "value": " toma B5 de todas las hojas entre la primera y la última, ambas incluidas. Si insertas una hoja entre las dos, entra en el cálculo; si la sacas de en medio, sale."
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
                        "value": "Pulsa el botón + para crear una hoja. Haz doble clic en su pestaña, escribe Jan y pulsa Entrar."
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
                        "value": "Haz lo mismo para crear Feb, justo a la derecha de Jan."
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
                        "value": "Escribe 500 en A1 de Jan y 700 en A1 de Feb."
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
                        "value": "En Scratch, ve a A61, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=MAX(Jan:Feb!A1)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/referencias/referencias-3d/1",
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
              "descripcion": "Excel en la hoja Scratch después de pulsar Entrar. Las pestañas terminan en Jan y Feb. A61, seleccionada, muestra 700, y la barra de fórmulas, resaltada, muestra =MAX(Jan:Feb!A1).",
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
                        "ref": "A61",
                        "selected": true,
                        "tabla": null,
                        "value": "700"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B61",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 61
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A62",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B62",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 62
                  }
                ],
                "selection": "A61",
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
                  "valor": "A61"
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
                  "valor": "=MAX(Jan:Feb!A1)"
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
                "value": "Febrero, con 700, fue el mejor mes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El mejor mes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con Jan activa, pulsa + para crear una hoja entre Jan y Feb y escribe 100 en su A1. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=MIN(Jan:Feb!A1)"
          },
          {
            "type": "text",
            "value": "?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "referencia-3d",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mover una hoja de en medio a otro sitio. Si la hoja con 900 pasa a después de Feb, sale del cálculo sin avisar y A61 vuelve a 700."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/referencias/referencias-3d",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las hojas son como páginas apiladas. Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "referencia 3D"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " atraviesa el montón y toma la misma celda de cada página."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Jan guarda 500 en A1 y Feb, 700. La fórmula =MAX(Jan:Feb!A1) de Scratch toma A1 de las dos hojas y devuelve el mayor, 700.",
          "operacion": "el mayor de A1 en Jan y Feb",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "hoja",
                  "resaltada": false
                },
                {
                  "nombre": "A1",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Jan"
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Feb"
                  },
                  {
                    "resaltada": false,
                    "valor": "700"
                  }
                ]
              ],
              "nombre": "A1 de cada hoja"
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
                    "valor": "=MAX(Jan:Feb!A1)"
                  },
                  {
                    "resaltada": false,
                    "valor": "700"
                  }
                ]
              ],
              "nombre": "Scratch"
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
            "value": "A usar la misma celda de varias hojas seguidas en una sola fórmula."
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
            "value": "Tienes una hoja por mes, con el total de ventas en A1. Quieres el mejor mes sin escribir cada hoja en la fórmula."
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
            "value": "Dos puntos entre dos hojas abarcan todas las de en medio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El orden de las pestañas decide qué entra."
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
            "value": "900: la hoja nueva quedó entre los extremos y entra en el cálculo."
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
            "value": "100: la hoja nueva queda entre Jan y Feb, así que entra en el cálculo, y su 100 es el menor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "referencia 3D",
      "referencias 3D"
    ],
    "titulo": "Referencias 3D"
  },
  "analisis-de-datos/excel/referencias/relativas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula guarda J5 y qué valor muestra?"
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
            "value": "Según la ayuda de Excel, si copias o rellenas una fórmula en filas o columnas, una referencia relativa se ajusta sola. Copiada una fila más abajo, "
          },
          {
            "type": "inlineCode",
            "value": "=E2*F2"
          },
          {
            "type": "text",
            "value": " pasa a "
          },
          {
            "type": "inlineCode",
            "value": "=E3*F3"
          },
          {
            "type": "text",
            "value": ". Es la forma normal de escribir una referencia."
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
                        "value": "En SalesCopy, haz clic en J2, la primera celda vacía junto a amount."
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
                        "value": "Escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=E2*F2"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar."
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
                        "value": "Vuelve a seleccionar J2 y arrastra su controlador de relleno hasta J9."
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
                        "value": "Haz clic en J3 y mira la barra de fórmulas."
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
        "id": "analisis-de-datos/excel/referencias/relativas/1",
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
              "descripcion": "Excel en la hoja SalesCopy después de pulsar Entrar y rellenar. Las columnas I y J muestran los mismos importes, 200, 300, 600 y 300, en las filas 2 a 5; I2 se ve $200.00 por su formato Moneda. J3 está seleccionada y la barra de fórmulas, resaltada, muestra =E3*F3.",
              "hoja": {
                "columns": [
                  "I",
                  "J"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "SalesCopy",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": null,
                        "value": "amount"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J1",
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
                        "ref": "I2",
                        "selected": false,
                        "tabla": null,
                        "value": "$200.00"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J2",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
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
                        "ref": "I3",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J3",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "I4",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J4",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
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
                        "ref": "I5",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J5",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "J3",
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
                  "valor": "J3"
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
                  "valor": "=E3*F3"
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
                  "activa": "SalesCopy",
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
                "value": "Cada fila usa su propia cantidad y su propio precio. J coincide con amount, así que las fórmulas están bien. J2 no lleva el formato Moneda de I2."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular importes por fila"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En K2 de SalesCopy escribes "
          },
          {
            "type": "inlineCode",
            "value": "=J2/E2"
          },
          {
            "type": "text",
            "value": " y la copias hasta K9. ¿Qué fórmula queda en K4 y qué muestra?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "referencia-relativa",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Arrastrar más allá de los datos. Si rellenas hasta J10, esa celda guarda "
          },
          {
            "type": "inlineCode",
            "value": "=E10*F10"
          },
          {
            "type": "text",
            "value": ", multiplica dos celdas vacías y muestra 0, que parece un pedido real."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/referencias/relativas",
    "idea": [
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
                "value": "referencia relativa"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " no recuerda una dirección fija, sino un camino: «la celda de la columna E en mi misma fila». Si la fórmula baja una fila, el camino lleva a la fila de abajo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "J2 guarda =E2*F2 y da 200. Al copiarla hacia abajo, J3 guarda =E3*F3 y da 300, y J4 guarda =E4*F4 y da 600. Las dos copias van resaltadas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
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
                    "valor": "J2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=E2*F2"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "J3"
                  },
                  {
                    "resaltada": true,
                    "valor": "=E3*F3"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "J4"
                  },
                  {
                    "resaltada": true,
                    "valor": "=E4*F4"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "fórmulas de la columna J"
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
            "value": "A copiar una fórmula a otras filas y saber qué celdas usa en cada una."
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
            "value": "En SalesCopy quieres el importe de los ocho pedidos: cantidad por precio. Escribir ocho fórmulas casi iguales es lento; basta con escribir una y copiarla."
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
            "value": "Al copiar, la referencia se mueve lo mismo que la fórmula."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una fórmula escrita una vez sirve para toda la columna."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=E5*F5"
          },
          {
            "type": "text",
            "value": ", que da 300: tres unidades a 100."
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
            "value": "=J4/E4"
          },
          {
            "type": "text",
            "value": ", que da 300: el importe 600 entre 2 unidades, el precio de F4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "referencia relativa",
      "referencias relativas"
    ],
    "titulo": "Relativas"
  }
};
