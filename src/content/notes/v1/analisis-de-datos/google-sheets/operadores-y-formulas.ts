// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 102 está en la fila 3. Su importe es 300 y su costo, 180. ¿Qué fórmula da su utilidad? ¿Cuánto es?"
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
                "value": "operadores aritméticos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " hacen una cuenta con dos números y devuelven otro número: "
          },
          {
            "type": "inlineCode",
            "value": "+"
          },
          {
            "type": "text",
            "value": " suma, "
          },
          {
            "type": "inlineCode",
            "value": "-"
          },
          {
            "type": "text",
            "value": " resta, "
          },
          {
            "type": "inlineCode",
            "value": "*"
          },
          {
            "type": "text",
            "value": " multiplica, "
          },
          {
            "type": "inlineCode",
            "value": "/"
          },
          {
            "type": "text",
            "value": " divide y "
          },
          {
            "type": "inlineCode",
            "value": "^"
          },
          {
            "type": "text",
            "value": " eleva a una potencia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "potencia"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", el número de la derecha dice cuántas veces se usa el de la izquierda en la multiplicación. "
          },
          {
            "type": "inlineCode",
            "value": "3^2"
          },
          {
            "type": "text",
            "value": " es 3 × 3 = 9 y "
          },
          {
            "type": "inlineCode",
            "value": "3^3"
          },
          {
            "type": "text",
            "value": " es 3 × 3 × 3 = 27."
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
                "value": "La utilidad es lo que queda del importe después de restar el costo. En la fila 2 de Ventas, el importe es J2 y el costo de todas las unidades, K2:"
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
              "descripcion": "La hoja Ventas del archivo Tienda. En la fila 2, el importe J2 es 200 y el costo total K2 es 120.",
              "hoja": {
                "columns": [
                  "I",
                  "J",
                  "K"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Ventas",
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
                        "value": "canal"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K1",
                        "selected": false,
                        "tabla": null,
                        "value": "costo_total"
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
                        "value": "web"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J2",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K2",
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
                        "ref": "I3",
                        "selected": false,
                        "tabla": null,
                        "value": "store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J3",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K3",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "J2",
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
                  "valor": "J2"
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
                  "valor": "=E2*F2"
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
                  "activa": "Ventas",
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
              "code": "=Ventas!J2-Ventas!K2",
              "exampleId": "analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica/1",
              "exampleTitle": "Calcular la utilidad de un pedido",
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
        "id": "analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica/1",
        "resultado": [
          {
            "datos": {
              "code": "80",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 80 y la barra de fórmulas, =Ventas!J2-Ventas!K2.",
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
                        "value": "80"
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
                  "valor": "=Ventas!J2-Ventas!K2"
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
                "value": "200 − 120 = 80. A la izquierda va el importe y a la derecha, lo que le quitas. Al revés daría −80, como si la tienda hubiera perdido dinero."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular la utilidad de un pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un huerto cuadrado mide 4 metros de lado y tienes 160 semillas. La superficie de un cuadrado es el lado multiplicado por sí mismo. ¿Qué escribes en B4, con el signo ^, y qué muestra? ¿Y en B5, para saber cuántas semillas van en cada metro cuadrado?"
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
          "descripcion": "La hoja Siembra del archivo Huerto. B2, el lado, es 4 y B3, las semillas, 160. B4, la superficie, y B5, las semillas por metro cuadrado, están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Siembra",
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
                    "value": "lado"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "4"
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
                    "value": "semillas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "160"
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
                    "value": "superficie"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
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
                    "value": "por metro"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 5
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
              "valor": "Huerto"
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
              "activa": "Siembra",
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
                "Siembra"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "operador-aritmetico",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dividir entre una celda vacía. En esta hoja, D3 contiene "
          },
          {
            "type": "inlineCode",
            "value": "=B3/C3"
          },
          {
            "type": "text",
            "value": " y muestra "
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": ":"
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
          "descripcion": "La hoja Cajas. La caja A costó 120, trae 8 piezas y cada una sale en 15. La caja B costó 90 y la celda de sus piezas, C3, está vacía. D3 contiene =B3/C3 y muestra #DIV/0!",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Cajas",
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
                    "value": "caja"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "costo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "piezas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "por pieza"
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
                    "value": "A"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "120"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "8"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": "15"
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
                    "value": "B"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "90"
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
                    "selected": true,
                    "tabla": null,
                    "value": "#DIV/0!"
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "D3",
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
              "valor": "Reparto"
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
              "valor": "D3"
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
              "valor": "=B3/C3"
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
              "activa": "Cajas",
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
                "Entregas",
                "Cajas"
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
            "value": "En una cuenta, una celda vacía vale 0, y no se puede dividir entre 0. Escribe en C3 cuántas piezas trae la caja. Con 6, D3 muestra 15."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es una calculadora escrita. Como el teclado no tiene × ni ÷, se usan * y /. El quinto signo, ^, multiplica un número por sí mismo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco signos con un ejemplo cada uno. Más suma, 3 más 2 da 5. Menos resta, 3 menos 2 da 1. Asterisco multiplica, 3 por 2 da 6. Barra divide, 6 entre 2 da 3. El acento circunflejo eleva, 3 elevado a 2 da 9.",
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
                    "valor": "=3+2 → 5"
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
                    "valor": "=3-2 → 1"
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
                    "valor": "=3*2 → 6"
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
                    "valor": "=6/2 → 3"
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
                    "valor": "=3^2 → 9"
                  }
                ]
              ],
              "nombre": "cinco signos"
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
            "value": "Si pulsas la tecla del signo ^ y no aparece nada, pulsa después la barra espaciadora. En muchos teclados en español, ese signo espera a la tecla siguiente."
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
            "value": "A sumar, restar, multiplicar, dividir y elevar a una potencia con signos del teclado."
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
            "value": "La tienda cobró 200 por un pedido, pero los productos le costaron 120. Quieres que la hoja calcule cuánto ganó, y que lo haga igual con cualquier otro pedido."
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
            "value": "Al restar y al dividir importa qué número va primero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Elevar no es multiplicar por el segundo número: 3^2 es 9, no 6."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093973?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=Ventas!J3-Ventas!K3"
          },
          {
            "type": "text",
            "value": ", que da 120."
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
            "value": "En B4, "
          },
          {
            "type": "inlineCode",
            "value": "=B2^2"
          },
          {
            "type": "text",
            "value": ": 4 × 4 = 16 metros cuadrados. En B5, "
          },
          {
            "type": "inlineCode",
            "value": "=B3/B4"
          },
          {
            "type": "text",
            "value": ": 160 ÷ 16 = 10 semillas en cada uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "operador aritmético",
      "operadores aritméticos",
      "potencia",
      "potencias"
    ],
    "titulo": "Aritmética"
  },
  "analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "J2 vale 200 y J4 vale 600. ¿Qué contestan "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!J2>=500"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!J4>600"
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
            "value": "Un operador de "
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
            "value": " mira los valores que tiene a los lados y devuelve "
          },
          {
            "type": "inlineCode",
            "value": "TRUE"
          },
          {
            "type": "text",
            "value": " o "
          },
          {
            "type": "inlineCode",
            "value": "FALSE"
          },
          {
            "type": "text",
            "value": ". En un archivo en español quizá veas VERDADERO y FALSO."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los signos de dos teclas se escriben juntos y en ese orden: "
          },
          {
            "type": "inlineCode",
            "value": "<>"
          },
          {
            "type": "text",
            "value": ", "
          },
          {
            "type": "inlineCode",
            "value": ">="
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "<="
          },
          {
            "type": "text",
            "value": ". La comparación se hace al final, cuando ya están hechas las cuentas: en "
          },
          {
            "type": "inlineCode",
            "value": "=5>3+1"
          },
          {
            "type": "text",
            "value": " primero se suma 3 + 1 y después se compara 5 con 4."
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
                "value": "¿El pedido 103 tiene el envío gratis? Está en la fila 4 de Ventas, y su importe es J4:"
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
              "descripcion": "La hoja Ventas del archivo Tienda. En la fila 4, la del pedido 103, el importe J4 es 600.",
              "hoja": {
                "columns": [
                  "I",
                  "J",
                  "K"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Ventas",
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
                        "value": "canal"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K1",
                        "selected": false,
                        "tabla": null,
                        "value": "costo_total"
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
                        "value": "web"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J2",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K2",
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
                        "ref": "I3",
                        "selected": false,
                        "tabla": null,
                        "value": "store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J3",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K3",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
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
                        "value": "web"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "J4",
                        "selected": true,
                        "tabla": null,
                        "value": "600"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K4",
                        "selected": false,
                        "tabla": null,
                        "value": "360"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "J4",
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
                  "valor": "J4"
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
                  "valor": "=E4*F4"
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
                  "activa": "Ventas",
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
              "code": "=Ventas!J4>=500",
              "exampleId": "analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones/1",
              "exampleTitle": "Comprobar un umbral",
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
        "id": "analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones/1",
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, =Ventas!J4>=500.",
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
                        "value": "TRUE"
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
                  "valor": "=Ventas!J4>=500"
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
                "value": "600 pasa de 500, y la respuesta es TRUE: el envío es gratis. Con 500 exactos también lo sería, porque >= acepta el mayor y el igual."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar un umbral"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un juego de la feria sube quien mide 120 cm o más. ¿Qué escribes en C2 para copiarlo hasta C4? ¿Qué muestra cada celda? Si en vez de ese signo usas >, ¿quién se queda sin subir?"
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
          "descripcion": "La hoja Juego del archivo Feria. Inés mide 118 cm; Bruno, 120, y Carla, 135. La columna ¿sube? está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Juego",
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
                    "value": "estatura"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "¿sube?"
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
                    "value": "Inés"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "118"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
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
                    "value": "Bruno"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "120"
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
                    "value": "Carla"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "135"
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
              "valor": "Feria"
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
              "activa": "Juego",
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
                "Juego"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "comparacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el igual delante: "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!J4=>500"
          },
          {
            "type": "text",
            "value": ". La celda muestra "
          },
          {
            "type": "inlineCode",
            "value": "#ERROR!"
          },
          {
            "type": "text",
            "value": ":"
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
          "descripcion": "La hoja Practica con los signos al revés. A1 muestra #ERROR! y la barra de fórmulas, =Ventas!J4=>500.",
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
                    "value": "#ERROR!"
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
              "valor": "=Ventas!J4=>500"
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
            "value": "Google Sheets no conoce el signo =>. Se escribe como se dice, «mayor o igual»: primero > y después =."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una comparación es una pregunta que solo admite dos respuestas, sí o no. Google Sheets contesta TRUE (verdadero) si es que sí y FALSE (falso) si es que no."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Seis signos y un caso en que cada uno contesta TRUE. Igual, 3=3. Distinto, 3<>4. Mayor, 5>4. Menor, 4<5. Mayor o igual, 5>=5. Menor o igual, 4<=5.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "signo",
                  "resaltada": false
                },
                {
                  "nombre": "pregunta si es",
                  "resaltada": false
                },
                {
                  "nombre": "da TRUE",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "="
                  },
                  {
                    "resaltada": false,
                    "valor": "igual"
                  },
                  {
                    "resaltada": false,
                    "valor": "3=3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "<>"
                  },
                  {
                    "resaltada": false,
                    "valor": "distinto"
                  },
                  {
                    "resaltada": false,
                    "valor": "3<>4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ">"
                  },
                  {
                    "resaltada": false,
                    "valor": "mayor"
                  },
                  {
                    "resaltada": false,
                    "valor": "5>4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "<"
                  },
                  {
                    "resaltada": false,
                    "valor": "menor"
                  },
                  {
                    "resaltada": false,
                    "valor": "4<5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ">="
                  },
                  {
                    "resaltada": false,
                    "valor": "mayor o igual"
                  },
                  {
                    "resaltada": false,
                    "valor": "5>=5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "<="
                  },
                  {
                    "resaltada": false,
                    "valor": "menor o igual"
                  },
                  {
                    "resaltada": false,
                    "valor": "4<=5"
                  }
                ]
              ],
              "nombre": "seis preguntas"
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
            "value": "A hacerle a la hoja una pregunta de sí o no, como «¿este importe llega a 500?»."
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
            "value": "La tienda regala el envío a partir de 500. Ese número es el umbral: desde ahí cambia el trato. Revisar los pedidos uno por uno cansa y confunde; la hoja contesta sola."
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
            "value": "El primer = abre la fórmula; otro más adelante pregunta si dos valores son iguales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de elegir el signo, decide qué pasa justo en el límite."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093975?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las dos, FALSE. 200 no llega a 500. Y 600 no es mayor que 600: es igual."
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
            "value": "=B2>=120"
          },
          {
            "type": "text",
            "value": ". C2 muestra FALSE; C3 y C4, TRUE. Con "
          },
          {
            "type": "inlineCode",
            "value": "=B2>120"
          },
          {
            "type": "text",
            "value": ", Bruno se queda sin subir: mide justo 120, y 120 no es mayor que 120."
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
  "analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué muestra "
          },
          {
            "type": "inlineCode",
            "value": "=Clientes!B2&Clientes!C2"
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
            "value": "El signo "
          },
          {
            "type": "inlineCode",
            "value": "&"
          },
          {
            "type": "text",
            "value": " (ampersand) "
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
            "value": ": une los dos valores que tiene a los lados y devuelve un solo texto. Si uno es un número, también lo trata como texto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un texto que escribes dentro de la fórmula va entre comillas dobles ("
          },
          {
            "type": "inlineCode",
            "value": "\""
          },
          {
            "type": "text",
            "value": "). Así Google Sheets sabe que son letras y no una celda. El signo & se calcula después de + y -, y antes de comparar."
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
                "value": "El primer cliente está en la fila 2 de Clientes: su nombre es B2 y su país, C2."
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
              "descripcion": "La hoja Clientes del archivo Tienda. En la fila 2, el nombre B2 es Ana y el país C2 es Mexico.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Clientes",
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
                        "value": "id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "nombre"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "pais"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "B2",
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
                  "valor": "B2"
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
                  "valor": "Ana"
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
                  "activa": "Clientes",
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
                        "value": "Escribe esta fórmula. Entre las comillas van un espacio, un guion y otro espacio:"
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
              "code": "=Clientes!B2&\" - \"&Clientes!C2",
              "exampleId": "analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con/1",
              "exampleTitle": "Construir una etiqueta",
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
                        "value": "Pulsa Entrar y vuelve a hacer clic en A1."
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
        "id": "analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con/1",
        "resultado": [
          {
            "datos": {
              "code": "Ana - Mexico",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Ana - Mexico y la barra de fórmulas, la fórmula con el guion entre comillas.",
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
                        "value": "Ana - Mexico"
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
                  "valor": "=Clientes!B2&\" - \"&Clientes!C2"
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
                "value": "El primer & une Ana con el guion; el segundo agrega Mexico, sin acento, tal como está en la hoja. Las comillas no se ven en el resultado."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Construir una etiqueta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En C2 quieres leer Lima a Quito, con una fórmula que puedas copiar a C3. ¿Qué escribes? ¿Qué muestra C3? ¿Qué mostraría C2 si olvidas los espacios dentro de las comillas?"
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
          "descripcion": "La hoja Rutas del archivo Viajes. La fila 2 va de Lima a Quito y la fila 3, de Bogotá a Panamá. La columna ruta está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Rutas",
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
                    "value": "origen"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "destino"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "ruta"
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
                    "value": "Lima"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "Quito"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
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
                    "value": "Bogotá"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Panamá"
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
              "valor": "Viajes"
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
              "activa": "Rutas",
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
                "Rutas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "concatenacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar + para unir palabras. "
          },
          {
            "type": "inlineCode",
            "value": "=Clientes!B2+Clientes!C2"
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
            "value": ":"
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
          "descripcion": "La hoja Practica con el signo más. A1 muestra #VALUE! y la barra de fórmulas, =Clientes!B2+Clientes!C2.",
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
                    "value": "#VALUE!"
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
              "valor": "=Clientes!B2+Clientes!C2"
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
            "value": "El signo + suma números, y B2 y C2 guardan textos. Cambia + por &."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El signo & es el enganche entre dos vagones de tren: une el de la izquierda con el de la derecha y no pone nada en medio. Si quieres un guion o un espacio, es otro vagón y también se engancha."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Clientes!B2 aporta Ana; el texto entre comillas aporta un guion con un espacio a cada lado; Clientes!C2 aporta Mexico. Unidos con & forman Ana - Mexico.",
          "operacion": "unir con &",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pieza",
                  "resaltada": false
                },
                {
                  "nombre": "aporta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Clientes!B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "\" - \""
                  },
                  {
                    "resaltada": false,
                    "valor": "guion con espacios"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Clientes!C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ]
              ],
              "nombre": "tres vagones"
            },
            {
              "columnas": [
                {
                  "nombre": "etiqueta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana - Mexico"
                  }
                ]
              ],
              "nombre": "el tren completo"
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
            "value": "Vas a imprimir una etiqueta por cliente con su nombre y su país. En la hoja Clientes están en dos columnas, y volver a escribirlos juntos trae errores."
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
            "value": "Para sumar, +; para unir, &."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que quieres ver tal cual va entre comillas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093592?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno",
      "analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "AnaMexico, todo junto: nadie puso nada entre los dos."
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
            "value": "=A2&\" a \"&B2"
          },
          {
            "type": "text",
            "value": ". Copiada a C3 muestra Bogotá a Panamá. Sin los espacios, C2 mostraría todo pegado (LimaaQuito)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "concatenar",
      "concatena",
      "concatenación"
    ],
    "titulo": "Concatenación con &"
  },
  "analisis-de-datos/google-sheets/operadores-y-formulas/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En "
          },
          {
            "type": "inlineCode",
            "value": "=B2+5"
          },
          {
            "type": "text",
            "value": ", ¿cuál es el operador? ¿Qué tiene a cada lado?"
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
                "value": "operador"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un signo que dice qué hacer con los valores que tiene a los lados. El asterisco ("
          },
          {
            "type": "inlineCode",
            "value": "*"
          },
          {
            "type": "text",
            "value": "), por ejemplo, los multiplica. Cada valor puede ser una referencia, como "
          },
          {
            "type": "inlineCode",
            "value": "Ventas!E2"
          },
          {
            "type": "text",
            "value": ", o una constante, como 100. El signo igual del principio no es un operador: avisa a Google Sheets de que lo que sigue es una fórmula."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay operadores para hacer cuentas, para comparar y para unir textos. Los verás en las fichas que siguen."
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
                "value": "El pedido 101 está en la fila 2 de Ventas. Su cantidad es E2 y su precio, F2:"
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
              "descripcion": "La hoja Ventas del archivo Tienda. En la fila 2, la del pedido 101, la cantidad E2 es 2 y el precio F2 es 100.",
              "hoja": {
                "columns": [
                  "D",
                  "E",
                  "F"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Ventas",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "producto_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": null,
                        "value": "cantidad"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F1",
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
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "P1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F2",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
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
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "P2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F3",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "E2",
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
                  "valor": "E2"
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
                  "valor": "2"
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
                  "activa": "Ventas",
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
              "code": "=Ventas!E2*Ventas!F2",
              "exampleId": "analisis-de-datos/google-sheets/operadores-y-formulas/definicion/1",
              "exampleTitle": "Calcular el importe de un pedido",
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
        "id": "analisis-de-datos/google-sheets/operadores-y-formulas/definicion/1",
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 200 y la barra de fórmulas, =Ventas!E2*Ventas!F2.",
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
                        "value": "200"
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
                  "valor": "=Ventas!E2*Ventas!F2"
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
                "value": "La fórmula lee la cantidad, 2, y el precio, 100. El operador los multiplica: 2 × 100 = 200, el importe del pedido."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular el importe de un pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Salida anotas lo que cuesta ir al cine. B5 contiene "
          },
          {
            "type": "inlineCode",
            "value": "=B2*B3+B4"
          },
          {
            "type": "text",
            "value": ". ¿Qué operadores usa? Di con palabras lo que calcula y comprueba el número."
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
          "descripcion": "La hoja Salida del archivo Cine. B2 son 3 entradas, B3 es el precio, 45, y B4 son las palomitas, 20. B5, seleccionada, muestra 155, y la barra de fórmulas, =B2*B3+B4.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Salida",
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
                    "value": "entradas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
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
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "45"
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
                    "value": "palomitas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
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
                    "value": "total"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": "155"
                  }
                ],
                "fija": false,
                "number": 5
              }
            ],
            "selection": "B5",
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
              "valor": "Cine"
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
              "valor": "B5"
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
              "valor": "=B2*B3+B4"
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
              "activa": "Salida",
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
                "Salida"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "operador",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsar Entrar con la fórmula a medias. Si escribes "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!E2*"
          },
          {
            "type": "text",
            "value": " y te detienes, la celda muestra "
          },
          {
            "type": "inlineCode",
            "value": "#ERROR!"
          },
          {
            "type": "text",
            "value": ":"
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
          "descripcion": "La hoja Practica con la fórmula a medias. A1 muestra #ERROR! y la barra de fórmulas, =Ventas!E2*, sin nada después del asterisco.",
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
                    "value": "#ERROR!"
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
              "valor": "=Ventas!E2*"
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
            "value": "Al asterisco le falta el valor de la derecha, y Google Sheets no entiende la fórmula. Haz doble clic en la celda, agrega "
          },
          {
            "type": "inlineCode",
            "value": "Ventas!F2"
          },
          {
            "type": "text",
            "value": " al final y pulsa Entrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/operadores-y-formulas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una fórmula es una frase corta: «cantidad por precio». Tiene dos cosas, la cantidad y el precio, y una palabra que dice qué hacer con ellas, «por». En la fórmula, esa palabra es un signo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fórmula =Ventas!E2*Ventas!F2 tiene cuatro piezas. El signo igual se lee calcula; Ventas!E2 es la cantidad, 2; el asterisco, resaltado, se lee por; Ventas!F2 es el precio, 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pieza",
                  "resaltada": false
                },
                {
                  "nombre": "se lee",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "="
                  },
                  {
                    "resaltada": false,
                    "valor": "calcula"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ventas!E2"
                  },
                  {
                    "resaltada": false,
                    "valor": "la cantidad, 2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "*"
                  },
                  {
                    "resaltada": true,
                    "valor": "por"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ventas!F2"
                  },
                  {
                    "resaltada": false,
                    "valor": "el precio, 100"
                  }
                ]
              ],
              "nombre": "la fórmula, por piezas"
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
            "value": "A separar una fórmula en sus piezas: los valores que toma y el signo que dice qué hacer con ellos."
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
            "value": "Alguien te comparte una hoja con "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!E2*Ventas!F2"
          },
          {
            "type": "text",
            "value": " y te pregunta qué calcula. De corrido parece una clave secreta. Pieza por pieza se entiende, y así también escribirás las tuyas."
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
            "value": "Para entender una fórmula ajena, busca primero sus operadores."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si cambias solo el operador, los mismos datos responden a otra pregunta."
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
            "value": "El operador es +. A su izquierda hay una referencia, B2, y a su derecha, una constante, 5."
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
            "value": "Usa dos: * y +. Multiplica las entradas por su precio y suma las palomitas. 3 × 45 = 135, y 135 + 20 = 155."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "operador",
      "operadores"
    ],
    "titulo": "Operadores y fórmulas"
  },
  "analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos": {
    "anticipa": [
      "prueba-de-tipo"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué muestra "
          },
          {
            "type": "inlineCode",
            "value": "=QUOTIENT(250,Ventas!J4)"
          },
          {
            "type": "text",
            "value": ", con los argumentos al revés?"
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
                "value": "función"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un cálculo ya preparado que tiene un nombre. Se escribe el nombre y, entre paréntesis, sus "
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
            "value": ": los datos que necesita, separados por comas y en el orden que la función pide. Cada argumento puede ser una constante, una referencia u otra cuenta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Ya usaste una, de un solo argumento, en «Tipos y formatos»: la que responde si una celda guarda un número ("
          },
          {
            "type": "inlineCode",
            "value": "ISNUMBER"
          },
          {
            "type": "text",
            "value": ")."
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
                "type": "inlineCode",
                "value": "QUOTIENT"
              },
              {
                "type": "text",
                "value": " (COCIENTE en español) dice cuántas veces cabe entero un número en otro. Pide dos argumentos: primero, lo que repartes; después, lo que toma cada parte. Aquí, el importe del pedido 103, J4 de Ventas, y 250."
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
              "code": "=QUOTIENT(Ventas!J4,250)",
              "exampleId": "analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos/1",
              "exampleTitle": "Contar regalos completos",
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
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Mientras escribes el nombre, Google Sheets abre un recuadro de ayuda que dice qué argumentos pide."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos/1",
        "resultado": [
          {
            "datos": {
              "code": "2",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2 y la barra de fórmulas, =QUOTIENT(Ventas!J4,250).",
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
                        "value": "2"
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
                  "valor": "=QUOTIENT(Ventas!J4,250)"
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
                "value": "250 cabe 2 veces en 600: van 500, y los 100 que sobran no alcanzan para otra taza."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar regalos completos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una panadería tiene 40 panes y los vende en bolsas de 6. ¿Qué escribes en B4 para saber cuántas bolsas llena, y cuántas son? ¿Qué escribes en B5, solo con operadores, para saber cuántos panes sobran?"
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
          "descripcion": "La hoja Bolsas del archivo Panadería. B2 son 40 panes y B3, 6 panes por bolsa. B4, las bolsas llenas, y B5, los panes que sobran, están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Bolsas",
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
                    "value": "panes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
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
                    "value": "por bolsa"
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
                    "value": "bolsas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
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
                    "value": "sobran"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 5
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
              "valor": "Panadería"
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
              "activa": "Bolsas",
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
                "Bolsas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir mal el nombre, como "
          },
          {
            "type": "inlineCode",
            "value": "=QUOTIEN(Ventas!J4,250)"
          },
          {
            "type": "text",
            "value": ". La celda muestra "
          },
          {
            "type": "inlineCode",
            "value": "#NAME?"
          },
          {
            "type": "text",
            "value": ":"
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
          "descripcion": "La hoja Practica con el nombre mal escrito. A1 muestra #NAME? y la barra de fórmulas, =QUOTIEN(Ventas!J4,250), sin la T final.",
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
                    "value": "#NAME?"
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
              "valor": "=QUOTIEN(Ventas!J4,250)"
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
            "value": "Google Sheets no conoce ninguna función con ese nombre. Haz doble clic en la celda, corrige el nombre y pulsa Entrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una función es como una máquina con nombre. Le metes los datos en el orden que pide y sale un resultado. No necesitas saber qué ocurre dentro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los números 600 y 250 entran, en ese orden, en la función QUOTIENT. Sale 2, las veces completas que 250 cabe en 600.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "600 y 250"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "600 y 250",
                  "hasta": "QUOTIENT",
                  "rotulo": "entran en ese orden"
                }
              ],
              "nodos": [
                {
                  "rotulo": "QUOTIENT"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "QUOTIENT",
                  "hasta": "2",
                  "rotulo": "cuántas veces cabe"
                }
              ],
              "nodos": [
                {
                  "rotulo": "2"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "600 y 250 → QUOTIENT: entran en ese orden",
            "QUOTIENT → 2: cuántas veces cabe"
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
            "value": "El curso separa los argumentos con comas. Si tu archivo usa la coma para los decimales, escribe punto y coma: "
          },
          {
            "type": "inlineCode",
            "value": "=QUOTIENT(Ventas!J4;250)"
          },
          {
            "type": "text",
            "value": ". Se explica en «Configuración regional»."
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
            "value": "A usar una función: un cálculo que Google Sheets ya sabe hacer y al que solo le das los datos."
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
            "value": "La tienda regala una taza por cada 250 de compra. El pedido 103 suma 600, y 600 ÷ 250 es 2.4. Nadie regala 0.4 tazas: necesitas solo las completas. Ningún signo hace esa cuenta; una función, sí."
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
            "value": "Nombre, paréntesis y argumentos, sin cambiar el orden."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si una cuenta no tiene signo propio, busca si hay una función."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093436?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/definicion",
      "analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional",
      "analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "0: ahora pregunta cuántas veces cabe 600 en 250, y no cabe ninguna."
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
            "value": "En B4, "
          },
          {
            "type": "inlineCode",
            "value": "=QUOTIENT(B2,B3)"
          },
          {
            "type": "text",
            "value": ": 6 bolsas llenas. En B5, "
          },
          {
            "type": "inlineCode",
            "value": "=B2-B4*B3"
          },
          {
            "type": "text",
            "value": ": 40 − 36 = 4 panes. Se multiplica antes de restar, así que no hacen falta paréntesis."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "función",
      "funciones",
      "argumento",
      "argumentos"
    ],
    "titulo": "Funciones y argumentos"
  },
  "analisis-de-datos/google-sheets/operadores-y-formulas/porcentajes": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con entrega urgente, el mismo pedido cuesta un 10% más. ¿Qué cambias en la fórmula y cuánto se paga?"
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
            "value": "El signo "
          },
          {
            "type": "inlineCode",
            "value": "%"
          },
          {
            "type": "text",
            "value": " detrás de un número es el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "operador de porcentaje"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": divide ese número entre 100. "
          },
          {
            "type": "inlineCode",
            "value": "20%"
          },
          {
            "type": "text",
            "value": " vale 0.2 y "
          },
          {
            "type": "inlineCode",
            "value": "100%"
          },
          {
            "type": "text",
            "value": " vale 1. Tiene más prioridad que ^, * y /."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El porcentaje de una cantidad se calcula multiplicando: "
          },
          {
            "type": "inlineCode",
            "value": "=200*20%"
          },
          {
            "type": "text",
            "value": " da 40."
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
                "value": "El importe del pedido 101 es J2 de Ventas, 200."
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
              "code": "=Ventas!J2*(1-20%)",
              "exampleId": "analisis-de-datos/google-sheets/operadores-y-formulas/porcentajes/1",
              "exampleTitle": "Descontar 20%",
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
        "id": "analisis-de-datos/google-sheets/operadores-y-formulas/porcentajes/1",
        "resultado": [
          {
            "datos": {
              "code": "160",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 160 y la barra de fórmulas, =Ventas!J2*(1-20%).",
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
                        "value": "160"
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
                  "valor": "=Ventas!J2*(1-20%)"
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
                "value": "El 1 es el importe completo, el 100%. "
              },
              {
                "type": "inlineCode",
                "value": "1-20%"
              },
              {
                "type": "text",
                "value": " es la parte que queda: 1 − 0.2 = 0.8, el 80%. Los paréntesis hacen esa resta primero, y 200 × 0.8 = 160."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Descontar 20%"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una silla de 500 tiene un 15% de descuento. B3 guarda el porcentaje, con el formato Porcentaje. Usa las celdas, sin escribir 500 ni 15% en las fórmulas: ¿qué pones en B4 y en B5, y qué muestran?"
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
          "descripcion": "La hoja Ofertas del archivo Muebles. B2, el precio, es 500 y B3, el descuento, 15%. B4, el ahorro, y B5, lo que se paga, están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Ofertas",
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
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "500"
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
                    "value": "descuento"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "15%"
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
                    "value": "ahorro"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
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
                    "value": "a pagar"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 5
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
              "valor": "Muebles"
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
              "activa": "Ofertas",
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
                "Ofertas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "operador-de-porcentaje",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Restar el porcentaje sin multiplicar. "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!J2-20%"
          },
          {
            "type": "text",
            "value": " muestra 199.8, porque 20% a solas es 0.2, y 200 − 0.2 = 199.8."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un porcentaje es una parte de algo. Dile de qué: "
          },
          {
            "type": "inlineCode",
            "value": "=Ventas!J2-Ventas!J2*20%"
          },
          {
            "type": "text",
            "value": " también da 160."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/operadores-y-formulas/porcentajes",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El importe completo es el 100%, como una pizza entera. Si quitas el 20%, queda el 80%. No hace falta calcular lo que quitas: basta con tomar la parte que queda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "De un importe de 200, el 20% que se descuenta son 40 y el 80% que se paga, resaltado, son 160. El 100% es el importe completo, 200.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "parte",
                  "resaltada": false
                },
                {
                  "nombre": "porcentaje",
                  "resaltada": false
                },
                {
                  "nombre": "son",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "se descuenta"
                  },
                  {
                    "resaltada": false,
                    "valor": "20%"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "se paga"
                  },
                  {
                    "resaltada": true,
                    "valor": "80%"
                  },
                  {
                    "resaltada": true,
                    "valor": "160"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completo"
                  },
                  {
                    "resaltada": false,
                    "valor": "100%"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ]
              ],
              "nombre": "un importe de 200"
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
            "value": "A sacar un porcentaje de una cantidad y a descontarlo o aumentarlo en una sola fórmula."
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
            "value": "El pedido 101 cuesta 200 y el cliente tiene un descuento del 20%. Quieres saber cuánto paga, y poder repetir la cuenta con otros pedidos."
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
            "value": "Antes de escribir un porcentaje, contesta: ¿de qué cantidad?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al descontar multiplicas por un número menor que 1; al aumentar, por uno mayor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093982?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje",
      "analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=Ventas!J2*(1+10%)"
          },
          {
            "type": "text",
            "value": ": 200 × 1.1 = 220. El signo + agrega el 10% al importe completo."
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
            "value": "En B4, "
          },
          {
            "type": "inlineCode",
            "value": "=B2*B3"
          },
          {
            "type": "text",
            "value": ": 500 × 0.15 = 75. En B5, "
          },
          {
            "type": "inlineCode",
            "value": "=B2*(1-B3)"
          },
          {
            "type": "text",
            "value": ": 500 × 0.85 = 425. También sirve "
          },
          {
            "type": "inlineCode",
            "value": "=B2-B4"
          },
          {
            "type": "text",
            "value": ". B3 ya guarda 0.15, así que no hay que dividirla entre 100 otra vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "operador de porcentaje"
    ],
    "titulo": "Porcentajes"
  },
  "analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis": {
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
            "value": "La "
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
            "value": " es el orden en que una fórmula hace sus operaciones:"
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
                    "value": "lo que está entre paréntesis;"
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
            "value": "Los signos del mismo renglón tienen la misma prioridad. Entre ellos se avanza de izquierda a derecha."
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
                "value": "Los pedidos 101 y 102 suman 200 y 300. Para el promedio, sumas los dos y divides entre 2, porque son dos. En Practica, escribe la primera fórmula en A1 y la segunda en A2:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "=Ventas!J2+Ventas!J3/2\n=(Ventas!J2+Ventas!J3)/2",
              "exampleId": "analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis/1",
              "exampleTitle": "Promediar dos pedidos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis/1",
        "resultado": [
          {
            "datos": {
              "code": "350\n250",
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
              "descripcion": "La hoja Practica con las dos fórmulas. A1 muestra 350. A2, seleccionada, muestra 250, y la barra de fórmulas, =(Ventas!J2+Ventas!J3)/2.",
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
                        "selected": false,
                        "tabla": null,
                        "value": "350"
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
                        "selected": true,
                        "tabla": null,
                        "value": "250"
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
                "selection": "A2",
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
                  "valor": "A2"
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
                  "valor": "=(Ventas!J2+Ventas!J3)/2"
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
                "value": "La primera divide solo el 300: 300 ÷ 2 = 150, y 200 + 150 = 350. Es más que cualquiera de los dos pedidos, así que no puede ser su promedio. La segunda suma primero, 500, y la mitad es 250."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Promediar dos pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un taxi cobra 30 por subir y 12 por kilómetro. Haces 2 viajes iguales, de 10 kilómetros cada uno. ¿Qué escribes en B5 para saber el total, y cuánto es? ¿Qué habría dado sin paréntesis?"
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
          "descripcion": "La hoja Tarifa del archivo Taxi. B2, lo que cuesta subir, es 30; B3, el precio por kilómetro, 12; B4, los kilómetros, 10. B5, el total de 2 viajes, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Tarifa",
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
                    "value": "por subir"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "30"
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
                    "value": "por km"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "12"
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
                    "value": "km"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "10"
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
                    "value": "2 viajes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 5
              }
            ],
            "selection": "B5",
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
              "valor": "Taxi"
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
              "valor": "B5"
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
              "activa": "Tarifa",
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
                "Tarifa"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "prioridad-de-operadores",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que la barra divide entre todo lo que viene después. Repartes 100 caramelos entre 2 salones de 5 alumnos y escribes "
          },
          {
            "type": "inlineCode",
            "value": "=100/2*5"
          },
          {
            "type": "text",
            "value": ". Muestra 250 por alumno, más caramelos de los que tienes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con la misma prioridad se va de izquierda a derecha: 100 ÷ 2 = 50, y 50 × 5 = 250. Escribe "
          },
          {
            "type": "inlineCode",
            "value": "=100/(2*5)"
          },
          {
            "type": "text",
            "value": " y obtienes 10."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es como la fila de un aeropuerto. Multiplicar y dividir tienen paso preferente; sumar y restar esperan. Lo que va entre paréntesis pasa antes que nadie."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Sin paréntesis se multiplica primero, 3 por 20 da 60, y después se suma 5, total 65. Con paréntesis se suma primero, 20 más 5 da 25, y después se multiplica por 3, total 75.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "primero",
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
                    "resaltada": false,
                    "valor": "3*20 = 60"
                  },
                  {
                    "resaltada": false,
                    "valor": "60+5 = 65"
                  }
                ]
              ],
              "nombre": "=3*20+5"
            },
            {
              "columnas": [
                {
                  "nombre": "primero",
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
                    "resaltada": false,
                    "valor": "20+5 = 25"
                  },
                  {
                    "resaltada": false,
                    "valor": "3*25 = 75"
                  }
                ]
              ],
              "nombre": "=3*(20+5)"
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
            "value": "A saber qué parte de una fórmula se calcula primero, y a cambiar ese orden con paréntesis."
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
            "value": "Vas a enviar 3 cajas. Cada una lleva 20 de mercancía y 5 de empaque, así que esperas 75. Escribes "
          },
          {
            "type": "inlineCode",
            "value": "=3*20+5"
          },
          {
            "type": "text",
            "value": " y ves 65. Ningún aviso: la cuenta se hizo en otro orden."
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
            "value": "Un orden equivocado no da error: da otro número."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Unos paréntesis de más no estorban; si dudas, ponlos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/46977?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera da 8: 4 ÷ 2 = 2, y 10 − 2 = 8. La segunda da 3: 10 − 4 = 6, y 6 ÷ 2 = 3."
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
            "value": "=2*(B2+B3*B4)"
          },
          {
            "type": "text",
            "value": ", que da 300. Dentro de los paréntesis se multiplica antes: 12 × 10 = 120, más 30 son 150, y 2 viajes, 300."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin paréntesis, "
          },
          {
            "type": "inlineCode",
            "value": "=2*B2+B3*B4"
          },
          {
            "type": "text",
            "value": " da 180: cobra dos veces la subida y una sola vez los kilómetros."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "prioridad"
    ],
    "titulo": "Prioridad y paréntesis"
  }
};
