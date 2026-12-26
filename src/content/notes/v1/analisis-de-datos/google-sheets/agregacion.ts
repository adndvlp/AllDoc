// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/google-sheets/agregacion/average": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Llega un cuarto amigo sin caramelos. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGE(2,6,4,0)"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "AVERAGE"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (PROMEDIO en español) suma los números y divide el total entre cuántos números hay."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En un rango se salta las celdas vacías y los textos: ni los suma ni los cuenta para dividir. Un 0 escrito sí cuenta, porque es un número."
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
                "value": "Los ocho importes están en la columna J de Ventas, de J2 a J9."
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
              "code": "=AVERAGE(Ventas!J2:J9)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/average/1",
              "exampleTitle": "Calcular importe medio",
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
        "id": "analisis-de-datos/google-sheets/agregacion/average/1",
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
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 300 y la barra de fórmulas, =AVERAGE(Ventas!J2:J9).",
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
                        "value": "300"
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
                  "valor": "=AVERAGE(Ventas!J2:J9)"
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
                "value": "2400 ÷ 8 = 300: es lo que costaría cada pedido si todos costaran lo mismo. En la otra tienda, 3000 ÷ 20 = 150. Aunque vende más, cada pedido es la mitad."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular importe medio"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mides la temperatura cada tarde, pero el jueves se te olvidó. ¿Qué escribes en B7 para el promedio, y qué muestra? ¿Qué mostraría con un 0 el jueves, y por qué aquí sería un error?"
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
          "descripcion": "La hoja Semana del archivo Clima. El lunes hizo 18 grados; el martes, 22; el miércoles, 20, y el viernes, 24. La celda del jueves, B5, está vacía, y B7, la del promedio, también.",
          "hoja": {
            "columns": [
              "A",
              "B"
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
                    "value": "día"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "grados"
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
                    "value": "lunes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "18"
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
                    "value": "martes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "22"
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
                    "value": "miércoles"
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
                    "value": "jueves"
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
                    "value": "viernes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "24"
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
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "promedio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 7
              }
            ],
            "selection": "B7",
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
              "valor": "Clima"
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
              "valor": "B7"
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
                "Semana"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-average",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar vacía una celda que vale 0. El martes hubo clase y no fue nadie, pero B3 quedó sin nada, y el promedio de personas por clase sale 15:"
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
          "descripcion": "La hoja Clases del archivo Yoga. El lunes fueron 12 personas y el miércoles, 18. La celda del martes, B3, está vacía. B5 contiene =AVERAGE(B2:B4) y muestra 15.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Clases",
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
                    "value": "día"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "personas"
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
                    "value": "lunes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "12"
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
                    "value": "martes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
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
                    "value": "miércoles"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "18"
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
                    "value": "promedio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": "15"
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
              "valor": "Yoga"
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
              "valor": "=AVERAGE(B2:B4)"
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
              "activa": "Clases",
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
                "Clases"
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
            "value": "AVERAGE se salta B3 y divide 30 entre 2. Escribe 0 en B3: ahora divide 30 entre 3 y muestra 10."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/average",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres amigos tienen 2, 6 y 4 caramelos. Los juntan, son 12, y los reparten por igual. A cada uno le tocan 4, y ese es el promedio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Eva tenía 2 caramelos, Raúl 6 y Nora 4. Al repartirlos por igual, a cada uno le tocan 4. Esa columna está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "amigo",
                  "resaltada": false
                },
                {
                  "nombre": "tenía",
                  "resaltada": false
                },
                {
                  "nombre": "le tocan",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Raúl"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": true,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Nora"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": true,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "antes y después de repartir"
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
            "value": "A calcular el promedio de un rango y a decidir qué hacer con las celdas vacías."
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
            "value": "Tienda vendió 2400 en 8 pedidos. Otra tienda vendió 3000, pero en 20. ¿En cuál se gasta más en cada pedido? Los totales no lo dicen: hay que repartirlos entre los pedidos."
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
            "value": "Vacío quiere decir «no lo sé»; 0 quiere decir «ninguno»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de fiarte de un promedio, pregunta entre cuántos se dividió."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093615?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 3. Hay 12 caramelos, como antes, pero ahora se reparten entre cuatro."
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
            "value": "=AVERAGE(B2:B6)"
          },
          {
            "type": "text",
            "value": ", que da 21: 84 ÷ 4. Con un 0 daría 16.8, porque dividiría entre 5. Sería un error: el jueves no hizo 0 grados, solo que no lo mediste."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "AVERAGE",
      "PROMEDIO"
    ],
    "titulo": "AVERAGE"
  },
  "analisis-de-datos/google-sheets/agregacion/average-weighted": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si hubieras comprado 5 unidades de cada precio, ¿cuánto daría?"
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
            "value": "En un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "promedio ponderado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", cada valor lleva un número que dice cuánto cuenta. A ese número se le llama peso, como el de una balanza, no como la moneda. Se multiplica cada valor por su peso, se suma todo y se divide entre la suma de los pesos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "AVERAGE.WEIGHTED"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " hace esa cuenta. Recibe primero los valores y después los pesos, en dos rangos del mismo tamaño. Ningún peso puede ser negativo. En la ayuda de Google en español conserva su nombre en inglés."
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
                "value": "Esta función no funciona en el archivo de práctica del curso. Pruébala en Papelería, el archivo que creaste en «Autorrelleno»."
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
                        "value": "Agrega una hoja y llámala Precio medio. Escribe esta tabla empezando en A1:"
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
              "descripcion": "La hoja Precio medio del archivo Papelería. En marzo se compraron 2 unidades a 100 y en abril, 1 a 300. A5 dice por unidad y B5 está seleccionada y vacía.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Precio medio",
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
                        "value": "compra"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "unidades"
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
                        "value": "marzo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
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
                        "value": "abril"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "por unidad"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": true,
                        "tabla": null,
                        "value": ""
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
                  "activa": "Precio medio",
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
                    "Precio medio"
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
                        "value": "En B5 escribe esta fórmula y pulsa Entrar. Los valores son los precios, y los pesos, las unidades:"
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
              "code": "=AVERAGE.WEIGHTED(B2:B3,C2:C3)",
              "language": "excel",
              "probar": false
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
                        "value": "Vuelve a hacer clic en B5."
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
        "id": "analisis-de-datos/google-sheets/agregacion/average-weighted/1",
        "resultado": [
          {
            "datos": {
              "code": "166.6666667",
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
              "descripcion": "La hoja Precio medio después de pulsar Entrar y volver a B5. La celda muestra 166.6666667 y la barra de fórmulas, =AVERAGE.WEIGHTED(B2:B3,C2:C3).",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Precio medio",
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
                        "value": "compra"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "unidades"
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
                        "value": "marzo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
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
                        "value": "abril"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "por unidad"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": true,
                        "tabla": null,
                        "value": "166.6666667"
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
                  "valor": "=AVERAGE.WEIGHTED(B2:B3,C2:C3)"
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
                  "activa": "Precio medio",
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
                    "Precio medio"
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
                "value": "Gastaste 100 × 2 + 300 × 1 = 500 en 3 unidades, y 500 ÷ 3 es 166.67, redondeado. Es lo que pagaste por cada cuaderno."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular precio medio por unidad"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un curso, el examen vale el 60% de la nota y las tareas, el 40%. Sacas 8 en el examen y 10 en las tareas. ¿Qué escribes en B5 para saber tu nota final, y cuál es? ¿Por qué no es 9?"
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
          "descripcion": "La hoja Nota del archivo Curso. El examen tiene un 8 y vale el 60%. Las tareas tienen un 10 y valen el 40%. B5, la nota final, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Nota",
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
                    "value": "parte"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "nota"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "vale"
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
                    "value": "examen"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "8"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "60%"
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
                    "value": "tareas"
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
                    "value": "40%"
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
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "final"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": ""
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
              "valor": "Curso"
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
              "activa": "Nota",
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
                "Nota"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "promedio-ponderado",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambiar el orden de los argumentos. "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGE.WEIGHTED(C2:C3,B2:B3)"
          },
          {
            "type": "text",
            "value": " muestra 1.25:"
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
          "descripcion": "La hoja Precio medio con los argumentos al revés. B5 contiene =AVERAGE.WEIGHTED(C2:C3,B2:B3) y muestra 1.25.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Precio medio",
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
                    "value": "compra"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "unidades"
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
                    "value": "marzo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "100"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "2"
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
                    "value": "abril"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "300"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "1"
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
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "por unidad"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": "1.25"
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
              "valor": "=AVERAGE.WEIGHTED(C2:C3,B2:B3)"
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
              "activa": "Precio medio",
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
                "Precio medio"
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
            "value": "Ahí promedias unidades, no precios. Se nota porque 1.25 no está entre 100 y 300, y un promedio siempre queda entre el valor menor y el mayor. Pon primero lo que quieres promediar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/average-weighted",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe el precio de cada cuaderno por separado: 100, 100 y 300. Ahora el 100 aparece dos veces y tira del promedio hacia abajo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El promedio de los precios 100 y 300 es 200. El de los tres cuadernos, 100, 100 y 300, resaltado, es 166.67.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "precios",
                  "resaltada": false
                },
                {
                  "nombre": "promedio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "100, 300"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "100, 100, 300"
                  },
                  {
                    "resaltada": true,
                    "valor": "166.67"
                  }
                ]
              ],
              "nombre": "qué se promedia"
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
            "value": "A calcular un promedio en el que unos valores cuentan más que otros."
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
            "value": "Compraste 2 cuadernos a 100 y 1 a 300. ¿Cuánto pagaste por cuaderno, en promedio? El promedio de los dos precios es 200, pero la mayoría de tus cuadernos costó 100."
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
            "value": "Si los valores no representan lo mismo, el promedio normal engaña."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Valores primero, pesos después."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/9084098?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno",
      "analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "200, igual que el promedio normal. Cuando todos los pesos son iguales, ninguno cuenta más que otro."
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
            "value": "=AVERAGE.WEIGHTED(B2:B3,C2:C3)"
          },
          {
            "type": "text",
            "value": ", que da 8.8: 8 × 0.6 + 10 × 0.4 = 4.8 + 4. Los pesos suman 1, así que dividir no cambia nada. No es 9 porque el examen, donde sacaste menos, cuenta más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "AVERAGE.WEIGHTED",
      "promedio ponderado",
      "promedios ponderados"
    ],
    "titulo": "AVERAGE.WEIGHTED"
  },
  "analisis-de-datos/google-sheets/agregacion/count": {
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
            "value": "=COUNT(Ventas!A1:A9)"
          },
          {
            "type": "text",
            "value": ", que empieza en la fila de los títulos?"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "COUNT"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (CONTAR en español) dice cuántas celdas de un rango guardan un número. Las fechas cuentan, porque Google Sheets las guarda como números. Los textos y las celdas vacías, no."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un número repetido cuenta cada vez que aparece."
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
                "value": "En la columna A de Ventas, id, cada pedido tiene su número, del 101 al 108."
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
              "code": "=COUNT(Ventas!A2:A9)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/count/1",
              "exampleTitle": "Contar pedidos por ID",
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
        "id": "analisis-de-datos/google-sheets/agregacion/count/1",
        "resultado": [
          {
            "datos": {
              "code": "8",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 8 y la barra de fórmulas, =COUNT(Ventas!A2:A9).",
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
                        "value": "8"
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
                  "valor": "=COUNT(Ventas!A2:A9)"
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
                "value": "Hay ocho pedidos. Ninguno se queda sin id, así que contar los id es contar los pedidos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar pedidos por ID"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una carrera anotas los minutos de quien llega a la meta. Sara todavía corre. ¿Qué escribes en B7 para saber cuántos llegaron, y qué muestra? ¿Qué daría la misma función en la columna A?"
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
          "descripcion": "La hoja Llegadas del archivo Carrera. Eva tardó 31 minutos, Raúl 28 e Iván 35. En la fila de Nora está escrito abandonó. La celda de Sara y B7, la de cuántos llegaron, están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Llegadas",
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
                    "value": "corredor"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "minutos"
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
                    "value": "Eva"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "31"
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
                    "value": "Raúl"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "28"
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
                    "value": "Nora"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "abandonó"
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
                    "value": "Iván"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "35"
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
                    "value": "Sara"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "llegaron"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 7
              }
            ],
            "selection": "B7",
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
              "valor": "Carrera"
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
              "valor": "B7"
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
              "activa": "Llegadas",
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
                "Llegadas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-count",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Contar una columna de textos. "
          },
          {
            "type": "inlineCode",
            "value": "=COUNT(Ventas!D2:D9)"
          },
          {
            "type": "text",
            "value": " muestra 0, aunque las ocho celdas tienen algo:"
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
          "descripcion": "La hoja Practica con la fórmula =COUNT(Ventas!D2:D9). A1 muestra 0.",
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
                    "value": "0"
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
              "valor": "=COUNT(Ventas!D2:D9)"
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
            "value": "En D están los códigos de los productos, como P1, y son textos. Elige una columna de números, como la A. Para contar textos hay otra función, la de la ficha siguiente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/count",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "COUNT es como el torniquete del metro, pero solo deja pasar números. No los suma: cuenta cuántos pasaron."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro celdas ante COUNT. 101 pasa. 8/1/2026 pasa, porque es una fecha. La palabra web no pasa, porque es un texto. Una celda vacía tampoco.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "¿pasa?",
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
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "8/1/2026"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí, es una fecha"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "web"
                  },
                  {
                    "resaltada": false,
                    "valor": "no, es un texto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(vacía)"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "el torniquete"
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
            "value": "A contar cuántas celdas de un rango guardan un número."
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
            "value": "¿Cuántos pedidos hay en Ventas? El número de la última fila engaña: es la 9, pero la primera tiene los títulos. Y en una lista larga puede haber filas vacías en medio."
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
            "value": "Un 0 de COUNT no significa «no hay nada», sino «no hay números»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para contar filas, elige la columna que nunca queda en blanco."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093620?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "También 8. A1 contiene id, que es un texto, y no pasa."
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
            "value": "=COUNT(B2:B6)"
          },
          {
            "type": "text",
            "value": ", que da 3: Eva, Raúl e Iván. «abandonó» es un texto, y la celda de Sara está vacía. "
          },
          {
            "type": "inlineCode",
            "value": "=COUNT(A2:A6)"
          },
          {
            "type": "text",
            "value": " daría 0, porque los nombres son textos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNT",
      "CONTAR"
    ],
    "titulo": "COUNT"
  },
  "analisis-de-datos/google-sheets/agregacion/counta": {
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
            "value": "=COUNTA(Clientes!C2:C6)"
          },
          {
            "type": "text",
            "value": ", con los países del primer dibujo?"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "COUNTA"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (CONTARA en español) dice cuántas celdas de un rango no están vacías. Da igual si guardan un número, un texto o una fecha."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un valor repetido cuenta cada vez que aparece."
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
                "value": "Los nombres están en la columna B de Clientes, de B2 a B6."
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
              "code": "=COUNTA(Clientes!B2:B6)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/counta/1",
              "exampleTitle": "Contar nombres registrados",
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
        "id": "analisis-de-datos/google-sheets/agregacion/counta/1",
        "resultado": [
          {
            "datos": {
              "code": "5",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 5 y la barra de fórmulas, =COUNTA(Clientes!B2:B6).",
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
                        "value": "5"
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
                  "valor": "=COUNTA(Clientes!B2:B6)"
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
                "value": "Las cinco celdas tienen un nombre: hay cinco clientes. El rango empieza en B2 a propósito, porque el título de B1 también contaría."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar nombres registrados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada persona anota qué traerá a la comida. ¿Qué escribes en B7, solo con COUNTA y un signo, para saber cuántas no han decidido? ¿Cuántas son?"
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
          "descripcion": "La hoja Reparto del archivo Comida. Eva trae pan; Nora, ensalada, e Iván, postre. Las celdas de Raúl y Sara están vacías, y B7, la de cuántas personas no han decidido, también.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Reparto",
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
                    "value": "persona"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "trae"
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
                    "value": "Eva"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "pan"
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
                    "value": "Raúl"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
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
                    "value": "Nora"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "ensalada"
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
                    "value": "Iván"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "postre"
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
                    "value": "Sara"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "sin decidir"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 7
              }
            ],
            "selection": "B7",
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
              "valor": "Comida"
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
              "valor": "B7"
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
              "activa": "Reparto",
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
                "Reparto"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-counta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que una celda está vacía porque no se ve nada. Raúl no ha confirmado, pero COUNTA dice que son 3:"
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
          "descripcion": "La hoja Lista del archivo Reunión. Eva y Nora confirman con un sí. La celda de Raúl, B3, no muestra nada, pero contiene un espacio. B5 contiene =COUNTA(B2:B4) y muestra 3.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Lista",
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
                    "value": "persona"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "confirma"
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
                    "value": "Eva"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "sí"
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
                    "value": "Raúl"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": " "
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
                    "value": "Nora"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "sí"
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
                    "value": "confirmados"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": "3"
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
              "valor": "Reunión"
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
              "valor": "=COUNTA(B2:B4)"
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
              "activa": "Lista",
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
                "Lista"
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
            "value": "B3 contiene un espacio, y un espacio es un texto. Puede llegar así con una lista copiada de otro programa. Haz clic en B3, pulsa la tecla que borra hacia la izquierda (Retroceso, Backspace) y B5 mostrará 2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/counta",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "COUNTA cuenta las sillas ocupadas, sin mirar quién está sentado. En la columna C de Clientes hay cuatro sillas ocupadas y una libre, la de Diego:"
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
          "descripcion": "La hoja Clientes del archivo Tienda, con los países seleccionados, de C2 a C6. Ana y Luis tienen Mexico; Marta, Spain, y John, USA. La celda de Diego, C6, está vacía.",
          "hoja": {
            "columns": [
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
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "Ana"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": true,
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
                    "selected": true,
                    "tabla": null,
                    "value": "Mexico"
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
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "Marta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": true,
                    "tabla": null,
                    "value": "Spain"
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
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "John"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C5",
                    "selected": true,
                    "tabla": null,
                    "value": "USA"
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
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "Diego"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C6",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "C2:C6",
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
              "valor": "C2:C6"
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
              "valor": "Mexico"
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
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A contar cuántas celdas de un rango tienen algo escrito, sea lo que sea."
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
            "value": "Quieres saber cuántos clientes hay en Clientes. Sus nombres son textos, así que COUNT contesta 0."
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
            "value": "La A del final te puede recordar «algo»: cuenta toda celda que tenga algo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Contar no es revisar. Un dato mal escrito también ocupa su silla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093991?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 4. Mexico cuenta dos veces, una por Ana y otra por Luis. La celda de Diego no cuenta."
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
            "value": "=COUNTA(A2:A6)-COUNTA(B2:B6)"
          },
          {
            "type": "text",
            "value": ", que da 2. Hay 5 personas y 3 ya escribieron algo: faltan Raúl y Sara."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNTA",
      "CONTARA"
    ],
    "titulo": "COUNTA"
  },
  "analisis-de-datos/google-sheets/agregacion/countblank": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué preguntas con "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTBLANK(Clientes!A2:A6)"
          },
          {
            "type": "text",
            "value": ", si A es la columna id y ningún cliente se queda sin él? ¿Qué da?"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "COUNTBLANK"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (CONTAR.BLANCO en español) dice cuántas celdas de un rango están vacías. Una celda con 0 no está vacía. Una con un espacio, tampoco."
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
                "value": "Los correos van de E2 a E6 en Clientes."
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
              "code": "=COUNTBLANK(Clientes!E2:E6)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/countblank/1",
              "exampleTitle": "Contar correos ausentes",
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
        "id": "analisis-de-datos/google-sheets/agregacion/countblank/1",
        "resultado": [
          {
            "datos": {
              "code": "1",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 1 y la barra de fórmulas, =COUNTBLANK(Clientes!E2:E6).",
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
                        "value": "1"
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
                  "valor": "=COUNTBLANK(Clientes!E2:E6)"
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
                "value": "Falta un correo. La función dice cuántos, pero no de quién: para eso miras la columna, y es el de Diego."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar correos ausentes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuatro personas contestan una encuesta. ¿Qué escribes en B7 para saber cuántas respuestas faltan en toda la tabla, y cuántas son? ¿Por qué el 0 de Eva no cuenta?"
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
          "descripcion": "La hoja Respuestas del archivo Encuesta. Eva tiene 34 años, 0 hijos y vive en Lima. De Raúl solo se sabe que tiene 2 hijos. Nora tiene 51 años y vive en Cali, sin respuesta en hijos. Iván tiene 29 años, 1 hijo y vive en Quito. B7, la de cuántas faltan, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Respuestas",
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
                    "value": "persona"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "edad"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "hijos"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "ciudad"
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
                    "value": "Eva"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "34"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "0"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": "Lima"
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
                    "value": "Raúl"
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
                    "value": "2"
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
                    "value": "Nora"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "51"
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
                    "value": "Cali"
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
                    "value": "Iván"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "29"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C5",
                    "selected": false,
                    "tabla": null,
                    "value": "1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D5",
                    "selected": false,
                    "tabla": null,
                    "value": "Quito"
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
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "faltan"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C7",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D7",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 7
              }
            ],
            "selection": "B7",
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
              "valor": "Encuesta"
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
              "valor": "B7"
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
              "activa": "Respuestas",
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
                "Respuestas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-countblank",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alargar el rango más allá de la lista. "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTBLANK(Clientes!E2:E20)"
          },
          {
            "type": "text",
            "value": " muestra 15:"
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
          "descripcion": "La hoja Practica con la fórmula =COUNTBLANK(Clientes!E2:E20). A1 muestra 15.",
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
                    "value": "15"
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
              "valor": "=COUNTBLANK(Clientes!E2:E20)"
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
            "value": "De la fila 7 a la 20 no hay clientes, y esas 14 celdas también están vacías. Termina el rango donde termina la lista, en E6."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/countblank",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora cuentas las sillas libres. En la columna E de Clientes, email, hay una: la de Diego."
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
          "descripcion": "La hoja Clientes del archivo Tienda, con las direcciones de correo seleccionadas, de E2 a E6. Las cuatro primeras tienen una dirección. La última, E6, la de Diego, está vacía.",
          "hoja": {
            "columns": [
              "D",
              "E"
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
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "alta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": false,
                    "tabla": null,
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
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": "2026-07-01"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E2",
                    "selected": true,
                    "tabla": null,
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
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": "2026-07-10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E3",
                    "selected": true,
                    "tabla": null,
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
                    "ref": "D4",
                    "selected": false,
                    "tabla": null,
                    "value": "2026-07-15"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E4",
                    "selected": true,
                    "tabla": null,
                    "value": "marta@example.com"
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
                    "ref": "D5",
                    "selected": false,
                    "tabla": null,
                    "value": "2026-07-20"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E5",
                    "selected": true,
                    "tabla": null,
                    "value": "john@example.com"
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
                    "ref": "D6",
                    "selected": false,
                    "tabla": null,
                    "value": "2026-07-25"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E6",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "E2:E6",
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
              "valor": "E2:E6"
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
              "valor": "ana@example.com"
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
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A contar cuántas celdas de un rango están vacías."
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
            "value": "Vas a escribir por correo a los clientes de la tienda. Antes quieres saber a cuántos les falta la dirección."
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
            "value": "COUNTA dice cuánto tienes; COUNTBLANK, cuánto te falta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "A SUM no le importan las filas vacías que sobren; a COUNTBLANK, sí."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093403?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A cuántos clientes les falta el id. Da 0: ninguna de las cinco celdas está vacía."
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
            "value": "=COUNTBLANK(B2:D5)"
          },
          {
            "type": "text",
            "value": ", que da 3: la edad y la ciudad de Raúl, y los hijos de Nora. El 0 de Eva es una respuesta: no tiene hijos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNTBLANK",
      "CONTAR.BLANCO"
    ],
    "titulo": "COUNTBLANK"
  },
  "analisis-de-datos/google-sheets/agregacion/countunique": {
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
            "value": "=COUNTUNIQUE(5,5,7,5)"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "COUNTUNIQUE"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " dice cuántos valores diferentes hay en un rango. Cada valor cuenta una sola vez, aunque se repita. En la ayuda de Google en español conserva su nombre en inglés."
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
                "value": "Esta función no funciona en el archivo de práctica del curso. Pruébala en Papelería, el archivo que creaste en «Autorrelleno»."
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
                        "value": "Agrega una hoja y llámala Clientela. Escribe esta tabla empezando en A1:"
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
              "descripcion": "La hoja Clientela del archivo Papelería. Los pedidos 1 a 6 son de Ana, Luis, Ana, Marta, Luis y Eva. A8 dice distintos y B8 está seleccionada y vacía.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Clientela",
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
                        "value": "pedido"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cliente"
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
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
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
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "Marta"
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
                        "value": "5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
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
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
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
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "distintos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": true,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "B8",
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
                  "valor": "B8"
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
                  "activa": "Clientela",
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
                    "Clientela"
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
                        "value": "En B8 escribe esta fórmula y pulsa Entrar:"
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
              "code": "=COUNTUNIQUE(B2:B7)",
              "language": "excel",
              "probar": false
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
                        "value": "Vuelve a hacer clic en B8."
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
        "id": "analisis-de-datos/google-sheets/agregacion/countunique/1",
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
                "acento": "#1a73e8",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "google-sheets",
                "nombre": "Google Sheets",
                "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
              },
              "descripcion": "La hoja Clientela después de pulsar Entrar y volver a B8. La celda muestra 4 y la barra de fórmulas, =COUNTUNIQUE(B2:B7).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Clientela",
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
                        "value": "pedido"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cliente"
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
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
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
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "Marta"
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
                        "value": "5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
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
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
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
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "distintos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": true,
                        "tabla": null,
                        "value": "4"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "B8",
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
                  "valor": "B8"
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
                  "valor": "=COUNTUNIQUE(B2:B7)"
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
                  "activa": "Clientela",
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
                    "Clientela"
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
                "value": "Ana, Luis, Marta y Eva: cuatro personas para seis pedidos. COUNTA daría 6, porque cuenta también los repetidos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar compradores con pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una biblioteca anota cada préstamo. ¿Qué escribes en B8 para saber cuántos libros distintos se prestaron? ¿Y en B9, en una sola fórmula, para saber cuántas veces salió cada libro en promedio? ¿Qué muestran?"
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
          "descripcion": "La hoja Préstamos del archivo Biblioteca. Se prestaron Atlas y Recetas el día 1; Atlas, el 2; Cuentos, el 4; Recetas, el 5, y Atlas, el 6. B8, la de libros distintos, y B9, la del promedio, están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Préstamos",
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
                    "value": "día"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "libro"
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
                    "selected": false,
                    "tabla": null,
                    "value": "Atlas"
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
                    "value": "1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Recetas"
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
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "Atlas"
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
                    "value": "4"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "Cuentos"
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
                    "value": "5"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "Recetas"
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
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "6"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": false,
                    "tabla": null,
                    "value": "Atlas"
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
                    "ref": "A8",
                    "selected": false,
                    "tabla": null,
                    "value": "distintos"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B8",
                    "selected": true,
                    "tabla": null,
                    "value": ""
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
                    "ref": "A9",
                    "selected": false,
                    "tabla": null,
                    "value": "promedio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B9",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 9
              }
            ],
            "selection": "B8",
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
              "valor": "Biblioteca"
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
              "valor": "B8"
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
              "activa": "Préstamos",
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
                "Préstamos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-countunique",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir a la misma persona de dos maneras. Compraron dos personas, pero B5 muestra 3:"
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
          "descripcion": "La hoja Compras del archivo Quiosco. Las tres compras son de Ana, Luis y Ana López, que es la misma Ana. B5 contiene =COUNTUNIQUE(B2:B4) y muestra 3.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Compras",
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
                    "value": "compra"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "cliente"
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
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "Ana López"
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
                    "value": "distintos"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": "3"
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
              "valor": "Quiosco"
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
              "valor": "=COUNTUNIQUE(B2:B4)"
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
              "activa": "Compras",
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
                "Compras"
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
            "value": "La función compara lo que está escrito y no sabe quién es quién. Escribe Ana en B4, como en B2, y B5 mostrará 2. Por eso muchas tiendas dan a cada cliente un número, que siempre se escribe igual."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/countunique",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al pasar lista, cada nombre se cuenta la primera vez que aparece. Las demás veces ya está contado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una lista de cuatro nombres. Ana se cuenta. Luis se cuenta. La segunda Ana no, porque ya está. Marta se cuenta. Son tres nombres diferentes.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "¿se cuenta?",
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
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "no, ya está"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "pasar lista"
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
            "value": "A contar cuántos valores diferentes hay en una lista con repetidos."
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
            "value": "Seis pedidos no son seis clientes: algunos compran más de una vez. Quieres saber cuántas personas distintas te compraron."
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
            "value": "Cuántas ventas y cuántos compradores son preguntas distintas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un nombre escrito de dos formas cuenta por dos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093405?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 2: los valores diferentes son 5 y 7."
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
            "value": "En B8, "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTUNIQUE(B2:B7)"
          },
          {
            "type": "text",
            "value": ", que da 3: Atlas, Recetas y Cuentos. En B9, "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTA(B2:B7)/COUNTUNIQUE(B2:B7)"
          },
          {
            "type": "text",
            "value": ": 6 préstamos ÷ 3 libros = 2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "COUNTUNIQUE"
    ],
    "titulo": "COUNTUNIQUE"
  },
  "analisis-de-datos/google-sheets/agregacion/definicion": {
    "anticipa": [
      "funcion-sum"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si seleccionas solo J2 y J3, que valen 200 y 300, ¿qué suma y qué promedio verás abajo?"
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
                "value": "agregación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " toma varios valores y devuelve uno solo que los resume. La suma da el total. El promedio reparte ese total a partes iguales. El recuento dice cuántos hay."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El rango que eliges decide qué valores entran en el resumen."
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
                "value": "Google Sheets resume solo los números que seleccionas. Sigue los pasos con la vista, o hazlos en una hoja tuya que tenga números."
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
                        "value": "En Ventas, haz clic en J2 y arrastra hasta J9."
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
                        "value": "Mira abajo a la derecha, en la línea de las pestañas. Ahí está la suma:"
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
                "columnas": "minmax(0, 1fr) max-content",
                "id": "google-sheets-resumen",
                "nombre": "Google Sheets · resumen de la selección",
                "plantilla": "\"cuadricula cuadricula\" \"lista lista\" \"pestanas suma\""
              },
              "descripcion": "La hoja Ventas con los ocho importes seleccionados, de J2 a J9. Abajo a la derecha, en la línea de las pestañas, el botón resaltado muestra Suma 2400.",
              "hoja": {
                "columns": [
                  "J"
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
                        "ref": "J1",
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
                        "ref": "J2",
                        "selected": true,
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
                        "ref": "J4",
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
                        "ref": "J5",
                        "selected": true,
                        "tabla": null,
                        "value": "100"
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
                        "ref": "J6",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "J7",
                        "selected": true,
                        "tabla": null,
                        "value": "400"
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
                        "ref": "J8",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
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
                        "ref": "J9",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "J2:J9",
                "tabla": null
              },
              "zonas": [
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
                },
                {
                  "activa": null,
                  "area": "suma",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo a la derecha, en la misma línea que las pestañas",
                  "elegido": null,
                  "en": "Sum",
                  "es": "Botón Suma",
                  "id": "suma",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Suma: 2400 ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del botón Suma, al pulsarlo",
                  "elegido": null,
                  "en": "Calculations",
                  "es": "Lista de cálculos",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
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
                        "value": "Haz clic en ella. Se abre una lista con otros cálculos de los mismos números."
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
        "id": "analisis-de-datos/google-sheets/agregacion/definicion/seleccion",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#1a73e8",
                "columnas": "minmax(0, 1fr) max-content",
                "id": "google-sheets-resumen",
                "nombre": "Google Sheets · resumen de la selección",
                "plantilla": "\"cuadricula cuadricula\" \"lista lista\" \"pestanas suma\""
              },
              "descripcion": "La misma selección con la lista abierta. Muestra Suma 2400, Promedio 300, Mínimo 100, Máximo 600, Recuento 8 y Contar números 8. Suma está elegida.",
              "hoja": {
                "columns": [
                  "J"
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
                        "ref": "J1",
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
                        "ref": "J2",
                        "selected": true,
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
                        "ref": "J4",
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
                        "ref": "J5",
                        "selected": true,
                        "tabla": null,
                        "value": "100"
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
                        "ref": "J6",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "J7",
                        "selected": true,
                        "tabla": null,
                        "value": "400"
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
                        "ref": "J8",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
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
                        "ref": "J9",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "J2:J9",
                "tabla": null
              },
              "zonas": [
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
                },
                {
                  "activa": null,
                  "area": "suma",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo a la derecha, en la misma línea que las pestañas",
                  "elegido": null,
                  "en": "Sum",
                  "es": "Botón Suma",
                  "id": "suma",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Suma: 2400 ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima del botón Suma, al pulsarlo",
                  "elegido": "Suma: 2400",
                  "en": "Calculations",
                  "es": "Lista de cálculos",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Suma: 2400",
                    "Promedio: 300",
                    "Mínimo: 100",
                    "Máximo: 600",
                    "Recuento: 8",
                    "Contar números: 8"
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
                "value": "El promedio es 300 porque 2400 ÷ 8 = 300. Recuento cuenta las celdas con algo escrito, y Contar números, solo las que guardan un número; aquí son las mismas ocho. Si haces clic en Promedio, será ese el cálculo que veas abajo. Nada se guarda en la hoja: al hacer clic en otra celda, el resumen desaparece."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ver el total sin escribir nada"
      },
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Para que el total se quede en una celda, hace falta una fórmula. SUM es la función que suma un rango, y tiene su propia ficha, la siguiente."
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
              "code": "=SUM(Ventas!J2:J9)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/definicion/1",
              "exampleTitle": "Sumar pedidos de cualquier estado",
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
        "id": "analisis-de-datos/google-sheets/agregacion/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "2400",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2400 y la barra de fórmulas, =SUM(Ventas!J2:J9).",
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
                        "value": "2400"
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
                  "valor": "=SUM(Ventas!J2:J9)"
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
                "value": "Es el mismo total que viste abajo, ahora guardado en A1. Dos de los pedidos están cancelados: lo dice la columna H, estado, con la palabra cancelled. Aun así se suman, porque la fórmula solo mira las celdas de J2 a J9."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar pedidos de cualquier estado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Anotas los pasos que das cada día. ¿Qué cálculo de la lista contesta cada pregunta, y cuánto muestra?"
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
                    "value": "¿Cuántos pasos diste en total?"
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
                    "value": "¿Cuántos das al día, más o menos?"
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
                    "value": "¿Cuántos días anotaste?"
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
        "datos": {
          "app": {
            "acento": "#1a73e8",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "google-sheets",
            "nombre": "Google Sheets",
            "plantilla": "\"titulo titulo\" \"menu menu\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\""
          },
          "descripcion": "La hoja Pasos del archivo Caminata, con B2 a B5 seleccionadas. El lunes son 4000 pasos; el martes, 6500; el miércoles, 3500, y el jueves, 6000.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Pasos",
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
                    "value": "día"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "pasos"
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
                    "value": "lunes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": true,
                    "tabla": null,
                    "value": "4000"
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
                    "value": "martes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": true,
                    "tabla": null,
                    "value": "6500"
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
                    "value": "miércoles"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": true,
                    "tabla": null,
                    "value": "3500"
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
                    "value": "jueves"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": "6000"
                  }
                ],
                "fija": false,
                "number": 5
              }
            ],
            "selection": "B2:B5",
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
              "valor": "Caminata"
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
              "valor": "B2:B5"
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
              "valor": "4000"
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
              "activa": "Pasos",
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
                "Pasos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "agregacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar una fila fuera del rango. "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(Ventas!J2:J8)"
          },
          {
            "type": "text",
            "value": " muestra 2100, y nada te avisa de que falta J9, con 300. Suele pasar cuando agregas una fila debajo de la última."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Compara el final del rango con la última fila que tiene datos. Aquí es la 9: cambia J8 por J9 y verás 2400."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es como el marcador de un partido, que resume muchas jugadas en un número. Los importes de Ventas son 200, 300, 600, 100, 300, 400, 200 y 300, y el resumen depende de lo que quieras saber:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres resúmenes de los mismos ocho importes. En total son 2400. Por pedido, 300. Y son 8.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pregunta",
                  "resaltada": false
                },
                {
                  "nombre": "resumen",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "¿cuánto en total?"
                  },
                  {
                    "resaltada": false,
                    "valor": "2400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "¿cuánto por pedido?"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "¿cuántos son?"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ]
              ],
              "nombre": "los ocho importes"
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
            "value": "A resumir una lista de números en uno solo: su total, su promedio o cuántos son."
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
            "value": "En Ventas hay ocho pedidos, cada uno con su importe. Si alguien te pregunta cómo va la tienda, no le lees los ocho: le das un número."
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
            "value": "Primero decide la pregunta; el cálculo sale de ella."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo de abajo a la derecha es para mirar un momento; la fórmula, para que se quede."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/66032?hl=es-419&co=GENIE.Platform%3DDesktop",
    "requiere": [
      "analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Suma: 500 y Promedio: 250. Solo entran las dos celdas seleccionadas."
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
            "value": "La suma, 20000. El promedio, 20000 ÷ 4 = 5000. El recuento, 4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "agregación",
      "agregaciones"
    ],
    "titulo": "Agregación"
  },
  "analisis-de-datos/google-sheets/agregacion/min-y-max": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna E de Ventas guarda cuántas unidades lleva cada pedido: 2, 1, 2, 1, 3, 2, 1 y 1. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=MAX(Ventas!E2:E9)"
          },
          {
            "type": "text",
            "value": " y qué significa?"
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
                "value": "valores extremos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " de una lista son el menor y el mayor. La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "MIN"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " devuelve el menor y la función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "MAX"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", el mayor. Se llaman igual en español. En un rango se saltan las celdas vacías y los textos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las dos devuelven el número, no la fila donde está."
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
                "value": "Los importes van de J2 a J9 en Ventas. No hace falta ordenarlos. En Practica, escribe la primera fórmula en A1 y la segunda en A2:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "=MIN(Ventas!J2:J9)\n=MAX(Ventas!J2:J9)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/min-y-max/1",
              "exampleTitle": "Encontrar extremos de importe",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/google-sheets/agregacion/min-y-max/1",
        "resultado": [
          {
            "datos": {
              "code": "100\n600",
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
              "descripcion": "La hoja Practica con las dos fórmulas. A1 muestra 100. A2, seleccionada, muestra 600, y la barra de fórmulas, =MAX(Ventas!J2:J9).",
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
                        "value": "100"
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
                        "value": "600"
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
                  "valor": "=MAX(Ventas!J2:J9)"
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
                "value": "El pedido más pequeño fue de 100 y el más grande, de 600. Para saber cuál fue cada uno, busca ese número en la columna J y mira el id de su fila."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar extremos de importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Comparas el precio del mismo vuelo en cuatro fechas. ¿Qué fórmula, en B6, dice cuánto ahorras si eliges la más barata en vez de la más cara? ¿Cuánto es?"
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
          "descripcion": "La hoja Precios del archivo Vuelos. El día 5 el vuelo cuesta 320; el 6, 280; el 7, 410, y el 8, 295. B6, la del ahorro, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Precios",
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
                    "value": "día"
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
                    "value": "5"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "320"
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
                    "value": "6"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "280"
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
                    "value": "7"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "410"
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
                    "value": "8"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "295"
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
                    "value": "ahorro"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "B6",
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
              "valor": "Vuelos"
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
              "valor": "B6"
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
              "activa": "Precios",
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
                "Precios"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "valor-extremo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Meter el total en el rango. Quieres saber cuánto vendió el quiosco en su mejor día, y MAX contesta 280:"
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
          "descripcion": "La hoja Semana del archivo Quiosco. El lunes vendió 90; el martes, 120, y el miércoles, 70. El total, en B5, es 280. B6 contiene =MAX(B2:B5) y muestra también 280.",
          "hoja": {
            "columns": [
              "A",
              "B"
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
                    "value": "día"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "ventas"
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
                    "value": "lunes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "90"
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
                    "value": "martes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "120"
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
                    "value": "miércoles"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "70"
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
                    "selected": false,
                    "tabla": null,
                    "value": "280"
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
                    "value": "mejor día"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": true,
                    "tabla": null,
                    "value": "280"
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "B6",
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
              "valor": "Quiosco"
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
              "valor": "B6"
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
              "valor": "=MAX(B2:B5)"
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
            "value": "280 es el total, que siempre gana a los días que suma. Termina el rango en B4, y B6 mostrará 120."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/min-y-max",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pon a los números en fila, del más bajo al más alto, como en una foto escolar. Los que quedan en las puntas son los valores extremos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "bars": [
            {
              "label": "Pedido 104",
              "percent": 16.666666666666664,
              "value": 100
            },
            {
              "label": "Pedido 101",
              "percent": 33.33333333333333,
              "value": 200
            },
            {
              "label": "Pedido 107",
              "percent": 33.33333333333333,
              "value": 200
            },
            {
              "label": "Pedido 102",
              "percent": 50,
              "value": 300
            },
            {
              "label": "Pedido 105",
              "percent": 50,
              "value": 300
            },
            {
              "label": "Pedido 108",
              "percent": 50,
              "value": 300
            },
            {
              "label": "Pedido 106",
              "percent": 66.66666666666666,
              "value": 400
            },
            {
              "label": "Pedido 103",
              "percent": 100,
              "value": 600
            }
          ],
          "title": "Los ocho importes, ordenados"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El más bajo es 100, el del pedido 104. El más alto es 600, el del 103."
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
            "value": "A encontrar el número más pequeño y el más grande de un rango."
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
            "value": "¿Cuánto costó el pedido más pequeño? ¿Y el más grande? Con ocho pedidos se ve de un vistazo; con ochocientos, no."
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
            "value": "Los extremos dicen cuánto, no quién."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si MAX coincide con el total, revisa hasta dónde llega el rango."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094013?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 3. Ningún pedido lleva más de tres unidades."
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
            "value": "=MAX(B2:B5)-MIN(B2:B5)"
          },
          {
            "type": "text",
            "value": ", que da 130: 410 − 280."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "valor extremo",
      "valores extremos",
      "MIN",
      "MAX"
    ],
    "titulo": "MIN y MAX"
  },
  "analisis-de-datos/google-sheets/agregacion/product": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la fila 4, la cantidad es 2 y el precio, 300. ¿Qué da "
          },
          {
            "type": "inlineCode",
            "value": "=PRODUCT(Ventas!E4:F4)"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "PRODUCT"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (PRODUCTO en español) multiplica los números de todos sus argumentos y devuelve el resultado. Cada argumento puede ser un número, una celda o un rango. Dentro de un rango se salta las celdas vacías."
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
                "value": "En la fila 2 de Ventas, la cantidad del primer pedido está en E2 y su precio, al lado, en F2:"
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
              "descripcion": "La hoja Ventas del archivo Tienda, con E2 y F2 seleccionadas. La cantidad E2 es 2 y el precio F2 es 100.",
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
                        "selected": true,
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
                "selection": "E2:F2",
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
                  "valor": "E2:F2"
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
              "code": "=PRODUCT(Ventas!E2:F2)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/product/1",
              "exampleTitle": "Multiplicar cantidad y precio",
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
        "id": "analisis-de-datos/google-sheets/agregacion/product/1",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 200 y la barra de fórmulas, =PRODUCT(Ventas!E2:F2).",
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
                  "valor": "=PRODUCT(Ventas!E2:F2)"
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
                "value": "2 × 100 = 200, el importe del pedido. Con dos celdas, "
              },
              {
                "type": "inlineCode",
                "value": "=Ventas!E2*Ventas!F2"
              },
              {
                "type": "text",
                "value": " es igual de cómodo. PRODUCT ahorra trabajo cuando son muchas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Multiplicar cantidad y precio"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un edificio tiene 4 pisos, 6 departamentos en cada piso y 3 ventanas en cada departamento. ¿Qué escribes en B5 para saber cuántas ventanas hay? Limpiar cada una cuesta 5. ¿Qué agregas a la fórmula para saber cuánto cuesta limpiarlas todas?"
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
          "descripcion": "La hoja Ventanas del archivo Edificio. B2 son 4 pisos; B3, 6 departamentos por piso, y B4, 3 ventanas por departamento. B5, el total, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Ventanas",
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
                    "value": "cuántos"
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
                    "value": "pisos"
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
                    "value": "por piso"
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
                    "value": "ventanas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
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
              "valor": "Edificio"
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
              "activa": "Ventanas",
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
                "Ventanas"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-product",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Fiarte del resultado cuando falta un dato. Las tablas no tienen precio todavía, y D3 muestra 8, como si costaran 8 en total:"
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
          "descripcion": "La hoja Material del archivo Obra. Son 50 tornillos a 2, con un importe de 100. Son 8 tablas, y su precio, C3, está vacío. D3 contiene =PRODUCT(B3:C3) y muestra 8.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Material",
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
                    "value": "material"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "piezas"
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
                    "value": "tornillos"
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
                    "selected": false,
                    "tabla": null,
                    "value": "2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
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
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "tablas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "8"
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
                    "value": "8"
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
              "valor": "Obra"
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
              "valor": "=PRODUCT(B3:C3)"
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
              "activa": "Material",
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
                "Material"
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
            "value": "PRODUCT se salta C3 y devuelve lo único que encuentra, las 8 piezas. Con "
          },
          {
            "type": "inlineCode",
            "value": "=B3*C3"
          },
          {
            "type": "text",
            "value": " verías 0, que llama más la atención. Escribe el precio en C3 y el importe será el correcto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/product",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "SUM pone un + entre los números del rango. PRODUCT pone un *. Con 2, 3 y 4 en las celdas B2, B3 y B4:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos funciones con el mismo rango, que contiene 2, 3 y 4. SUM(B2:B4) hace 2+3+4 y da 9. PRODUCT(B2:B4), resaltada, hace 2*3*4 y da 24.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "función",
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
                    "valor": "SUM(B2:B4)"
                  },
                  {
                    "resaltada": false,
                    "valor": "2+3+4"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "PRODUCT(B2:B4)"
                  },
                  {
                    "resaltada": true,
                    "valor": "2*3*4"
                  },
                  {
                    "resaltada": true,
                    "valor": "24"
                  }
                ]
              ],
              "nombre": "el mismo rango"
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
            "value": "A multiplicar todos los números de un rango con una función."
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
            "value": "Para saber cuánto cabe en una caja multiplicas largo, ancho y alto. Si las tres medidas están juntas en la hoja, puedes señalarlas de una vez, sin escribir un * entre cada dos."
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
            "value": "Donde SUM suma, PRODUCT multiplica."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda vacía cambia el resultado sin dar error."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093502?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "600, que es 2 × 300."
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
            "value": "=PRODUCT(B2:B4)"
          },
          {
            "type": "text",
            "value": ", que da 72: 4 × 6 = 24 departamentos, y 24 × 3 = 72 ventanas. Con otro argumento, "
          },
          {
            "type": "inlineCode",
            "value": "=PRODUCT(B2:B4,5)"
          },
          {
            "type": "text",
            "value": ", da 360."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "PRODUCT",
      "PRODUCTO"
    ],
    "titulo": "PRODUCT"
  },
  "analisis-de-datos/google-sheets/agregacion/product-y-sumsq": {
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
            "value": "=SUMSQ(1,5)"
          },
          {
            "type": "text",
            "value": "? ¿Y "
          },
          {
            "type": "inlineCode",
            "value": "=PRODUCT(1,5)"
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
            "value": "El cuadrado de un número es ese número multiplicado por sí mismo. La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "SUMSQ"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (SUMA.CUADRADOS en español) calcula el cuadrado de cada número y suma los resultados. PRODUCT, en cambio, multiplica los números entre sí."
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
                "value": "Con 2, 3 y 4 metros caben dos preguntas. Si son el largo, el ancho y el alto de un cuarto, PRODUCT da el espacio que hay dentro. Si son los lados de tres alfombras, SUMSQ da el suelo que cubren."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En Practica, escribe la primera fórmula en A1 y la segunda en A2:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "code": "=PRODUCT(2,3,4)\n=SUMSQ(2,3,4)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/product-y-sumsq/1",
              "exampleTitle": "Combinar tres cantidades",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/google-sheets/agregacion/product-y-sumsq/1",
        "resultado": [
          {
            "datos": {
              "code": "24\n29",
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
              "descripcion": "La hoja Practica con las dos fórmulas. A1 muestra 24. A2, seleccionada, muestra 29, y la barra de fórmulas, =SUMSQ(2,3,4).",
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
                        "value": "24"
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
                        "value": "29"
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
                  "valor": "=SUMSQ(2,3,4)"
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
                "value": "2 × 3 × 4 = 24 metros cúbicos, lo que cabe en el cuarto. 4 + 9 + 16 = 29 metros cuadrados, lo que cubren las alfombras."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Combinar tres cantidades"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un jardín hay dos huertos cuadrados, y un saco de tierra cubre 5 metros cuadrados. ¿Qué escribes en B4 para saber la superficie de los dos? ¿Y en B5, para saber cuántos sacos necesitas?"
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
          "descripcion": "La hoja Huertos del archivo Jardín. Un huerto mide 3 metros de lado y el otro, 6. B4, la superficie de los dos, y B5, los sacos, están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Huertos",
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
                    "value": "lado 1"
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
                    "value": "lado 2"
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
                    "value": "sacos"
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
              "valor": "Jardín"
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
              "activa": "Huertos",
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
                "Huertos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "suma-de-cuadrados",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar primero y elevar después. "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(2,3,4)^2"
          },
          {
            "type": "text",
            "value": " muestra 81 en vez de 29:"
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
          "descripcion": "La hoja Practica con la fórmula =SUM(2,3,4)^2. A1 muestra 81.",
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
                    "value": "81"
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
              "valor": "=SUM(2,3,4)^2"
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
            "value": "Esa fórmula suma los lados, 9, y calcula 9 × 9. Es la superficie de una sola alfombra enorme, de 9 metros de lado. Para las tres por separado, usa "
          },
          {
            "type": "inlineCode",
            "value": "=SUMSQ(2,3,4)"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/product-y-sumsq",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La superficie de un cuadrado es su lado multiplicado por sí mismo. Primero calculas la de cada alfombra y después las juntas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres alfombras cuadradas. La de 2 metros de lado mide 2*2, 4. La de 3, 3*3, 9. La de 4, 4*4, 16. Las tres superficies suman 29.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lado",
                  "resaltada": false
                },
                {
                  "nombre": "cuenta",
                  "resaltada": false
                },
                {
                  "nombre": "superficie",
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
                    "valor": "2*2"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "3*3"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "4*4"
                  },
                  {
                    "resaltada": false,
                    "valor": "16"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": ""
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  },
                  {
                    "resaltada": true,
                    "valor": "suman 29"
                  }
                ]
              ],
              "nombre": "tres alfombras cuadradas"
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
            "value": "A sumar los cuadrados de varios números con SUMSQ, y a no confundirlo con multiplicarlos entre sí."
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
            "value": "Tienes tres alfombras cuadradas, de 2, 3 y 4 metros de lado. ¿Cuánto suelo cubren entre las tres?"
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
            "value": "Primero cada cuadrado, al final la suma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar lados no es sumar superficies."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093714?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera, 26: 1 × 1 = 1, 5 × 5 = 25, y 1 + 25 = 26. La segunda, 5."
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
            "value": "=SUMSQ(B2:B3)"
          },
          {
            "type": "text",
            "value": ", que da 45: 9 + 36. En B5, "
          },
          {
            "type": "inlineCode",
            "value": "=B4/5"
          },
          {
            "type": "text",
            "value": ", que da 9 sacos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUMSQ",
      "SUMA.CUADRADOS",
      "suma de cuadrados"
    ],
    "titulo": "PRODUCT y SUMSQ"
  },
  "analisis-de-datos/google-sheets/agregacion/subtotal": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si en C7 hubieras escrito "
          },
          {
            "type": "inlineCode",
            "value": "=SUBTOTAL(9,C2:C5)"
          },
          {
            "type": "text",
            "value": ", ¿qué mostraría con la fila 4 oculta?"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "SUBTOTAL"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (SUBTOTALES en español) resume un rango de una columna. Su primer argumento es un código que elige el cálculo:"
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
                    "value": "9 suma, como SUM;"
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
                    "value": "1 promedia, como AVERAGE;"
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
                    "value": "2 cuenta números, como COUNT;"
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
                    "value": "4 da el mayor y 5, el menor, como MAX y MIN."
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
            "value": "Con esos códigos entran también las filas que ocultaste a mano. Para dejarlas fuera, súmale 100 al código: 109, 101, 102, 104 o 105."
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
                "value": "En el archivo de práctica no se pueden ocultar filas. Hazlo en Papelería, el archivo que creaste en «Autorrelleno»."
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
                        "value": "Agrega una hoja y llámala Facturas. Escribe la tabla del dibujo, empezando en A1."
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
                        "value": "En C7 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUBTOTAL(109,C2:C5)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. En C8 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM(C2:C5)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Las dos muestran 2400:"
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
              "descripcion": "La hoja Facturas del archivo Papelería después de pulsar Entrar en las dos fórmulas. Los pedidos 1, 2 y 4 están pagados y suman 700, 500 y 800. El 3 está cancelado y es de 400. C7, a la vista, y C8, todo, muestran 2400.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Facturas",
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
                        "value": "pedido"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "estado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "pagado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "700"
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
                        "value": "pagado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "cancelado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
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
                        "selected": true,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "pagado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "800"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "a la vista"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "2400"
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
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "todo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": "2400"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "A5",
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
                  "valor": "A5"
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
                  "valor": "4"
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
                  "activa": "Facturas",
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
                    "Facturas"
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
                        "value": "En el borde izquierdo, busca el número 4, el de la fila del pedido cancelado, y haz clic en él con el botón derecho del mouse. En la lista que se abre, elige la opción que oculta la fila (Ocultar fila, Hide row)."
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
                        "value": "Haz clic en C7."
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
        "id": "analisis-de-datos/google-sheets/agregacion/subtotal/1",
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
              "descripcion": "La hoja Facturas con la fila 4 oculta. La numeración salta del 3 al 5. C7, seleccionada, muestra 2000, y la barra de fórmulas, =SUBTOTAL(109,C2:C5). C8 sigue en 2400.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "ocultas": [
                  4
                ],
                "pestana": "Facturas",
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
                        "value": "pedido"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "estado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "pagado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "700"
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
                        "value": "pagado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "pagado"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "800"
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "a la vista"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": true,
                        "tabla": null,
                        "value": "2000"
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
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "todo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": "2400"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "C7",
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
                  "valor": "C7"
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
                  "valor": "=SUBTOTAL(109,C2:C5)"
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
                  "activa": "Facturas",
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
                    "Facturas"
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
                "value": "C7 bajó a 2000: 700 + 500 + 800. C8 no cambió. La numeración salta del 3 al 5, y en ese lugar hay una flecha: haz clic en ella para volver a ver la fila 4. C7 mostrará otra vez 2400."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar solo filas visibles"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Anotas los kilómetros de cada día. El miércoles hiciste una mudanza y ocultaste su fila, la 4. ¿Qué escribes en B7 para el promedio de los días que se ven, y cuánto es? ¿Cuánto da "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGE(B2:B5)"
          },
          {
            "type": "text",
            "value": "?"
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
          "descripcion": "La hoja Semana del archivo Camioneta con la fila 4 oculta. El lunes son 30 kilómetros; el martes, 50, y el jueves, 40. El miércoles, que no se ve, fueron 90. B7, la del promedio, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "ocultas": [
              4
            ],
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
                    "value": "día"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "km"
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
                    "value": "lunes"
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
                    "value": "martes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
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
                    "ref": "A5",
                    "selected": false,
                    "tabla": null,
                    "value": "jueves"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "40"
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
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "promedio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": true,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 7
              }
            ],
            "selection": "B7",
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
              "valor": "Camioneta"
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
              "valor": "B7"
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
                "Semana"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-subtotal",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que SUBTOTAL sabe qué pedidos están cancelados. Si ocultas la fila 3 en vez de la 4, C7 muestra 1900:"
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
          "descripcion": "La hoja Facturas con la fila 3 oculta en lugar de la 4. Se ven los pedidos 1, 3 y 4. C7 muestra 1900 y C8, 2400.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "ocultas": [
              3
            ],
            "pestana": "Facturas",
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
                    "value": "pedido"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "estado"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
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
                    "value": "1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "pagado"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "700"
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
                    "ref": "A4",
                    "selected": false,
                    "tabla": null,
                    "value": "3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "cancelado"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": "400"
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
                    "value": "4"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "pagado"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C5",
                    "selected": false,
                    "tabla": null,
                    "value": "800"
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
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "a la vista"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C7",
                    "selected": true,
                    "tabla": null,
                    "value": "1900"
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
                    "ref": "A8",
                    "selected": false,
                    "tabla": null,
                    "value": "todo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B8",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C8",
                    "selected": false,
                    "tabla": null,
                    "value": "2400"
                  }
                ],
                "fija": false,
                "number": 8
              }
            ],
            "selection": "C7",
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
              "valor": "C7"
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
              "valor": "=SUBTOTAL(109,C2:C5)"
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
              "activa": "Facturas",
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
                "Facturas"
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
            "value": "Quitó los 500 de un pedido pagado y dejó los 400 del cancelado. La función no lee la palabra: solo mira si la fila se ve. Muestra la fila 3 y oculta la 4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/subtotal",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "SUBTOTAL es una cámara: solo entra en la foto lo que está a la vista. SUM, en cambio, trabaja con la lista completa. Con cuatro pedidos de 700, 500, 400 y 800, y el de 400 oculto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el pedido de 400 oculto, SUM muestra 2400, los cuatro pedidos. SUBTOTAL, resaltada, muestra 2000, solo los tres que se ven.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "función",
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
                    "valor": "SUM"
                  },
                  {
                    "resaltada": false,
                    "valor": "2400"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "SUBTOTAL"
                  },
                  {
                    "resaltada": true,
                    "valor": "2000"
                  }
                ]
              ],
              "nombre": "con una fila oculta"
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
            "value": "A ocultar una fila y a obtener el total de las que quedan a la vista."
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
            "value": "Un pedido se canceló. Lo escondes para enseñar la lista limpia, pero SUM lo sigue sumando, y el total no cuadra con lo que se ve."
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
            "value": "Para sumar solo lo que se ve, 109."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El total cambia cada vez que ocultas o muestras una fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093649?hl=es-419",
    "requiere": [
      "analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mostraría 2400. El 9, sin el 100, sigue tomando las filas que ocultaste a mano."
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
            "value": "=SUBTOTAL(101,B2:B5)"
          },
          {
            "type": "text",
            "value": ", que da 40: 120 ÷ 3. AVERAGE toma también los 90 del miércoles y da 52.5: 210 ÷ 4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUBTOTAL",
      "SUBTOTALES"
    ],
    "titulo": "SUBTOTAL"
  },
  "analisis-de-datos/google-sheets/agregacion/sum": {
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
            "value": "=SUM(Ventas!E2:E4,10)"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "SUM"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (SUMA en español) suma los números de sus argumentos. Cada argumento puede ser un número, una celda o un rango: "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B5,20)"
          },
          {
            "type": "text",
            "value": " suma esas cuatro celdas y 20 más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dentro de un rango, SUM se salta las celdas vacías y los textos."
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
                "value": "Las cantidades de los ocho pedidos están en la columna E de Ventas:"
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
              "descripcion": "La hoja Ventas del archivo Tienda, con las ocho cantidades seleccionadas, de E2 a E9. Son 2, 1, 2, 1, 3, 2, 1 y 1.",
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
                        "selected": true,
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
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "P2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E4",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F4",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "P1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F5",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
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
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "P1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E6",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F6",
                        "selected": false,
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
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "P3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E7",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F7",
                        "selected": false,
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
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "P3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E8",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F8",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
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
                        "ref": "D9",
                        "selected": false,
                        "tabla": null,
                        "value": "P2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E9",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F9",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "E2:E9",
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
                  "valor": "E2:E9"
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
              "code": "=SUM(Ventas!E2:E9)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/sum/1",
              "exampleTitle": "Sumar cantidades",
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
        "id": "analisis-de-datos/google-sheets/agregacion/sum/1",
        "resultado": [
          {
            "datos": {
              "code": "13",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 13 y la barra de fórmulas, =SUM(Ventas!E2:E9).",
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
                        "value": "13"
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
                  "valor": "=SUM(Ventas!E2:E9)"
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
                "value": "La tienda vendió 13 unidades en ocho pedidos. Los dos puntos señalan el tramo completo, de E2 a E9. Si corriges una cantidad, el total cambia solo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Sumar cantidades"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Anotas los gastos de una mudanza. ¿Qué escribes en B6 para el total, y cuánto es? En B7 quieres el total sin la comida, con un solo SUM. ¿Qué escribes?"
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
          "descripcion": "La hoja Gastos del archivo Mudanza. El camión cuesta 900; las cajas, 120; la comida, 180, y la propina, 100. B6, el total, y B7, el total sin la comida, están vacías.",
          "hoja": {
            "columns": [
              "A",
              "B"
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
                    "value": "camión"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "900"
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
                    "value": "cajas"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "120"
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
                    "value": "comida"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "180"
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
                    "value": "propina"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "100"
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
                    "value": "total"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": true,
                    "tabla": null,
                    "value": ""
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
                    "ref": "A7",
                    "selected": false,
                    "tabla": null,
                    "value": "sin comida"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B7",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 7
              }
            ],
            "selection": "B6",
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
              "valor": "Mudanza"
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
              "valor": "B6"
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
    "ensena": "funcion-sum",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la unidad junto al número. B4 dice «40 pesos», y el total de la fiesta sale bajo: 450."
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
          "descripcion": "La hoja Gastos del archivo Fiesta. La comida cuesta 300 y la música, 150. En B4, el hielo, está escrito 40 pesos. B5, el total, contiene =SUM(B2:B4) y muestra 450.",
          "hoja": {
            "columns": [
              "A",
              "B"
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
                    "value": "comida"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "300"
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
                    "value": "música"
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
                    "value": "hielo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "40 pesos"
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
                    "value": "450"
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
              "valor": "Fiesta"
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
              "valor": "=SUM(B2:B4)"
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
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "«40 pesos» es un texto, y SUM se lo salta sin avisar. Escribe solo 40 en B4 y, si quieres ver el signo de pesos, dale formato de moneda. B5 mostrará 490."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/sum",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "SUM es una canasta: le señalas un tramo del estante y echa dentro todo lo que hay. Las dos fórmulas de abajo suman las cantidades 2, 1, 2 y 1 de Ventas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos fórmulas escritas en la hoja Ventas. La que nombra las cuatro celdas, =E2+E3+E4+E5, muestra 6. La resaltada, =SUM(E2:E5), también.",
          "operacion": null,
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
                    "valor": "=E2+E3+E4+E5"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "=SUM(E2:E5)"
                  },
                  {
                    "resaltada": true,
                    "valor": "6"
                  }
                ]
              ],
              "nombre": "dos maneras de sumar"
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
            "value": "A sumar un tramo entero de celdas con SUM, sin escribirlas una por una."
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
            "value": "Quieres saber cuántos productos vendió la tienda. Con el signo + tendrías que escribir las ocho cantidades, E2+E3+E4… Con 800 pedidos no terminarías nunca."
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
            "value": "Señala el tramo de una vez, no celda por celda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un total más bajo de lo que esperabas suele esconder un texto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3093669?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 15. Las tres celdas valen 2, 1 y 2, que suman 5, y el segundo argumento agrega 10."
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
            "value": "En B6, "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B5)"
          },
          {
            "type": "text",
            "value": ", que da 1300. En B7, "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B3,B5)"
          },
          {
            "type": "text",
            "value": ", que da 1120: un argumento toma el camión y las cajas, y el otro, la propina."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUM",
      "SUMA"
    ],
    "titulo": "SUM"
  },
  "analisis-de-datos/google-sheets/agregacion/sumproduct": {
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
            "value": "=SUMPRODUCT(Ventas!E2:E3,Ventas!F2:F3)"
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
            "value": "La función "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "SUMPRODUCT"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (SUMAPRODUCTO en español) recibe dos rangos del mismo tamaño, o más. Multiplica el primer número de uno por el primero del otro, el segundo por el segundo, y así hasta el final. Después suma todos los resultados."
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
                "value": "En Ventas, las cantidades van de E2 a E9 y los precios, de F2 a F9:"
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
              "descripcion": "La hoja Ventas del archivo Tienda, con las cantidades y los precios seleccionados, de E2 a F9. Las cantidades son 2, 1, 2, 1, 3, 2, 1 y 1. Los precios, 100, 300, 300, 100, 100, 200, 200 y 300.",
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
                        "selected": true,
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
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F3",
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
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "P2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E4",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F4",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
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
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "P1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F5",
                        "selected": true,
                        "tabla": null,
                        "value": "100"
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
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "P1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E6",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F6",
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
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "P3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E7",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F7",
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
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "P3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E8",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F8",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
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
                        "ref": "D9",
                        "selected": false,
                        "tabla": null,
                        "value": "P2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E9",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F9",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "E2:F9",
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
                  "valor": "E2:F9"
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
              "code": "=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F9)",
              "exampleId": "analisis-de-datos/google-sheets/agregacion/sumproduct/1",
              "exampleTitle": "Calcular ventas sin otra columna",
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
        "id": "analisis-de-datos/google-sheets/agregacion/sumproduct/1",
        "resultado": [
          {
            "datos": {
              "code": "2400",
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
              "descripcion": "La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2400 y la barra de fórmulas, =SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F9).",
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
                        "value": "2400"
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
                  "valor": "=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F9)"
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
                "value": "Es el mismo 2400 que da la suma de la columna J, la de los importes. Aquí llegaste a él sin usarla."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular ventas sin otra columna"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una feria vendes boletos de tres precios. ¿Qué escribes en C6 para saber cuánto recaudaste, y cuánto es? ¿Por qué no sirve "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B4)*SUM(C2:C4)"
          },
          {
            "type": "text",
            "value": "?"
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
          "descripcion": "La hoja Boletos del archivo Taquilla. Se vendieron 30 boletos de adulto a 60, 40 de niño a 25 y 10 de bebé a 0. C6, la de lo recaudado, está vacía.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Boletos",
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
                    "value": "tipo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "boletos"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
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
                    "value": "adulto"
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
                    "selected": false,
                    "tabla": null,
                    "value": "60"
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
                    "value": "niño"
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
                    "selected": false,
                    "tabla": null,
                    "value": "25"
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
                    "value": "bebé"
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
                    "value": "0"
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
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "value": "recaudado"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C6",
                    "selected": true,
                    "tabla": null,
                    "value": ""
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
              "valor": "Taquilla"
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
              "activa": "Boletos",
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
                "Boletos"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "funcion-sumproduct",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dar dos rangos de distinto tamaño. "
          },
          {
            "type": "inlineCode",
            "value": "=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F8)"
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
          "descripcion": "La hoja Practica con dos rangos de distinto tamaño. A1 muestra #VALUE!",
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
              "valor": "=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F8)"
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
            "value": "El primero tiene ocho celdas y el segundo, siete: la última cantidad se queda sin pareja. Haz que los dos empiecen y terminen en las mismas filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/google-sheets/agregacion/sumproduct",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es lo que hace la caja del supermercado. Multiplica las unidades de cada producto por su precio y lo va sumando. Con los tres primeros pedidos de Ventas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres pedidos. 2 por 100 son 200. 1 por 300 son 300, y con los 200 de antes van 500. 2 por 300 son 600, y van 1100.",
          "operacion": null,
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
                },
                {
                  "nombre": "van",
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
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  },
                  {
                    "resaltada": false,
                    "valor": "1100"
                  }
                ]
              ],
              "nombre": "en la caja"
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
            "value": "A multiplicar dos columnas fila por fila y sumar todo en una sola fórmula."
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
            "value": "Tienes las cantidades y los precios, y quieres el total de las ventas. Podrías llenar otra columna con cada multiplicación y sumarla después. Si solo te interesa el total, esa columna sobra."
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
            "value": "Cada fila pone su pareja: unidades y precio, horas y tarifa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mismo comienzo y mismo final en los dos rangos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.google.com/docs/answer/3094294?hl=es-419",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "500: 2 × 100 = 200, 1 × 300 = 300, y 200 + 300 = 500."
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
            "value": "=SUMPRODUCT(B2:B4,C2:C4)"
          },
          {
            "type": "text",
            "value": ", que da 2800: 1800 + 1000 + 0. La otra fórmula da 6800, porque suma todos los boletos, 80, y todos los precios, 85, y mezcla cada boleto con precios que no son el suyo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "SUMPRODUCT",
      "SUMAPRODUCTO"
    ],
    "titulo": "SUMPRODUCT"
  }
};
