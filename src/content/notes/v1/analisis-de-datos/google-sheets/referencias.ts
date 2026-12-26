// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/google-sheets/referencias/absolutas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que te piden 25 paquetes en vez de 20. ¿Cuántas celdas tendrías que cambiar? ¿Qué mostraría C6?"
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
            "value": "En Google Sheets, una "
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
            "value": " lleva un $ delante de la letra y otro delante del número, como "
          },
          {
            "type": "inlineCode",
            "value": "$B$1"
          },
          {
            "type": "text",
            "value": ". No cambia al copiar la fórmula. El $ no indica dinero ni altera la cuenta: "
          },
          {
            "type": "inlineCode",
            "value": "$B$1"
          },
          {
            "type": "text",
            "value": " y B1 leen el mismo valor."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Puedes escribir los $ con el teclado. O, mientras escribes la fórmula, haz clic sobre la referencia, dentro de la fórmula, y pulsa F4, en la fila de arriba del teclado (en Mac y en algunas laptops, Fn + F4)."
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
                        "value": "En Papelería, agrega una hoja y llámala Paquetes. Escribe la tabla empezando en A1 y deja vacías la fila 2 y las celdas C4 a C6:"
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Paquetes antes de escribir la fórmula. B1 contiene 20, el número de paquetes, y la fila 2 está vacía. La fila 3 tiene los títulos producto, en cada uno y en total. Cada paquete lleva 1 regla, 3 lápices y 2 gomas, en las filas 4 a 6. C4 está seleccionada y vacía.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Paquetes",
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
                        "value": "paquetes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "producto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "en cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "en total"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": ""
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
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
                "selection": "C4",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C4"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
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
                  "activa": "Paquetes",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026",
                    "Semana",
                    "Paquetes"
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
                        "value": "En C4 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B4*$B$1"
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
                        "value": "Vuelve a hacer clic en C4 y arrastra su marca azul hasta C6."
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
                        "value": "Haz clic en C6 y mira la barra de fórmulas."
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
        "id": "analisis-de-datos/google-sheets/referencias/absolutas/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Paquetes después de pulsar Entrar en C4 y arrastrar hasta C6. La columna en total muestra 20 reglas, 60 lápices y 40 gomas. C6 está seleccionada y la barra de fórmulas muestra =B6*$B$1.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Paquetes",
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
                        "value": "paquetes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "producto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "en cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "en total"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": true,
                        "tabla": null,
                        "value": "40"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "C6",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C6"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=B6*$B$1"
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
                  "activa": "Paquetes",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026",
                    "Semana",
                    "Paquetes"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Tienes que comprar 20 reglas, 60 lápices y 40 gomas. En C6, B4 pasó a B6 porque no lleva candado, y "
              },
              {
                "type": "inlineCode",
                "value": "$B$1"
              },
              {
                "type": "text",
                "value": " se quedó donde estaba."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Multiplicar varias filas por la misma celda"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pagaste estos gastos en euros. Cada euro vale 18 pesos, y ese valor está en E1. Quieres los pesos en la columna C. ¿Qué escribes en C2 para arrastrarla hasta C4? ¿Qué muestran las tres celdas? Si olvidaras los $, ¿qué mostraría C3?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Gastos. Las columnas son gasto, euros y pesos. El Hotel costó 50, la Comida 12 y el Museo 10. A la derecha, D1 dice euro y E1 contiene 18. La columna pesos está vacía y C2 está seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D",
              "E"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Gastos",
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
                    "value": "gasto"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "euros"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "pesos"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "euro"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": false,
                    "tabla": null,
                    "value": "18"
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
                    "value": "Hotel"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "50"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "Comida"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "12"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "Museo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "C2",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Vacaciones"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C2"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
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
              "activa": "Gastos",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Gastos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "referencia-absoluta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner candado a todo. Con "
          },
          {
            "type": "inlineCode",
            "value": "=$B$4*$B$1"
          },
          {
            "type": "text",
            "value": ", C4 muestra 20, que es correcto. Pero C5 y C6 también muestran 20: ninguna puede bajar a leer los lápices ni las gomas. Quita los $ de B4, la referencia que debe cambiar en cada fila, y arrastra de nuevo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/referencias/absolutas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El signo $ es un candado para lo que va justo después. En "
          },
          {
            "type": "inlineCode",
            "value": "$B$1"
          },
          {
            "type": "text",
            "value": ", el primero cierra la letra B y el segundo, el número 1. Con los dos cerrados, la copia no puede mover la referencia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la tabla de los paquetes, B1 tiene el 20 y B2 está vacía. Cada paquete lleva 1 regla, en B4, y 3 lápices, en B5:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Sin el signo $, la copia de C5 lee B2, que está vacía, y muestra 0. Con $B$1, la copia de C5 sigue leyendo el 20 de B1 y muestra 60, que va resaltado.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "guarda",
                  "resaltada": false
                },
                {
                  "nombre": "muestra",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B4*B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B5*B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ]
              ],
              "nombre": "sin candado"
            },
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "guarda",
                  "resaltada": false
                },
                {
                  "nombre": "muestra",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B4*$B$1"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "C5"
                  },
                  {
                    "resaltada": true,
                    "valor": "=B5*$B$1"
                  },
                  {
                    "resaltada": true,
                    "valor": "60"
                  }
                ]
              ],
              "nombre": "con candado"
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
            "value": "A fijar una celda con el signo $ para que todas las copias de la fórmula lean esa misma."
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
            "value": "Vas a armar 20 paquetes iguales y quieres saber cuántas reglas, lápices y gomas comprar. El 20 está en una sola celda, B1. Si arrastras la fórmula, la referencia a B1 baja con ella y deja de leer el 20."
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
            "value": "Pregúntate de cada referencia: ¿la copia debe moverse o quedarse?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un dato que usan todas las filas se escribe una vez y se fija."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/181110?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno",
      "analisis-de-datos/google-sheets/referencias/relativas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una sola, B1. C6 mostraría 50: 2 gomas por 25 paquetes. Las otras dos filas también se actualizarían."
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
            "value": "=B2*$E$1"
          },
          {
            "type": "text",
            "value": ". Aparecen 900, 216 y 180. Los euros cambian en cada fila; lo que vale un euro, no. Sin los $, C3 guardaría "
          },
          {
            "type": "inlineCode",
            "value": "=B3*E2"
          },
          {
            "type": "text",
            "value": " y mostraría 0, porque E2 está vacía."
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
  "analisis-de-datos/google-sheets/referencias/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora el cliente quiere tres pedidos iguales en total. ¿Qué pieza de la fórmula cambias y qué muestra A1?"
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
            "value": "En Google Sheets, una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "constante"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un valor escrito dentro de la fórmula, como el 2. Una referencia de celda, como "
          },
          {
            "type": "inlineCode",
            "value": "Ventas!J2"
          },
          {
            "type": "text",
            "value": ", dice de dónde tomar el valor cada vez que se calcula. Una fórmula puede combinar las dos. Mientras la editas, Google Sheets marca con un color las celdas a las que hace referencia, si están en la hoja que ves. Una constante no apunta a ninguna celda."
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
                "value": "El cliente del primer pedido de Tienda quiere repetirlo y pagar los dos juntos. El importe está en J2 de Ventas. El 2 no está en ninguna celda: lo decides tú."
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
                        "value": "En Practica, haz clic en A1."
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
              "code": "=Ventas!J2*2",
              "exampleId": "analisis-de-datos/google-sheets/referencias/definicion/1",
              "exampleTitle": "Calcular el doble del primer importe",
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
                        "value": "Vuelve a hacer clic en A1."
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
        "id": "analisis-de-datos/google-sheets/referencias/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "400",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Practica después de pulsar Entrar y volver a hacer clic en A1. La celda muestra 400 y la barra de fórmulas muestra =Ventas!J2*2.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Practica",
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
                        "value": "400"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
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
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Tienda"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=Ventas!J2*2"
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
                  "activa": "Practica",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Ventas",
                    "Clientes",
                    "Productos",
                    "Practica"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "J2 vale 200 y la constante lo multiplica por 2. Si alguien corrige el pedido en Ventas, A1 se actualiza sola."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular el doble del primer importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Viaje, B4 calcula el costo con "
          },
          {
            "type": "inlineCode",
            "value": "=B2*3"
          },
          {
            "type": "text",
            "value": ". El precio por kilómetro cambia cada mes. ¿Qué tiene de malo esa fórmula y cómo la corriges? Si el precio sube a 4, ¿qué muestra B4 antes y después de corregirla?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Viaje. B2 contiene 120 kilómetros, B3 contiene 3, el precio por kilómetro, y B4, seleccionada, muestra 360. La barra de fórmulas muestra =B2*3.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Viaje",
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
                    "value": "dato"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "valor"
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
                    "value": "kilómetros"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "120"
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
                    "value": "precio por km"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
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
                    "value": "costo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": true,
                    "tabla": null,
                    "value": "360"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "B4",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Paseos"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "B4"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=B2*3"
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
              "activa": "Viaje",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Viaje"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "constante",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el número que ves en vez de su celda. "
          },
          {
            "type": "inlineCode",
            "value": "=200*2"
          },
          {
            "type": "text",
            "value": " también muestra 400, y por eso parece correcta. La diferencia sale cuando la cantidad de E2 pasa de 2 a 3 y J2 sube a 300:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con J2 en 200, =Ventas!J2*2 y =200*2 muestran 400. Cuando J2 pasa a 300, =Ventas!J2*2 muestra 600 y =200*2 sigue en 400, que va resaltado.",
          "operacion": "E2 pasa de 2 a 3",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fórmula",
                  "resaltada": false
                },
                {
                  "nombre": "muestra",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "=Ventas!J2*2"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "=200*2"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ]
              ],
              "nombre": "J2 vale 200"
            },
            {
              "columnas": [
                {
                  "nombre": "fórmula",
                  "resaltada": false
                },
                {
                  "nombre": "muestra",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "=Ventas!J2*2"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "=200*2"
                  },
                  {
                    "resaltada": true,
                    "valor": "400"
                  }
                ]
              ],
              "nombre": "J2 vale 300"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Nada avisa de ese 400 viejo. Cambia el 200 por "
          },
          {
            "type": "inlineCode",
            "value": "Ventas!J2"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/referencias/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!J2*2"
          },
          {
            "type": "text",
            "value": " hay dos piezas. Una mira lo que diga J2 de Ventas, como quien mira el reloj para saber la hora. La otra es un número que tú escribiste, y ahí se queda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fórmula =Ventas!J2*2 tiene dos piezas. Ventas!J2 vale hoy 200 y cambia si alguien corrige la hoja Ventas. El 2 vale 2 y cambia solo si editas la fórmula.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pieza",
                  "resaltada": false
                },
                {
                  "nombre": "hoy",
                  "resaltada": false
                },
                {
                  "nombre": "cambia si",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ventas!J2"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "corrigen Ventas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "editas la fórmula"
                  }
                ]
              ],
              "nombre": "piezas de =Ventas!J2*2"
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
            "value": "A decidir qué números escribes dentro de una fórmula y cuáles lee de otra celda."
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
            "value": "Muchas cuentas mezclan datos de la hoja con números tuyos: el doble de un pedido, un precio más 5 de envío. Si copias a mano un dato que ya está en una celda, tu cuenta no se entera cuando ese dato se corrige."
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
            "value": "Antes de teclear un número, busca si ya está en una celda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un número que decides tú y usas en una sola fórmula puede ir a mano."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/46977?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La constante: "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!J2*3"
          },
          {
            "type": "text",
            "value": " muestra 600. La referencia queda igual, porque el pedido es el mismo."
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
            "value": "El 3 está escrito a mano aunque ya está en B3. La fórmula corregida es "
          },
          {
            "type": "inlineCode",
            "value": "=B2*B3"
          },
          {
            "type": "text",
            "value": ". Con el precio en 4, "
          },
          {
            "type": "inlineCode",
            "value": "=B2*3"
          },
          {
            "type": "text",
            "value": " sigue mostrando 360 y "
          },
          {
            "type": "inlineCode",
            "value": "=B2*B3"
          },
          {
            "type": "text",
            "value": " muestra 480, que es 120 por 4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "constante",
      "constantes"
    ],
    "titulo": "Referencias"
  },
  "analisis-de-datos/google-sheets/referencias/mixtas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula queda en B3?"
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
            "value": "En Google Sheets, una "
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
            "value": " lleva un solo $. En "
          },
          {
            "type": "inlineCode",
            "value": "$A2"
          },
          {
            "type": "text",
            "value": " se fija la columna; en "
          },
          {
            "type": "inlineCode",
            "value": "B$1"
          },
          {
            "type": "text",
            "value": " se fija la fila. La parte sin $ se comporta como en una referencia relativa: cambia al copiar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada vez que pulsas F4 sobre una referencia, los $ cambian: B1 pasa a "
          },
          {
            "type": "inlineCode",
            "value": "$B$1"
          },
          {
            "type": "text",
            "value": ", luego a "
          },
          {
            "type": "inlineCode",
            "value": "B$1"
          },
          {
            "type": "text",
            "value": ", luego a "
          },
          {
            "type": "inlineCode",
            "value": "$B1"
          },
          {
            "type": "text",
            "value": " y vuelve a B1."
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
                        "value": "En Papelería, agrega una hoja y llámala Cuadernos. Deja A1 vacía. Escribe los precios, 10 en B1 y 20 en C1, y las cantidades, 2 en A2 y 3 en A3."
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
                        "value": "En B2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=$A2*B$1"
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
                        "value": "Vuelve a hacer clic en B2, arrastra su marca azul hacia la derecha hasta C2 y suelta. B2 y C2 quedan seleccionadas:"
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Cuadernos después de pulsar Entrar en B2 y arrastrar hasta C2. B1 y C1 contienen los precios 10 y 20, y A2 y A3, las cantidades 2 y 3. B2 y C2, seleccionadas, muestran 20 y 40. La marca azul está en la esquina de C2. B3 y C3 siguen vacías.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Cuadernos",
                "propuesta": null,
                "relleno": "C2",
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
                        "tabla": null,
                        "value": "40"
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
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "B2:C2",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B2:C2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "=$A2*B$1"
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
                  "activa": "Cuadernos",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Semana",
                    "Paquetes",
                    "Cuadernos"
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
                        "value": "La marca azul está ahora en C2. Arrástrala hacia abajo hasta C3."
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
                        "value": "Haz clic en C3 y mira la barra de fórmulas."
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
        "id": "analisis-de-datos/google-sheets/referencias/mixtas/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Cuadernos después de arrastrar hacia abajo. La fila 2 muestra 20 y 40, y la fila 3, 30 y 60. C3 está seleccionada y la barra de fórmulas muestra =$A3*C$1.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Cuadernos",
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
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
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": true,
                        "tabla": null,
                        "value": "60"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "C3",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C3"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=$A3*C$1"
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
                  "activa": "Cuadernos",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Semana",
                    "Paquetes",
                    "Cuadernos"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Dos cuadernos cuestan 20 o 40, y tres, 30 o 60. En C3, "
              },
              {
                "type": "inlineCode",
                "value": "$A2"
              },
              {
                "type": "text",
                "value": " pasó a "
              },
              {
                "type": "inlineCode",
                "value": "$A3"
              },
              {
                "type": "text",
                "value": ": bajó de fila, pero siguió en la columna A. "
              },
              {
                "type": "inlineCode",
                "value": "B$1"
              },
              {
                "type": "text",
                "value": " pasó a "
              },
              {
                "type": "inlineCode",
                "value": "C$1"
              },
              {
                "type": "text",
                "value": ": cambió de columna, pero siguió en la fila 1."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Llenar una tabla de precios con una sola fórmula"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un estacionamiento cobra 30 por hora a un auto y 10 a una moto. Quieres el precio de 2 y de 5 horas. ¿Qué escribes en C2 para llenar arrastrando las cuatro celdas vacías? ¿Qué números salen?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Tarifas. A1 dice vehículo y B1, por hora. C1 y D1 contienen 2 y 5, las horas. El Auto cuesta 30 por hora y la Moto 10. C2, D2, C3 y D3 están vacías y C2 está seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Tarifas",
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
                    "value": "vehículo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "por hora"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "5"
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
                    "value": "Auto"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "30"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "Moto"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "C2",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Estacionamiento"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C2"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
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
              "activa": "Tarifas",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Tarifas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "referencia-mixta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner los $ al revés: "
          },
          {
            "type": "inlineCode",
            "value": "=A$2*$B1"
          },
          {
            "type": "text",
            "value": ". B2 muestra 20, igual que antes, y eso engaña. Las copias leen celdas equivocadas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Cuadernos con los signos $ al revés. B2 muestra 20, que es correcto, pero C2 muestra 200, B3 muestra 40 y C3 muestra 400. La barra de fórmulas de C3 muestra =B$2*$B2.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Cuadernos",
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
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "20"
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
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "20"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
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
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "40"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": true,
                    "tabla": null,
                    "value": "400"
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "C3",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Papelería"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C3"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=B$2*$B2"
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
              "activa": "Cuadernos",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Semana",
                "Paquetes",
                "Cuadernos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "C2 calcula "
          },
          {
            "type": "inlineCode",
            "value": "=B$2*$B1"
          },
          {
            "type": "text",
            "value": ": 20 por 10, 200. Lee el resultado de B2 en vez de la cantidad."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Todas las cantidades están en la columna A: el $ va delante de la letra. Todos los precios están en la fila 1: el $ va delante del número. Corrige B2 y arrastra su marca azul otra vez, primero a la derecha y después hacia abajo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/referencias/mixtas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A veces basta un candado. Si el dato está siempre en la misma columna, cierras la letra. Si está siempre en la misma fila, cierras el número."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la tabla de cuadernos, las cantidades van en la columna A y los precios, en la fila 1. Cada celda multiplica la cantidad de su izquierda por el precio de arriba:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En $A2 la columna A queda fija y la fila se mueve al copiar. En B$1 la fila 1 queda fija y la columna se mueve al copiar.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "fijo",
                  "resaltada": false
                },
                {
                  "nombre": "se mueve",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "$A2"
                  },
                  {
                    "resaltada": false,
                    "valor": "columna A"
                  },
                  {
                    "resaltada": false,
                    "valor": "la fila"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B$1"
                  },
                  {
                    "resaltada": false,
                    "valor": "fila 1"
                  },
                  {
                    "resaltada": false,
                    "valor": "la columna"
                  }
                ]
              ],
              "nombre": "un solo candado"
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
            "value": "A fijar solo la letra o solo el número de una referencia, para llenar una tabla entera con una fórmula."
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
            "value": "Un cuaderno chico cuesta 10 y uno grande, 20. Quieres una tabla con lo que cuestan 2 y 3 de cada uno. La fórmula se copia hacia abajo y también hacia la derecha: si no fijas nada, se mueve de más; si lo fijas todo, no se mueve."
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
            "value": "Si todas las celdas hacen la misma cuenta con un número de su izquierda y otro de arriba, basta una fórmula."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Que la primera celda salga bien no prueba nada: mira también la última."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/78413?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno",
      "analisis-de-datos/google-sheets/referencias/relativas",
      "analisis-de-datos/google-sheets/referencias/absolutas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=$A3*B$1"
          },
          {
            "type": "text",
            "value": ", que da 30. B3 está debajo de B2: cambia el número de "
          },
          {
            "type": "inlineCode",
            "value": "$A2"
          },
          {
            "type": "text",
            "value": ", y "
          },
          {
            "type": "inlineCode",
            "value": "B$1"
          },
          {
            "type": "text",
            "value": " no tiene nada que mover."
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
            "value": "=$B2*C$1"
          },
          {
            "type": "text",
            "value": ". El precio por hora siempre está en la columna B y las horas, en la fila 1. Arrastras hacia la derecha hasta D2 y luego hacia abajo hasta D3. El auto cuesta 60 y 150; la moto, 20 y 50."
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
  "analisis-de-datos/google-sheets/referencias/otra-hoja": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El archivo Casa tiene dos hojas, Compras y esta. Desde Compras quieres leer cuánto se pagó de agua. ¿Qué escribes?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets con el archivo Casa abierto en la hoja Gastos de casa. Las columnas son gasto y pago, con Luz 340, Agua 150 e Internet 400 en las filas 2 a 4. Las pestañas son Compras y Gastos de casa.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Gastos de casa",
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
                    "value": "gasto"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "pago"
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
                    "value": "Luz"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "340"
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
                    "value": "Agua"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "150"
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
                    "value": "Internet"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "400"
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Casa"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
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
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "gasto"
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
              "activa": "Gastos de casa",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Compras",
                "Gastos de casa"
              ]
            }
          ]
        },
        "tipo": "interfaz"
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
                "value": "referencia a otra hoja"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " se arma en este orden: el nombre de la hoja, el signo de exclamación y la celda. Según la ayuda de Google, el nombre va entre comillas simples (') si contiene espacios o algún símbolo que no sea letra ni número. Las comillas encierran solo el nombre: el signo de exclamación y la celda quedan fuera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La comilla simple (') es una sola rayita recta. No es la tilde (´) ni la comilla doble (\"). En muchos teclados en español está en la tecla a la derecha del 0."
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
                "value": "Usarás Papelería, el archivo que creaste en «Autorrelleno». Si no lo tienes, sigue primero los pasos de esa ficha: la hoja Compra debe quedar con los precios 20, 5 y 8 y los importes 60, 50 y 32."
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
                        "value": "Agrega una hoja con el signo más. Haz doble clic en su pestaña, escribe Precios 2026 y pulsa Entrar."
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
                        "value": "En ella escribe esta tabla, empezando en A1:"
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets con el archivo Papelería abierto en la hoja Precios 2026. Las columnas son producto y precio, con Regla a 25, Lápiz a 6 y Goma a 9. Debajo están las pestañas Compra y Precios 2026.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Precios 2026",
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
                        "value": "producto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "25"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "9"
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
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
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "producto"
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
                  "activa": "Precios 2026",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026"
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
                        "value": "Haz clic en la pestaña Compra y después en C2, que tiene un 20 escrito a mano."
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
                        "value": "='Precios 2026'!B2"
                      },
                      {
                        "type": "text",
                        "value": " en lugar del 20 y pulsa Entrar."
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
                        "value": "Vuelve a hacer clic en C2."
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
        "id": "analisis-de-datos/google-sheets/referencias/otra-hoja/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Compra después de pulsar Entrar y volver a C2. C2 muestra 25 y la barra de fórmulas muestra ='Precios 2026'!B2. El importe de la Regla, en D2, es 75. Lápiz sigue con precio 5 e importe 50, y Goma con precio 8 e importe 32.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Compra",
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
                        "value": "nombre"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cantidad"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
                        "tabla": null,
                        "value": "25"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "75"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "32"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "C2",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "='Precios 2026'!B2"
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
                  "activa": "Compra",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "C2 pasa de 20 a 25, el precio de la otra hoja. D2, que multiplica 3 por C2, pasa de 60 a 75. Faltan el lápiz y la goma: los completarás en la ficha siguiente, «Relativas»."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer un precio de Precios 2026"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Resumen, alguien quiso leer la nota de Leo y escribió "
          },
          {
            "type": "inlineCode",
            "value": "='Grupo B!B3'"
          },
          {
            "type": "text",
            "value": ". La celda muestra un error. ¿Qué está mal? ¿Cómo queda la fórmula y qué muestra?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets con el archivo Colegio abierto en la hoja Grupo B. Ana tiene 8, Leo 9 y Sara 7, en las filas 2 a 4. Las pestañas son Grupo A, Grupo B y Resumen.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Grupo B",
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
                    "value": "alumno"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "nota"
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
                    "value": "Ana"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "8"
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
                    "value": "Leo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "9"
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
                    "value": "Sara"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "7"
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Colegio"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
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
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "alumno"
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
              "activa": "Grupo B",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Grupo A",
                "Grupo B",
                "Resumen"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "referencia-a-otra-hoja",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el nombre sin comillas, como "
          },
          {
            "type": "inlineCode",
            "value": "=Precios 2026!B2"
          },
          {
            "type": "text",
            "value": ". C2 muestra "
          },
          {
            "type": "inlineCode",
            "value": "#ERROR!"
          },
          {
            "type": "text",
            "value": ", que significa que Google Sheets no entendió cómo está escrita la fórmula, y D2, que depende de ella, falla también."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Compra después del error. C2 y D2 muestran #ERROR! y la barra de fórmulas muestra =Precios 2026!B2, sin comillas.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Compra",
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
                    "value": "nombre"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "cantidad"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "importe"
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
                    "value": "Regla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": "#ERROR!"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": "#ERROR!"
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
                    "value": "Lápiz"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "5"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": "50"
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
                    "value": "Goma"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "4"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": "8"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D4",
                    "selected": false,
                    "tabla": null,
                    "value": "32"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "C2",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Papelería"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C2"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=Precios 2026!B2"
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
              "activa": "Compra",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Compra",
                "Precios 2026"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Haz doble clic en C2, agrega una comilla antes de Precios y otra después de 2026, y pulsa Entrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/referencias/otra-hoja",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El espacio parte el nombre en dos: Google Sheets lee Precios por un lado y 2026 por otro. Las comillas simples son como los bordes de una etiqueta. Todo lo que queda entre ellas es un solo nombre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Para leer B2 de Ventas se escribe =Ventas!B2, sin comillas. Precios 2026 lleva un espacio y Enero-Marzo, un guion, así que sus nombres van entre comillas simples.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "hoja",
                  "resaltada": false
                },
                {
                  "nombre": "fórmula",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ventas"
                  },
                  {
                    "resaltada": false,
                    "valor": "=Ventas!B2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Precios 2026"
                  },
                  {
                    "resaltada": true,
                    "valor": "='Precios 2026'!B2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Enero-Marzo"
                  },
                  {
                    "resaltada": true,
                    "valor": "='Enero-Marzo'!B2"
                  }
                ]
              ],
              "nombre": "leer B2 de cada hoja"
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
            "value": "También puedes dejar que Google Sheets lo escriba por ti. En C2 teclea solo =, haz clic en la pestaña Precios 2026, haz clic en B2 y pulsa Entrar. Las comillas aparecen solas."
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
            "value": "A leer una celda de una hoja cuyo nombre lleva espacios, como Precios 2026."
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
            "value": "En la hoja Compra de Papelería, los precios están escritos a mano. La lista que sí se actualiza está en otra hoja, Precios 2026. Quieres que Compra lea esa lista, pero "
          },
          {
            "type": "inlineCode",
            "value": "=Precios 2026!B2"
          },
          {
            "type": "text",
            "value": " da error."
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
            "value": "¿No sabes si un nombre lleva comillas? Ponlas: "
          },
          {
            "type": "inlineCode",
            "value": "='Ventas'!B2"
          },
          {
            "type": "text",
            "value": " también funciona."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para no escribir el nombre, teclea = y ve a la celda con el mouse."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/75943?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/hojas-y-libros",
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "='Gastos de casa'!B3"
          },
          {
            "type": "text",
            "value": ", que muestra 150. El nombre completo, con sus dos espacios, va entre las comillas."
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
            "value": "La segunda comilla está después de B3 y debe cerrar justo al terminar el nombre: "
          },
          {
            "type": "inlineCode",
            "value": "='Grupo B'!B3"
          },
          {
            "type": "text",
            "value": ". Muestra 9, la nota de Leo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "referencia a otra hoja",
      "referencias a otra hoja"
    ],
    "titulo": "Referencias a otra hoja"
  },
  "analisis-de-datos/google-sheets/referencias/rangos-con-nombre": {
    "anticipa": [
      "agregacion"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres ponerle nombre a otra celda. ¿Cuál de estos acepta Google Sheets: gasto 2026, gasto_2026, 2026_gasto o B2?"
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
            "value": " es una celda o un rango de celdas con un nombre que puedes escribir en las fórmulas en lugar de su dirección. Según la ayuda de Google, el nombre cumple, entre otras, estas reglas:"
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
                    "value": "solo lleva letras, números y guiones bajos (_), sin espacios;"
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
                    "value": "no empieza con un número;"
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
                    "value": "no puede ser igual a una dirección, como A1."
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
            "datos": [
              {
                "type": "text",
                "value": "Sigues en Papelería, con la hoja Paquetes de la ficha «Absolutas». Si no la tienes, copia esta tabla y escribe "
              },
              {
                "type": "inlineCode",
                "value": "=B4*$B$1"
              },
              {
                "type": "text",
                "value": " en C4, arrastrada hasta C6."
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
                        "value": "Haz clic en B1, la celda que contiene 20. Luego abre el menú Datos (Data) y elige Rangos con nombre (Named ranges)."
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Paquetes con B1 seleccionada, que contiene 20. La barra de menús, resaltada, incluye Datos entre Formato y Herramientas.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Paquetes",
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
                        "value": "paquetes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": true,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "producto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "en cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "en total"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "B1",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "20"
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
                  "activa": "Paquetes",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026",
                    "Semana",
                    "Paquetes"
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
                        "value": "A la derecha se abre un panel. Si solo ves un botón con un signo más, haz clic en él."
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
                        "value": "En el primer recuadro, borra lo que haya y escribe paquetes_pedidos. El segundo debe decir Paquetes!B1. Si dice otra cosa, bórrala y escribe Paquetes!B1:"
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
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr)",
                "id": "google-sheets-rangos-con-nombre",
                "nombre": "Google Sheets · panel Rangos con nombre",
                "plantilla": "\"titulo\" \"nombre\" \"rango\" \"botones\""
              },
              "descripcion": "Panel Rangos con nombre de Google Sheets. En el primer recuadro está escrito paquetes_pedidos y en el segundo, Paquetes!B1. Abajo están los botones Cancelar y Listo.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Rangos con nombre"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Name",
                  "es": "Nombre",
                  "id": "nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "paquetes_pedidos"
                },
                {
                  "activa": null,
                  "area": "rango",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Range",
                  "es": "Rango",
                  "id": "rango",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Paquetes!B1"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del panel",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Cancelar",
                    "Listo"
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
                        "value": "Haz clic en Listo (Done). Ya puedes cerrar el panel con la equis de arriba."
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
                        "value": "En C4 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B4*paquetes_pedidos"
                      },
                      {
                        "type": "text",
                        "value": ", en lugar de la fórmula que había, y pulsa Entrar."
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
                        "value": "Vuelve a hacer clic en C4, arrastra su marca azul hasta C6 y haz clic en C6."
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
        "id": "analisis-de-datos/google-sheets/referencias/rangos-con-nombre/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Paquetes después de pulsar Entrar en C4 y arrastrar hasta C6. La columna en total muestra 20, 60 y 40, igual que antes. C6 está seleccionada y la barra de fórmulas muestra =B6*paquetes_pedidos.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Paquetes",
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
                        "value": "paquetes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "ref": "A2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "producto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "en cada uno"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "en total"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": true,
                        "tabla": null,
                        "value": "40"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "C6",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C6"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=B6*paquetes_pedidos"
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
                  "activa": "Paquetes",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026",
                    "Semana",
                    "Paquetes"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los números son los mismos; lo que mejora es la fórmula, que ahora se explica sola. Al arrastrar, B4 pasó a B6 y el nombre no cambió: apunta siempre a B1, como si llevara los dos $."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Nombrar el número de paquetes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cobras 40 por hora de trabajo y C2 dice "
          },
          {
            "type": "inlineCode",
            "value": "=B2*$E$1"
          },
          {
            "type": "text",
            "value": ". Quieres que la fórmula diga con palabras qué multiplica. ¿Qué celda nombras, qué nombre le pones y qué escribes en C2? ¿Qué muestran C2, C3 y C4 después de arrastrar? Un compañero propone el nombre precio-hora. ¿Funciona?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Trabajos. La Silla lleva 2 horas, la Mesa 5 y la Puerta 3. A la derecha, D1 dice por hora y E1 contiene 40. C2 está seleccionada y muestra 80, y la barra de fórmulas muestra =B2*$E$1. C3 y C4 están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D",
              "E"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Trabajos",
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
                    "value": "trabajo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "horas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "a cobrar"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "por hora"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": false,
                    "tabla": null,
                    "value": "40"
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
                    "value": "Silla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": "80"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "Mesa"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "5"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "Puerta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "C2",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Taller"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C2"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=B2*$E$1"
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
              "activa": "Trabajos",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Trabajos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "rango-con-nombre",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el nombre un poco distinto. Creaste paquetes_pedidos y en C4 escribes "
          },
          {
            "type": "inlineCode",
            "value": "=B4*paquetes_pedido"
          },
          {
            "type": "text",
            "value": ", sin la s final:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Paquetes después del error. C4 muestra #NAME? y la barra de fórmulas muestra =B4*paquetes_pedido, sin la s final. C5 y C6 siguen mostrando 60 y 40.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Paquetes",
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
                    "value": "paquetes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "20"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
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
                    "ref": "A2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "producto"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "en cada uno"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "en total"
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
                    "value": "Regla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": true,
                    "tabla": null,
                    "value": "#NAME?"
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
                    "value": "Lápiz"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C5",
                    "selected": false,
                    "tabla": null,
                    "value": "60"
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
                    "value": "Goma"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C6",
                    "selected": false,
                    "tabla": null,
                    "value": "40"
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "C4",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Papelería"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C4"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=B4*paquetes_pedido"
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
              "activa": "Paquetes",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Compra",
                "Precios 2026",
                "Semana",
                "Paquetes"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "#NAME?"
          },
          {
            "type": "text",
            "value": " significa que Google Sheets no conoce ese nombre. Abre otra vez el menú Datos, elige Rangos con nombre y mira en la lista cómo está escrito. Después corrige la fórmula."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/referencias/rangos-con-nombre",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es como guardar un contacto en el celular: buscas a tu hermana por su nombre y el teléfono sabe qué número marcar. Aquí escribes paquetes_pedidos y Google Sheets sabe a qué celda ir."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La celda B1 de la hoja Paquetes, que contiene 20, recibe el nombre paquetes_pedidos. La fórmula =B5*paquetes_pedidos usa ese nombre y muestra 60, que es 3 por 20.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "B1 de Paquetes · 20"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "B1 de Paquetes · 20",
                  "hasta": "paquetes_pedidos",
                  "rotulo": "se llama"
                }
              ],
              "nodos": [
                {
                  "rotulo": "paquetes_pedidos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "paquetes_pedidos",
                  "hasta": "=B5*paquetes_pedidos · 60",
                  "rotulo": "se usa en"
                }
              ],
              "nodos": [
                {
                  "rotulo": "=B5*paquetes_pedidos · 60"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "B1 de Paquetes · 20 → paquetes_pedidos: se llama",
            "paquetes_pedidos → =B5*paquetes_pedidos · 60: se usa en"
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
            "value": "Un nombre también puede abarcar varias celdas, como D2:D4. Te servirá cuando una cuenta reciba un rango entero (en «Agregación»)."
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
            "value": "A poner nombre a una celda o a un rango y a usar ese nombre en una fórmula."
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
            "value": "En Paquetes, "
          },
          {
            "type": "inlineCode",
            "value": "=B4*$B$1"
          },
          {
            "type": "text",
            "value": " calcula bien, pero no dice qué hay en B1: hay que ir a mirar. "
          },
          {
            "type": "inlineCode",
            "value": "=B4*paquetes_pedidos"
          },
          {
            "type": "text",
            "value": " se entiende al leerla, también dentro de seis meses."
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
            "value": "Elige un nombre que diga qué hay dentro, no dónde está."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Nombra solo lo que uses en varias fórmulas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/63175?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno",
      "analisis-de-datos/google-sheets/referencias/absolutas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo gasto_2026. El primero lleva un espacio, el tercero empieza con un número y B2 ya es la dirección de una celda."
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
            "value": "Nombras E1. Un buen nombre es precio_hora: dice qué guarda la celda. El de tu compañero no funciona, porque el guion no es letra, número ni guion bajo. En C2 escribes "
          },
          {
            "type": "inlineCode",
            "value": "=B2*precio_hora"
          },
          {
            "type": "text",
            "value": " y arrastras hasta C4. Aparecen 80, 200 y 120:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Trabajos después de arrastrar y volver a hacer clic en C2. La columna a cobrar muestra 80, 200 y 120, y la barra de fórmulas muestra =B2*precio_hora.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D",
              "E"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Trabajos",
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
                    "value": "trabajo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "horas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "a cobrar"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "por hora"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": false,
                    "tabla": null,
                    "value": "40"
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
                    "value": "Silla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
                    "tabla": null,
                    "value": "80"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "Mesa"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "5"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "200"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "Puerta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": "120"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "C2",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Taller"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C2"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=B2*precio_hora"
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
              "activa": "Trabajos",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Trabajos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "terminos": [
      "rango con nombre",
      "rangos con nombre"
    ],
    "titulo": "Rangos con nombre"
  },
  "analisis-de-datos/google-sheets/referencias/relativas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que copias B4 de Semana en C5: una columna a la derecha y una fila abajo. ¿Qué fórmula queda y qué muestra?"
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
            "value": "En Google Sheets, una "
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
            "value": " se escribe solo con la letra y el número de la celda, como B2, lleve o no delante el nombre de una hoja. Cuando copias la fórmula, la referencia se desplaza tanto como la copia: una fila más abajo, el número aumenta en uno; una columna más a la derecha, la letra avanza una. El nombre de la hoja no cambia."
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
                "value": "Sigues en Papelería. C2 de Compra guarda "
              },
              {
                "type": "inlineCode",
                "value": "='Precios 2026'!B2"
              },
              {
                "type": "text",
                "value": ", de la ficha anterior."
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
                        "value": "Haz clic en C2."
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
                        "value": "Arrastra su marca azul hasta C4 y suelta. El 5 y el 8 que habías escrito se reemplazan."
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
                        "value": "Haz clic en C4 y mira la barra de fórmulas."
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
        "id": "analisis-de-datos/google-sheets/referencias/relativas/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Compra después de arrastrar. La columna precio muestra 25, 6 y 9, y la columna importe, 75, 60 y 36. C4 está seleccionada y la barra de fórmulas muestra ='Precios 2026'!B4.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Compra",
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
                        "value": "nombre"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cantidad"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "25"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "75"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "Goma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "9"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "36"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "C4",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "C4"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "='Precios 2026'!B4"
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
                  "activa": "Compra",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "C4 está dos filas debajo de C2, así que B2 pasó a B4. C3 lee B3. Los importes se calculan de nuevo solos: 75, 60 y 36."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Esto funciona porque los productos están en el mismo orden en las dos hojas. La fórmula sigue la posición, no el nombre del producto."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Copiar una fórmula hacia abajo"
      },
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "La papelería también anota lo que vende. Quieres saber cuántos productos salieron cada día."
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
                        "value": "En Papelería, agrega una hoja, llámala Semana y escribe la tabla del resultado, filas 1 a 3, empezando en A1."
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
                        "value": "En A4 escribe total. En B4 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B2+B3"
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
                        "value": "Vuelve a hacer clic en B4 y arrastra su marca azul hacia la derecha, hasta D4."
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
                        "value": "Haz clic en D4."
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
        "id": "analisis-de-datos/google-sheets/referencias/relativas/2",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "Google Sheets en la hoja Semana después de pulsar Entrar en B4 y arrastrar hasta D4. El lunes hubo 2 reglas y 6 lápices; el martes, 4 y 3; el miércoles, 1 y 5. La fila total muestra 8, 7 y 6. D4 está seleccionada y la barra de fórmulas muestra =D2+D3.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Semana",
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
                        "value": "producto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "lunes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "martes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "miércoles"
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
                        "value": "Regla"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": "Lápiz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "5"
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
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "7"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": true,
                        "tabla": null,
                        "value": "6"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "D4",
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
                  "donde": "arriba del todo, a la izquierda",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre del archivo",
                  "id": "nombre-del-archivo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Papelería"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del archivo",
                  "elegido": null,
                  "en": "Menu bar",
                  "es": "Barra de menús",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Editar",
                    "Ver",
                    "Insertar",
                    "Formato",
                    "Datos",
                    "Herramientas",
                    "Extensiones",
                    "Ayuda"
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
                  "en": "Name box",
                  "es": "Cuadro de nombre",
                  "id": "cuadro-de-nombre",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "D4"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=D2+D3"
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
                  "activa": "Semana",
                  "area": "pestanas",
                  "boton": {
                    "en": "Add sheet",
                    "es": "Agregar hoja",
                    "inicio": true,
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula",
                  "elegido": null,
                  "en": "Sheet tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Compra",
                    "Precios 2026",
                    "Semana"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La letra pasó de B a C y luego a D. Los números 2 y 3 no cambiaron, porque la fórmula siguió en la fila 4."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Copiar una fórmula hacia la derecha"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna medidor tiene la lectura de luz al final de cada mes. El consumo de un mes es su lectura menos la del mes anterior (el guion, -, resta). ¿Qué escribes en C3, hasta dónde arrastras y qué números aparecen? ¿Por qué no empiezas en C2?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "Google Sheets en la hoja Luz del archivo Casa. La columna medidor contiene 500 en enero, 620 en febrero, 710 en marzo y 850 en abril. La columna consumo está vacía y C3 está seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Luz",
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
                    "value": "mes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "medidor"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "consumo"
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
                    "value": "enero"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "500"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "febrero"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "620"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": true,
                    "tabla": null,
                    "value": ""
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
                    "value": "marzo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "710"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "abril"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "850"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C5",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 5
              }
            ],
            "selection": "C3",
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
              "donde": "arriba del todo, a la izquierda",
              "elegido": null,
              "en": "File name",
              "es": "Nombre del archivo",
              "id": "nombre-del-archivo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Casa"
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre del archivo",
              "elegido": null,
              "en": "Menu bar",
              "es": "Barra de menús",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Editar",
                "Ver",
                "Insertar",
                "Formato",
                "Datos",
                "Herramientas",
                "Extensiones",
                "Ayuda"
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
              "en": "Name box",
              "es": "Cuadro de nombre",
              "id": "cuadro-de-nombre",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C3"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombre, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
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
              "activa": "Luz",
              "area": "pestanas",
              "boton": {
                "en": "Add sheet",
                "es": "Agregar hoja",
                "inicio": true,
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula",
              "elegido": null,
              "en": "Sheet tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Compras",
                "Luz"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "referencia-relativa",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Arrastrar una columna de más. Si llegas hasta E4, esa celda guarda "
          },
          {
            "type": "inlineCode",
            "value": "=E2+E3"
          },
          {
            "type": "text",
            "value": ", suma dos celdas vacías y muestra 0. Parece un día sin ventas, pero ese día no existe en la tabla. Ese 0 se quita con un clic en E4 y la tecla que borra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/referencias/relativas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una fórmula copiada dice lo mismo desde su nuevo lugar. Es como decir «la casa de al lado»: si te mudas, la casa de al lado es otra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una hoja en la que C2 guarda "
          },
          {
            "type": "inlineCode",
            "value": "=B2"
          },
          {
            "type": "text",
            "value": ". Para C2, B2 es «la celda de mi izquierda». Cada copia lee la celda de su propia izquierda:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "C2 guarda =B2, la celda de su izquierda. Copiada una fila abajo, C3 guarda =B3. Copiada una columna a la derecha, D2 guarda =C2. Las tres leen la celda que tienen a la izquierda.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "copiada",
                  "resaltada": false
                },
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "guarda",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "original"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "una fila abajo"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "a la derecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "D2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=C2"
                  }
                ]
              ],
              "nombre": "copias de C2"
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
            "value": "Si el destino no está junto a la celda original, copia y pega: las referencias se ajustan igual que al arrastrar. Haz clic en la celda, mantén pulsada la tecla de control y pulsa C (Ctrl + C). Después haz clic en el destino y haz lo mismo con la V (Ctrl + V). En una computadora de Apple se usa la tecla ⌘ (⌘ + C y ⌘ + V)."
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
            "value": "A saber qué celda leerá cada copia de una fórmula antes de copiarla."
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
            "value": "En Compra, C2 ya lee el precio de la regla. Faltan el lápiz y la goma, y podrían ser cien productos más. Copiar la fórmula es rápido, siempre que sepas qué va a leer cada copia."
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
            "value": "Hacia abajo cambian los números; hacia los lados, las letras."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Revisa la última copia: si esa está bien, las del medio también suelen estarlo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/78413?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno",
      "analisis-de-datos/google-sheets/referencias/otra-hoja"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=C3+C4"
          },
          {
            "type": "text",
            "value": ". La letra avanza una y cada número sube uno. Muestra 10: los 3 lápices del martes más el total 7."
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
            "value": "Escribes "
          },
          {
            "type": "inlineCode",
            "value": "=B3-B2"
          },
          {
            "type": "text",
            "value": " en C3 y arrastras hasta C5. Aparecen 120, 90 y 140. En C2 no se puede calcular: antes de enero no hay otra lectura, solo el título de la columna."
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
