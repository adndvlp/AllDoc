// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/analisis-de-escenarios/data-tables": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que escribes 60 en B2, las tazas vendidas. ¿Qué ganancia saldrá al lado del precio 12?"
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
                "value": "tabla de datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Data Table) repite un cálculo una vez por cada valor de una lista y escribe al lado cada resultado. Necesita tres cosas:"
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
                    "value": "La lista de valores. Aquí irá en una columna, aunque también puede ir en una fila."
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
                    "value": "La fórmula del resultado, una fila más arriba que el primer valor y una columna a la derecha."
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
                    "value": "La celda de entrada (input cell): la celda en la que Excel va probando cada valor de la lista. Tiene que estar en la misma hoja que la tabla."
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
            "value": "Excel no deja nada escrito en la celda de entrada. Al terminar, tiene el valor de antes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Aunque el nombre se parece, no es la tabla de Excel, la de Insertar > Tabla, que da encabezados y filtros a una lista."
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
                        "value": "Abre feria.xlsx en la hoja Puesto, con el precio en 10 (B1), 50 tazas (B2) y la ganancia en B7. Al lado, en la columna D, escribe Precio en D1 y los cinco precios debajo, de D2 a D6."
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
                        "value": "En E1 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B7"
                      },
                      {
                        "type": "text",
                        "value": ". Sale 180: es la ganancia de ahora. No escribas el número a mano, porque Excel necesita la fórmula. Las celdas de debajo se quedan vacías:"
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
              "descripcion": "Las columnas D y E de la hoja Puesto. D1 dice Precio y E1 vale 180, con la fórmula =B7. En D2 a D6 están los precios 8, 9, 10, 11 y 12. Las celdas E2 a E6 están vacías.",
              "hoja": {
                "columns": [
                  "D",
                  "E"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "value": "Precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": true,
                        "tabla": null,
                        "value": "180"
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
                        "value": "8"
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
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "9"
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
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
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
                        "value": "11"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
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
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "E1",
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "E1"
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
                  "valor": "=B7"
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
                  "activa": "Puesto",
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
                    "Puesto",
                    "Clase"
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
                        "value": "Selecciona de D1 a E6 (D1:E6), con la lista, la fórmula y las celdas vacías."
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
                        "value": "En la pestaña Datos (Data), pulsa Análisis de hipótesis (What-If Analysis) y elige Tabla de datos:"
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
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Datos con el botón Análisis de hipótesis abierto. En su lista está elegido Tabla de datos.",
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
                  "elegido": "Datos",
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Análisis de hipótesis ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Tabla de datos…",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Administrador de escenarios…",
                    "Buscar objetivo…",
                    "Tabla de datos…"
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
                        "value": "El cuadro tiene dos campos. Tus precios están en una columna, así que rellena el segundo, Celda de entrada (columna) (Column input cell). Escribe B1, porque ahí va el precio en tu hoja. Deja el otro vacío y pulsa Aceptar (OK):"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 5
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-tabla-de-datos",
                "nombre": "Excel · Tabla de datos",
                "plantilla": "\"titulo\" \"fila\" \"columna\" \"botones\""
              },
              "descripcion": "El cuadro Tabla de datos. La celda de entrada de la fila está vacía. En la celda de entrada de la columna está escrito B1.",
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
                  "valor": "Tabla de datos"
                },
                {
                  "activa": null,
                  "area": "fila",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Row input cell",
                  "es": "Celda de entrada (fila)",
                  "id": "celda-de-entrada-fila",
                  "prefijo": "Celda de entrada (fila):",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la celda de entrada de la fila",
                  "elegido": null,
                  "en": "Column input cell",
                  "es": "Celda de entrada (columna)",
                  "id": "celda-de-entrada-columna",
                  "prefijo": "Celda de entrada (columna):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "B1"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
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
          }
        ],
        "id": "analisis-de-datos/excel/analisis-de-escenarios/data-tables/1",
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
              "descripcion": "La tabla rellena. Con precio 8 la ganancia es 80. Con 9, 130. Con 10, 180. Con 11, 230. Con 12, 280.",
              "hoja": {
                "columns": [
                  "D",
                  "E"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "selected": true,
                        "tabla": null,
                        "value": "Precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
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
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": false,
                        "tabla": null,
                        "value": "80"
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
                        "value": "9"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": false,
                        "tabla": null,
                        "value": "130"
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
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E4",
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
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "11"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
                        "selected": false,
                        "tabla": null,
                        "value": "230"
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
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E6",
                        "selected": false,
                        "tabla": null,
                        "value": "280"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "D1",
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "D1"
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
                  "valor": "Precio"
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
                  "activa": "Puesto",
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
                    "Puesto",
                    "Clase"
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
                "value": "Cada vez que subes el precio en 1, ganas 50 más: 1 por cada una de las 50 tazas. En B1 sigue habiendo un 10."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Las celdas E2 a E6 siguen unidas a la hoja. Si cambia el alquiler, se recalculan solas y te ahorras las otras cinco vueltas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Fíjate en lo que supone esta tabla: que venderás 50 tazas con cualquier precio."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Cinco precios de una vez"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Clase cobras 15 por alumno (B1), esperas 12 alumnos (B2), los ingredientes cuestan 5 (B3) y el local, 90 (B4). La ganancia está en B5. Quieres ver qué ganas con 6, 9, 12 y 15 alumnos."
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
                    "value": "Escribes el nombre de la lista en D1 y los cuatro números de D2 a D5. ¿En qué celda va la fórmula y qué escribes?"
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
                    "value": "¿Qué rango seleccionas?"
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
                    "value": "¿Qué campo del cuadro rellenas, y con qué celda?"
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
                    "value": "Calcula a mano los cuatro resultados. ¿Cuál tiene que ser igual a B5?"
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
    "ensena": "tabla-de-datos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir B1 en el campo de la fila. En lugar de ganancias, sale otra vez la lista de precios:"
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
          "descripcion": "Las mismas celdas con un resultado equivocado. En E2 a E6 salen 8, 9, 10, 11 y 12, los mismos números que en D2 a D6.",
          "hoja": {
            "columns": [
              "D",
              "E"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Puesto",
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
                    "value": "Precio"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": true,
                    "tabla": null,
                    "value": "180"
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
                    "value": "8"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E2",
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
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": "9"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E3",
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
                    "ref": "D4",
                    "selected": false,
                    "tabla": null,
                    "value": "10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E4",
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
                    "ref": "D5",
                    "selected": false,
                    "tabla": null,
                    "value": "11"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E5",
                    "selected": false,
                    "tabla": null,
                    "value": "11"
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
                    "value": "12"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E6",
                    "selected": false,
                    "tabla": null,
                    "value": "12"
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "E1",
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
              "valor": "feria.xlsx - Excel"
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
              "valor": "E1"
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
              "valor": "=B7"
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
              "activa": "Puesto",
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
                "Puesto",
                "Clase"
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
            "value": "La causa: con el campo de la fila, Excel busca la lista arriba y la fórmula, a la izquierda. A la izquierda están tus precios, así que los repite. Selecciona de E2 a E6, pulsa la tecla de suprimir (Supr) y repite desde el paso 3, esta vez con B1 en el campo de la columna."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/analisis-de-escenarios/data-tables",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la tienda de fotocopias hay un cartel. Alguien hizo la misma cuenta una vez por línea, y tú solo buscas la tuya."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El cartel de la tienda. 10 copias, 1. 20 copias, 2. 50 copias, 5. 100 copias, 10.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "copias",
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
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "50"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ]
              ],
              "nombre": "el cartel"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel puede hacerte ese cartel con la ganancia de la feria: a la izquierda, los precios; a la derecha, lo que ganas con cada uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los resultados se borran todos a la vez. Si intentas borrar uno solo, Excel avisa de que no se puede cambiar parte de una tabla de datos."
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
            "value": "A calcular el mismo resultado para una lista entera de valores, de una sola vez."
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
            "value": "Dudas entre cinco precios para tus tazas: 8, 9, 10, 11 y 12. Puedes escribir cada uno en la hoja, mirar la ganancia y apuntarla en un papel. Son cinco vueltas, y si cambia el alquiler, otras cinco."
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
            "value": "Incluye siempre en la lista el valor que ya tienes en la hoja. Su resultado tiene que ser igual al de tu fórmula; si no lo es, la tabla está mal hecha."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/calculate-multiple-results-by-using-a-data-table",
    "requiere": [
      "analisis-de-datos/excel/analisis-de-escenarios/definicion",
      "analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion",
      "analisis-de-datos/excel/tablas-de-excel/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Saldrá 360. Con el precio 12 cobras 720 (12 × 60) y gastas 360 (4 × 60 + 120). Los otros cuatro resultados también cambiarían."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En E1, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=B5"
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
                    "value": "D1:E5."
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
                    "value": "Celda de entrada (columna), con B2, porque lo que cambia son los alumnos."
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
                    "value": "El de 12 alumnos, 30, porque 12 es lo que hay en B2. Cada alumno deja 10 y hay que pagar 90:"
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
          "descripcion": "Con 6 alumnos la ganancia es -30. Con 9, 0. Con 12, resaltada, 30. Con 15, 60.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "alumnos",
                  "resaltada": false
                },
                {
                  "nombre": "ganancia",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "-30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "12"
                  },
                  {
                    "resaltada": true,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ]
              ],
              "nombre": "la clase de cocina"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "terminos": [
      "tabla de datos",
      "tablas de datos",
      "Data Table"
    ],
    "titulo": "Tabla de datos"
  },
  "analisis-de-datos/excel/analisis-de-escenarios/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con las tazas a 12 crees que venderás menos: 40 en vez de 50. Escribe 40 en B2. ¿Ganas más o menos que con el precio de 10 y las 50 tazas?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando lo sepas, vuelve a escribir 10 en B1 y 50 en B2, y guarda el libro (Archivo > Guardar). Las demás fichas del grupo empiezan con esos valores. Guarda también al acabar cada una."
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": {
          "items": [
            [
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
                        "value": "supuesto"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " es un valor que escribes tú y que podría ser otro: el precio, las tazas que venderás o lo que cuesta hacer cada una."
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
                    "value": "Un "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "escenario"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " es un juego de supuestos, con un valor para cada uno. «Precio 10 y 50 tazas» es uno; «precio 12 y 30 tazas», otro. Lo que no se nombra se queda como estaba."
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
                    "value": "El "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "análisis de escenarios"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " consiste en cambiar los supuestos y mirar qué le pasa al resultado."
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
            "value": "En Excel lo encontrarás con el nombre de "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "análisis de hipótesis"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (What-If Analysis). No es la prueba de hipótesis, que mira si algo pudo pasar por casualidad."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para poder hacerlo, la hoja se prepara de una manera concreta: cada supuesto va en su propia celda, y lo demás son fórmulas que leen esas celdas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un escenario te dice qué pasaría. No te dice si va a pasar."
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
                        "value": "Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Puesto y pulsa Entrar."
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
                        "value": "Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Elige una carpeta que recuerdes, escribe el nombre feria y pulsa el botón de guardar (Save). Usarás feria.xlsx en todo este grupo de fichas."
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
                        "value": "En la columna A escribe los nombres y en la B, los cuatro supuestos. El alquiler es lo que pagas por el puesto, vendas lo que vendas:"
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
              "descripcion": "La hoja Puesto del libro feria.xlsx. En A1 a A4 están los nombres: precio por taza, tazas vendidas, costo por taza y alquiler del puesto. En B1 a B4, sus valores: 10, 50, 4 y 120. Las filas 5 a 7 están vacías.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "value": "Precio por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": true,
                        "tabla": null,
                        "value": "10"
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
                        "value": "Tazas vendidas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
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
                        "value": "Costo por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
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
                        "value": "Alquiler del puesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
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
                        "value": ""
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "B1"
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
                  "valor": "10"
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
                  "activa": "Puesto",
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
                    "Puesto"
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
                "value": "Si los nombres se ven cortados, haz doble clic en la línea que separa las letras A y B. La columna se ensancha sola."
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
                        "value": "Debajo escribe tres nombres, Ingresos en A5, Costos en A6 y Ganancia en A7, y al lado sus fórmulas:"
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
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En B5, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B1*B2"
                      },
                      {
                        "type": "text",
                        "value": ". Lo que cobras: el precio por las tazas."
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
                        "value": "En B6, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B3*B2+B4"
                      },
                      {
                        "type": "text",
                        "value": ". Lo que gastas: el costo de todas las tazas más el alquiler."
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
                        "value": "En B7, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B5-B6"
                      },
                      {
                        "type": "text",
                        "value": ". Lo que te queda."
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
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La misma hoja con las tres filas nuevas. Ingresos, 500. Costos, 320. Ganancia, 180. B7 está seleccionada y su fórmula es =B5-B6.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "value": "Precio por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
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
                        "value": "Tazas vendidas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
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
                        "value": "Costo por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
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
                        "value": "Alquiler del puesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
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
                        "value": "Ingresos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "value": "Costos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "320"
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
                        "value": "Ganancia"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": true,
                        "tabla": null,
                        "value": "180"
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "B7"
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
                  "valor": "=B5-B6"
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
                  "activa": "Puesto",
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
                    "Puesto"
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
                        "value": "Ahora pregunta: ¿y si vendes cada taza a 12? Haz clic en B1, escribe 12 y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 5
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/analisis-de-escenarios/definicion/1",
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
              "descripcion": "La hoja con 12 en B1. Los ingresos son 600, los costos siguen en 320 y la ganancia es 280.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "value": "Precio por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": true,
                        "tabla": null,
                        "value": "12"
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
                        "value": "Tazas vendidas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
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
                        "value": "Costo por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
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
                        "value": "Alquiler del puesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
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
                        "value": "Ingresos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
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
                        "value": "Costos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "320"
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
                        "value": "Ganancia"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "280"
                      }
                    ],
                    "fija": false,
                    "number": 7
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "B1"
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
                  "valor": "12"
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
                  "activa": "Puesto",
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
                    "Puesto"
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
                "value": "Los ingresos pasan de 500 a 600 y la ganancia, de 180 a 280. Los costos no se mueven, porque siguen siendo 50 tazas y cada una te cuesta lo mismo. Cambiaste una celda y no tocaste ninguna fórmula."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Probar un precio"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vas a dar una clase de cocina. Cobras 15 a cada alumno, los ingredientes de cada uno cuestan 5 y el local cuesta 90. Esperas 12 alumnos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Añade una hoja con el botón + (Nueva hoja), llámala Clase y escribe esto:"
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
          "descripcion": "La hoja Clase, con cinco nombres en la columna A. Precio por alumno, 15. Alumnos, 12. Ingredientes, 5. Local, 90. Ganancia, con la celda B5 vacía y seleccionada.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Clase",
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
                    "value": "Precio por alumno"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "15"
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
                    "value": "Alumnos"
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
                    "value": "Ingredientes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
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
                    "value": "Local"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "90"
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
                    "value": "Ganancia"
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
              "valor": "feria.xlsx - Excel"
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
              "valor": "B5"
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
              "activa": "Clase",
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
                "Puesto",
                "Clase"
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
                    "value": "Escribe en B5 una sola fórmula que dé la ganancia."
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
                    "value": "¿Cuánto ganas con 12 alumnos? ¿Y si solo vienen 8?"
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
                    "value": "Con 8 alumnos, ¿qué pasa si cobras 20?"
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
            "value": "Al acabar, deja otra vez 15 en B1 y 12 en B2. Usarás esta hoja en los ejercicios siguientes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "analisis-de-escenarios",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir un supuesto dentro de una fórmula. En B5 pones "
          },
          {
            "type": "inlineCode",
            "value": "=10*B2"
          },
          {
            "type": "text",
            "value": " y sale 500, que es correcto. Después cambias B1 a 12 y no pasa nada: los ingresos siguen en 500 y la ganancia, en 180."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: esa fórmula no lee B1. Lleva el 10 escrito dentro. Cámbiala por "
          },
          {
            "type": "inlineCode",
            "value": "=B1*B2"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/analisis-de-escenarios/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de salir miras el mapa del celular. En auto tardas 20 minutos. Pulsas «a pie» y dice 90. No has salido de casa: cambiaste una sola cosa y viste la consecuencia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una hoja con fórmulas funciona igual. Tú cambias los datos y Excel hace el resto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres pasos unidos por flechas. Precio 10 y 50 tazas, que es lo que cambias tú. Las fórmulas hacen las cuentas, que es lo que hace Excel. La ganancia, 180.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Precio 10, 50 tazas"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Precio 10, 50 tazas",
                  "hasta": "Las fórmulas hacen las cuentas",
                  "rotulo": "esto lo cambias tú"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Las fórmulas hacen las cuentas"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Las fórmulas hacen las cuentas",
                  "hasta": "Ganancia: 180",
                  "rotulo": "esto lo hace Excel"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Ganancia: 180"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Precio 10, 50 tazas → Las fórmulas hacen las cuentas: esto lo cambias tú",
            "Las fórmulas hacen las cuentas → Ganancia: 180: esto lo hace Excel"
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
            "value": "El grupo sigue con cuatro herramientas de Excel que ayudan con estas preguntas. Están en Excel para computadora. En Excel para la web y en el celular pueden faltar; en ese caso, sigue las fichas con las figuras."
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
            "value": "A preguntarle a una hoja «¿y si…?» y ver la respuesta sin repetir las cuentas."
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
            "value": "El sábado venderás en una feria las tazas que haces. A 10 cada una, si vendes 50, ganas 180 después de pagar los gastos. Pero ¿y si las pones a 12? ¿Y si llueve y solo vendes 30? En papel, cada pregunta te obliga a calcularlo todo otra vez."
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
            "value": "Pon a prueba la hoja con un cero y luego devuelve tu número. Con 0 tazas tienes que perder justo el alquiler. Si sale otra cosa, hay una fórmula mal."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/introducci%C3%B3n-al-an%C3%A1lisis-de-hip%C3%B3tesis-22bffa5f-e891-4acc-bf7a-e4645c446fb4",
    "requiere": [
      "analisis-de-datos/excel/formulas-y-operadores/definicion",
      "analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un poco más: 200 en vez de 180. Cobras 480 (12 × 40) y gastas 280 (4 × 40 + 120)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En B5, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=B1*B2-(B3*B2+B4)"
                  },
                  {
                    "type": "text",
                    "value": ". Los paréntesis juntan todos los gastos antes de restarlos. Si la escribiste de otra forma y da 30, también vale."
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
                    "value": "Con 12 alumnos ganas 30: cobras 180 y gastas 150. Con 8 pierdes 10: cobras 120 y gastas 130. En la hoja sale -10."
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
                    "value": "Vuelves a ganar 30: cobras 160 y gastas 130."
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
    "terminos": [
      "análisis de escenarios",
      "análisis de hipótesis",
      "escenario",
      "escenarios"
    ],
    "titulo": "Análisis de escenarios"
  },
  "analisis-de-datos/excel/analisis-de-escenarios/goal-seek": {
    "anticipa": [
      "administrador-de-escenarios",
      "tabla-de-datos"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora no quieres subir el precio, que sigue en 10. Pides que B7 valga 200 cambiando B2, y Excel escribe 53.33 en las tazas, con más decimales detrás. ¿Cuántas tienes que vender?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si lo haces en tu hoja, cierra el cuadro con Cancelar."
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
                "value": "Buscar objetivo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Goal Seek) cambia el valor de una celda hasta que una fórmula da el resultado que pides. Hay que decirle tres cosas:"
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
                    "value": "Definir la celda (Set cell): la celda del resultado. Tiene que contener una fórmula."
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
                    "value": "Con el valor (To value): el número que quieres conseguir. Se escribe a mano."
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
                    "value": "Cambiando la celda (By changing cell): el supuesto que Excel puede mover. Es una sola celda, y contiene un número, no una fórmula."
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
            "value": "La fórmula del resultado tiene que depender de ese supuesto, directamente o a través de otras fórmulas. Si no, moverlo no sirve de nada."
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
                        "value": "Abre feria.xlsx en la hoja Puesto, con 10 en B1 y 50 en B2. La ganancia está en B7 y depende del precio, que está en B1:"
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
              "descripcion": "La hoja Puesto. Precio 10, tazas 50, costo 4, alquiler 120, ingresos 500, costos 320 y ganancia 180. B7 está seleccionada y su fórmula es =B5-B6.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "value": "Precio por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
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
                        "value": "Tazas vendidas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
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
                        "value": "Costo por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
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
                        "value": "Alquiler del puesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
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
                        "value": "Ingresos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "value": "Costos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "320"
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
                        "value": "Ganancia"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": true,
                        "tabla": null,
                        "value": "180"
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "B7"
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
                  "valor": "=B5-B6"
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
                  "activa": "Puesto",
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
                    "Puesto",
                    "Clase"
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
                        "value": "En la pestaña Datos (Data) de la cinta, hacia la derecha, pulsa Análisis de hipótesis (What-If Analysis) y elige Buscar objetivo:"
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
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Datos con el botón Análisis de hipótesis abierto. Su lista tiene Administrador de escenarios, Buscar objetivo y Tabla de datos. Está elegido Buscar objetivo.",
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
                  "elegido": "Datos",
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Análisis de hipótesis ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Buscar objetivo…",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Administrador de escenarios…",
                    "Buscar objetivo…",
                    "Tabla de datos…"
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
                        "value": "Rellena el cuadro. Dice: «haz que B7 valga 300 cambiando B1». Pulsa Aceptar (OK):"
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
                "id": "excel-buscar-objetivo",
                "nombre": "Excel · Buscar objetivo",
                "plantilla": "\"titulo\" \"definir\" \"valor\" \"cambiando\" \"botones\""
              },
              "descripcion": "El cuadro Buscar objetivo relleno. Definir la celda: B7. Con el valor: 300. Cambiando la celda: B1.",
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
                  "valor": "Buscar objetivo"
                },
                {
                  "activa": null,
                  "area": "definir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Set cell",
                  "es": "Definir la celda",
                  "id": "definir-la-celda",
                  "prefijo": "Definir la celda:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "B7"
                },
                {
                  "activa": null,
                  "area": "valor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Definir la celda",
                  "elegido": null,
                  "en": "To value",
                  "es": "Con el valor",
                  "id": "con-el-valor",
                  "prefijo": "Con el valor:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "300"
                },
                {
                  "activa": null,
                  "area": "cambiando",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Con el valor",
                  "elegido": null,
                  "en": "By changing cell",
                  "es": "Cambiando la celda",
                  "id": "cambiando-la-celda",
                  "prefijo": "Cambiando la celda:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "B1"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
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
                        "value": "Excel contesta con otro cuadro. Compara sus dos números: el valor del objetivo (Target value) es lo que pediste y el valor actual (Current value), lo que ha conseguido. No lo cierres todavía:"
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
                "id": "excel-estado-de-la-busqueda",
                "nombre": "Excel · Estado de la búsqueda de objetivo",
                "plantilla": "\"titulo\" \"mensaje\" \"objetivo\" \"actual\" \"botones\""
              },
              "descripcion": "El cuadro Estado de la búsqueda de objetivo. Dice que la búsqueda con la celda B7 ha encontrado una solución. El valor del objetivo es 300 y el valor actual también es 300.",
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
                  "valor": "Estado de la búsqueda de objetivo"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "La búsqueda con la celda B7 ha encontrado una solución."
                },
                {
                  "activa": null,
                  "area": "objetivo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del mensaje",
                  "elegido": null,
                  "en": "Target value",
                  "es": "Valor del objetivo",
                  "id": "valor-del-objetivo",
                  "prefijo": "Valor del objetivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "300"
                },
                {
                  "activa": null,
                  "area": "actual",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Valor del objetivo",
                  "elegido": null,
                  "en": "Current value",
                  "es": "Valor actual",
                  "id": "valor-actual",
                  "prefijo": "Valor actual:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "300"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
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
          }
        ],
        "id": "analisis-de-datos/excel/analisis-de-escenarios/goal-seek/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Detrás del cuadro, la hoja ya ha cambiado:"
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
              "descripcion": "La hoja Puesto con 12.4 en B1. Los ingresos son 620, los costos 320 y la ganancia 300.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "value": "Precio por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": true,
                        "tabla": null,
                        "value": "12.4"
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
                        "value": "Tazas vendidas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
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
                        "value": "Costo por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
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
                        "value": "Alquiler del puesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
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
                        "value": "Ingresos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "620"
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
                        "value": "Costos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "320"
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
                        "value": "Ganancia"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 7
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "B1"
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
                  "valor": "12.4"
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
                  "activa": "Puesto",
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
                    "Puesto",
                    "Clase"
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
                "value": "Con 50 tazas, tienes que cobrar 12.4 por cada una. Se comprueba rápido: 12.4 × 50 = 620, y 620 − 320 = 300."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En el cuadro, Aceptar deja el 12.4 escrito en B1 y Cancelar (Cancel) devuelve el 10. Pulsa Cancelar: solo querías saberlo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Alcanzar una ganancia"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Clase cobras 15 a cada alumno, gastas 5 por alumno en ingredientes y pagas 90 por el local. La ganancia está en B5 y los alumnos, en B2:"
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
          "descripcion": "La hoja Clase. Precio por alumno 15, alumnos 12, ingredientes 5, local 90 y ganancia 30. B5 está seleccionada y su fórmula es =B1*B2-(B3*B2+B4).",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Clase",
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
                    "value": "Precio por alumno"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "15"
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
                    "value": "Alumnos"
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
                    "value": "Ingredientes"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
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
                    "value": "Local"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "90"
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
                    "value": "Ganancia"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": true,
                    "tabla": null,
                    "value": "30"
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
              "valor": "feria.xlsx - Excel"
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
              "valor": "B5"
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
              "valor": "=B1*B2-(B3*B2+B4)"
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
              "activa": "Clase",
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
                "Puesto",
                "Clase"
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
                    "value": "Quieres saber cuántos alumnos necesitas para no ganar ni perder. ¿Qué escribes en los tres campos?"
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
                    "value": "¿Qué número encontrará Excel? Calcúlalo antes a mano."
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
                    "value": "¿Y cuántos alumnos necesitas para ganar 75?"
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
    "ensena": "buscar-objetivo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir 300 directamente en B7. La hoja dice «Ganancia 300» y parece que ya está. Pero el precio sigue en 10, y si lo cambias, B7 no se mueve."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: al escribir el 300 borraste la fórmula. Excel ya no calcula la ganancia, solo guarda un número. Escribe otra vez "
          },
          {
            "type": "inlineCode",
            "value": "=B5-B6"
          },
          {
            "type": "text",
            "value": " en B7 y pide el 300 con Buscar objetivo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/analisis-de-escenarios/goal-seek",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Abres la ducha. No sabes cuánto hay que girar la llave, pero sí qué temperatura quieres. Giras un poco, notas el agua y corriges, hasta que está bien."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con el precio harías lo mismo. Estos son los intentos, siempre con 50 tazas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro intentos. Con precio 11 la ganancia es 230. Con 13, 330. Con 12, 280. Con 12.4, resaltado, la ganancia es 300.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "ganancia",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "11"
                  },
                  {
                    "resaltada": false,
                    "valor": "230"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "13"
                  },
                  {
                    "resaltada": false,
                    "valor": "330"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "280"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "12.4"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "probar a mano"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel sabe hacer esos intentos por ti, y tarda menos de un segundo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A veces no hay solución. El cuadro dice entonces que puede no haberla encontrado, y los dos números quedan lejos. Pulsa Cancelar y revisa si la fórmula depende de la celda que cambias. Una diferencia mínima, como 299.9998, no es un fallo: Excel deja de probar cuando está muy cerca."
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
            "value": "A preguntar al revés: tú dices el resultado que quieres y Excel busca el valor que lo consigue."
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
            "value": "En la feria quieres ganar 300 y crees que venderás 50 tazas. ¿A cuánto las pones? Puedes escribir 11, mirar, escribir 13, mirar, y seguir así hasta acertar."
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
            "value": "Si no sabes si mover el precio o las tazas, haz dos búsquedas, una con cada celda, y cancela la primera antes de empezar la segunda. Después elige la respuesta que te parezca más fácil de cumplir."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/use-goal-seek-to-find-the-result-you-want-by-adjusting-an-input-value",
    "requiere": [
      "analisis-de-datos/excel/analisis-de-escenarios/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes que vender 54. Con 53 ganas 198 y no llegas; con 54 ganas 204. Buscar objetivo no sabe que las tazas se venden enteras. Eso lo decides tú."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Definir la celda: B5. Con el valor: 0. Cambiando la celda: B2."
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
                    "value": "9 alumnos. Cada uno deja 10 (15 − 5), y 90 ÷ 10 = 9."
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
                    "value": "Excel encuentra 16.5, porque 90 + 75 = 165 y 165 ÷ 10 = 16.5. Necesitas 17, y ganarás 80."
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
            "value": "Cierra las dos búsquedas con Cancelar, para que B2 siga en 12."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Buscar objetivo",
      "Goal Seek"
    ],
    "titulo": "Buscar objetivo"
  },
  "analisis-de-datos/excel/analisis-de-escenarios/scenario-manager": {
    "anticipa": [
      "tabla-de-datos"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que estás viendo Sol y escribes 14 en B1 a mano. ¿Cambia el escenario Sol? ¿Qué verás en B1 si vuelves a pulsar Mostrar con Sol elegido?"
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
                "value": "Administrador de escenarios"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Scenario Manager) guarda en una hoja escenarios con nombre. De cada uno guarda dos cosas:"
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
                    "value": "Las celdas cambiantes (Changing cells): las celdas de los supuestos, hasta 32."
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
                    "value": "Un valor para cada una de esas celdas."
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
            "value": "El botón Mostrar (Show) escribe esos valores en sus celdas, encima de lo que haya, y las fórmulas se recalculan. El botón Resumen (Summary) crea una hoja que los compara."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La lista pertenece a la hoja en la que estás. Otra hoja del libro tiene la suya."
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
                        "value": "Abre feria.xlsx en la hoja Puesto. El precio es 10 y las tazas, 50. Haz clic en B1 y, sin soltar, baja hasta B2. Así seleccionas B1:B2, las dos celdas que cambian:"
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
              "descripcion": "La hoja Puesto. Precio 10, tazas 50, costo 4, alquiler 120, ingresos 500, costos 320 y ganancia 180. Están seleccionadas B1 y B2.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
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
                        "value": "Precio por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": true,
                        "tabla": null,
                        "value": "10"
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
                        "value": "Tazas vendidas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "50"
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
                        "value": "Costo por taza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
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
                        "value": "Alquiler del puesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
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
                        "value": "Ingresos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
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
                        "value": "Costos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "320"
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
                        "value": "Ganancia"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "B1:B2",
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "B1"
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
                  "valor": "10"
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
                  "activa": "Puesto",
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
                    "Puesto",
                    "Clase"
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
                        "value": "En la pestaña Datos (Data), pulsa Análisis de hipótesis (What-If Analysis) y elige Administrador de escenarios:"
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
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Datos con el botón Análisis de hipótesis abierto. En su lista está elegido Administrador de escenarios.",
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
                  "elegido": "Datos",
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Análisis de hipótesis ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Administrador de escenarios…",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Administrador de escenarios…",
                    "Buscar objetivo…",
                    "Tabla de datos…"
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
                        "value": "Empieza siempre guardando lo que hay ahora. Pulsa Agregar (Add) y escribe el nombre Base. En Celdas cambiantes ya está B1:B2, porque lo seleccionaste. Deja lo demás como está y pulsa Aceptar (OK):"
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
                "id": "excel-agregar-escenario",
                "nombre": "Excel · Agregar escenario",
                "plantilla": "\"titulo\" \"nombre\" \"celdas\" \"comentario\" \"proteger\" \"botones\""
              },
              "descripcion": "El cuadro Agregar escenario, recortado. El nombre del escenario es Base y las celdas cambiantes son B1:B2.",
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
                  "valor": "Agregar escenario"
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
                  "en": "Scenario name",
                  "es": "Nombre del escenario",
                  "id": "nombre",
                  "prefijo": "Nombre del escenario:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Base"
                },
                {
                  "activa": null,
                  "area": "celdas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Changing cells",
                  "es": "Celdas cambiantes",
                  "id": "celdas-cambiantes",
                  "prefijo": "Celdas cambiantes:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "B1:B2"
                },
                {
                  "activa": null,
                  "area": "comentario",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Celdas cambiantes",
                  "elegido": null,
                  "en": "Comment",
                  "es": "Comentario",
                  "id": "comentario",
                  "prefijo": "Comentario:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "proteger",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del comentario",
                  "elegido": null,
                  "en": "Protection",
                  "es": "Proteger",
                  "id": "proteger",
                  "prefijo": "Proteger",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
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
                        "value": "Excel pide los valores y propone los de la hoja, 10 y 50. Son los que quieres guardar, así que pulsa Aceptar."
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
                        "value": "Repite con los otros dos. Pulsa Agregar, escribe Sol, pulsa Aceptar y cambia los valores por 12 y 70:"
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
                "id": "excel-valores-del-escenario",
                "nombre": "Excel · Valores del escenario",
                "plantilla": "\"titulo\" \"valores\" \"botones\""
              },
              "descripcion": "El cuadro Valores del escenario. Hay un campo por celda cambiante: $B$1 con 12 y $B$2 con 70.",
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
                  "valor": "Valores del escenario"
                },
                {
                  "activa": null,
                  "area": "valores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título, un campo por celda",
                  "elegido": null,
                  "en": "Enter values for each of the changing cells",
                  "es": "Un valor por celda cambiante",
                  "id": "valores",
                  "prefijo": "Introduzca un valor para cada celda cambiante.",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "$B$1: 12",
                    "$B$2: 70"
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
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Cancelar",
                    "Agregar"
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
                "value": "Pulsa Aceptar. Haz lo mismo con Lluvia, que lleva 8 y 25. "
              },
              {
                "type": "inlineCode",
                "value": "$B$1"
              },
              {
                "type": "text",
                "value": " es la misma celda que B1: Excel la escribe así, y tú puedes escribirla sin los signos."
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
                        "value": "Los tres están en la lista. Haz clic en Sol y pulsa Mostrar (Show). En la hoja, detrás del cuadro, B1 pasa a 12, B2 pasa a 70 y la ganancia, a 440:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 6
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr) auto",
                "id": "excel-administrador-de-escenarios",
                "nombre": "Excel · Administrador de escenarios",
                "plantilla": "\"titulo titulo\" \"escenarios acciones\" \"celdas celdas\" \"comentario comentario\" \"botones botones\""
              },
              "descripcion": "El cuadro Administrador de escenarios. La lista tiene Base, Sol y Lluvia, y está elegido Sol. A la derecha están los botones Agregar, Eliminar, Modificar, Combinar y Resumen. Las celdas cambiantes son $B$1:$B$2. Abajo está elegido Mostrar.",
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
                  "valor": "Administrador de escenarios"
                },
                {
                  "activa": null,
                  "area": "escenarios",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda, una lista",
                  "elegido": "Sol",
                  "en": "Scenarios",
                  "es": "Escenarios",
                  "id": "escenarios",
                  "prefijo": "Escenarios:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Base",
                    "Sol",
                    "Lluvia"
                  ]
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la lista",
                  "elegido": null,
                  "en": "Scenario buttons",
                  "es": "Botones de escenario",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Agregar…",
                    "Eliminar",
                    "Modificar…",
                    "Combinar…",
                    "Resumen…"
                  ]
                },
                {
                  "activa": null,
                  "area": "celdas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la lista",
                  "elegido": null,
                  "en": "Changing cells",
                  "es": "Celdas cambiantes",
                  "id": "celdas-cambiantes",
                  "prefijo": "Celdas cambiantes:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "$B$1:$B$2"
                },
                {
                  "activa": null,
                  "area": "comentario",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Celdas cambiantes",
                  "elegido": null,
                  "en": "Comment",
                  "es": "Comentario",
                  "id": "comentario",
                  "prefijo": "Comentario:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Mostrar",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Mostrar",
                    "Cerrar"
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
                        "value": "Para verlos juntos pulsa Resumen (Summary). En Celdas de resultado (Result cells) escribe B7, la ganancia. Si el campo ya trae algo, bórralo antes. Pulsa Aceptar:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 7
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-resumen-del-escenario",
                "nombre": "Excel · Resumen del escenario",
                "plantilla": "\"titulo\" \"tipo\" \"celdas\" \"botones\""
              },
              "descripcion": "El cuadro Resumen del escenario. En Tipo de informe está marcado Resumen. En Celdas de resultado está escrito B7.",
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
                  "valor": "Resumen del escenario"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Report type",
                  "es": "Tipo de informe",
                  "id": "tipo",
                  "prefijo": "Tipo de informe",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "◉ Resumen",
                    "○ Informe de tabla dinámica de escenario"
                  ]
                },
                {
                  "activa": null,
                  "area": "celdas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Tipo de informe",
                  "elegido": null,
                  "en": "Result cells",
                  "es": "Celdas de resultado",
                  "id": "celdas-de-resultado",
                  "prefijo": "Celdas de resultado:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "B7"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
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
          }
        ],
        "id": "analisis-de-datos/excel/analisis-de-escenarios/scenario-manager/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Excel crea una hoja nueva, Resumen del escenario (Scenario Summary). Lo importante de ella es esto:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "El resumen, recortado. La celda $B$1, el precio, vale 10 en Base, 12 en Sol y 8 en Lluvia. La celda $B$2, las tazas, vale 50, 70 y 25. La celda $B$7, la ganancia, está resaltada: 180, 440 y -20.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
                      "resaltada": false
                    },
                    {
                      "nombre": "Base",
                      "resaltada": false
                    },
                    {
                      "nombre": "Sol",
                      "resaltada": false
                    },
                    {
                      "nombre": "Lluvia",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "$B$1"
                      },
                      {
                        "resaltada": false,
                        "valor": "10"
                      },
                      {
                        "resaltada": false,
                        "valor": "12"
                      },
                      {
                        "resaltada": false,
                        "valor": "8"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "$B$2"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      },
                      {
                        "resaltada": false,
                        "valor": "70"
                      },
                      {
                        "resaltada": false,
                        "valor": "25"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "$B$7"
                      },
                      {
                        "resaltada": true,
                        "valor": "180"
                      },
                      {
                        "resaltada": true,
                        "valor": "440"
                      },
                      {
                        "resaltada": true,
                        "valor": "-20"
                      }
                    ]
                  ],
                  "nombre": "Resumen del escenario"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "inlineCode",
                "value": "$B$1"
              },
              {
                "type": "text",
                "value": " es el precio, "
              },
              {
                "type": "inlineCode",
                "value": "$B$2"
              },
              {
                "type": "text",
                "value": " son las tazas y "
              },
              {
                "type": "inlineCode",
                "value": "$B$7"
              },
              {
                "type": "text",
                "value": ", la ganancia. Con sol ganas 440 y con lluvia pierdes 20. La hoja trae además una columna, Valores actuales (Current Values), con lo que había en las celdas al crearla. Aquí repite los números de Sol, que era el que estabas viendo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Esa hoja es una foto: si cambias un escenario, no se actualiza. Cuando la hayas mirado, elimínala (clic derecho en su pestaña > Eliminar, Delete) y confirma."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Después, en la hoja Puesto, abre otra vez el Administrador de escenarios, elige Base, pulsa Mostrar y pulsa Cerrar (Close). El precio vuelve a ser 10 y las tazas, 50."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comparar tres escenarios"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Clase cobras 15 por alumno y esperas 12. Los ingredientes cuestan 5 por alumno y el local, 90. El precio está en B1, los alumnos en B2 y la ganancia en B5. Quieres comparar tres escenarios:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres escenarios. Normal: precio 15 y 12 alumnos. Oferta: precio 10 y 20 alumnos. Cara: precio 25 y 7 alumnos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escenario",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "alumnos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Normal"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Oferta"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cara"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ]
              ],
              "nombre": "la clase de cocina"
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
                    "value": "Abres el Administrador de escenarios en la hoja Clase. ¿Aparecen Base, Sol y Lluvia?"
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
                    "value": "¿Cuáles son las celdas cambiantes? ¿Qué escenario creas primero?"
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
                    "value": "¿Qué escribes en Celdas de resultado?"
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
                    "value": "¿Con cuál ganas más? Calcula las tres ganancias."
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
    "ensena": "administrador-de-escenarios",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No guardar los valores de partida. Creas solo Sol, pulsas Mostrar y la hoja pasa a 12 y 70. Quieres volver a los números de antes y en la lista solo está Sol."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: Mostrar escribe encima de las celdas, y lo que había no estaba guardado en la lista. Si recuerdas esos números, escríbelos y guárdalos como Base. La próxima vez, crea primero Base."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/analisis-de-escenarios/scenario-manager",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En algunos autos el asiento tiene memoria. El botón 1 guarda tu posición y el 2, la de otra persona. Pulsas uno y el asiento se coloca entero: altura, distancia y respaldo a la vez. La posición que tenía antes se pierde, salvo que esté guardada en otro botón."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Tus tres planes serían tres botones. Base es el día normal:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres escenarios con su precio y sus tazas. Base, el día normal: 10 y 50. Sol: 12 y 70. Lluvia: 8 y 25.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escenario",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "tazas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Base"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sol"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "70"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Lluvia"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ]
              ],
              "nombre": "tres días posibles"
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
            "value": "A guardar varios escenarios con nombre, pasar de uno a otro con un botón y verlos juntos."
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
            "value": "Tienes tres planes para la feria. En un día normal vendes a 10. Si hace sol, vendrá más gente y subirás el precio. Si llueve, lo bajarás para vender algo. Para ver cada plan vuelves a escribir el precio y las tazas, y al llegar al tercero ya no recuerdas los números del primero."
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
            "value": "Pon nombres que se entiendan dentro de un año. «Lluvia» dice algo; «Escenario 3», no."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/cambiar-entre-varios-conjuntos-de-valores-mediante-escenarios-2068afb1-ecdf-4956-9822-19ec479f55a2",
    "requiere": [
      "analisis-de-datos/excel/analisis-de-escenarios/definicion",
      "analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No cambia: sigue guardando 12. Al pulsar Mostrar, el 14 desaparece y vuelve el 12. Para cambiar lo guardado hay que elegir Sol y pulsar Modificar (Edit)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No. Son de la hoja Puesto. En Clase la lista está vacía."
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
                    "value": "B1:B2. Primero Normal, porque son los valores que hay ahora en la hoja."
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
                    "value": "B5."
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
                    "value": "Con Cara, aunque es el que menos alumnos tiene:"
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
                            "value": "Normal: 30. Cobras 180 y gastas 150."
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
                            "value": "Oferta: 10. Cobras 200 y gastas 190."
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
                            "value": "Cara: 50. Cobras 175 y gastas 125."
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
            "value": "Si los has creado, muestra Normal antes de cerrar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Administrador de escenarios",
      "Scenario Manager"
    ],
    "titulo": "Administrador de escenarios"
  },
  "analisis-de-datos/excel/analisis-de-escenarios/solver": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que el mes que viene tienes 60 horas y los mismos 30 kilos. Al escribir 60 en C5, la ganancia sigue en 220. ¿Por qué no cambia? ¿Qué falta?"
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
                "value": "Solver"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un complemento (add-in) que cambia varias celdas hasta que una fórmula da el valor más alto, o el más bajo, sin pasarse de unos límites. Se le dan tres cosas:"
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
                    "value": "El objetivo (Objective): la celda con la fórmula que quieres subir o bajar."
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
                    "value": "Las celdas de variables (Variable Cells): las que Solver puede cambiar."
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
                    "value": "Las restricciones (Constraints): los límites, escritos como comparaciones. Por ejemplo, horas usadas "
                  },
                  {
                    "type": "inlineCode",
                    "value": "<="
                  },
                  {
                    "type": "text",
                    "value": " horas que tienes."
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
            "value": "No es lo mismo que Buscar objetivo. Aquel cambia una celda y se detiene en el número que le pides. Solver cambia varias y busca el mejor número que permiten los límites."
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
                        "value": "Activa Solver. Solo hace falta la primera vez. El camino es el de la ficha «Herramientas para análisis» (Archivo > Opciones > Complementos y, abajo, Administrar: Complementos de Excel > Ir). Marca Solver (Solver Add-in) y pulsa Aceptar (OK):"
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
                "id": "excel-complementos",
                "nombre": "Excel · Complementos",
                "plantilla": "\"titulo\" \"complementos\" \"botones\""
              },
              "descripcion": "El cuadro Complementos, con la lista recortada. Están marcados Herramientas para análisis y Solver. Abajo está elegido Aceptar.",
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
                  "valor": "Complementos"
                },
                {
                  "activa": null,
                  "area": "complementos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro, con un cuadrito por complemento",
                  "elegido": null,
                  "en": "Add-ins available",
                  "es": "Complementos disponibles",
                  "id": "complementos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☑ Herramientas para análisis",
                    "☑ Solver"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la lista",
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
                        "value": "En feria.xlsx, añade una hoja con el botón + (Nueva hoja) y llámala Taller. Escribe esta tabla. En la fila Total, de momento, solo el nombre:"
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
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Taller. La fila 1 tiene los encabezados Piezas, Horas, Kilos y Deja, de B1 a E1. Tazas: 0, 1, 1 y 6. Platos: 0, 2, 1 y 10. En la fila 4 solo está escrito Total. En la fila 5, Límite: 40 horas y 30 kilos.",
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
                "pestana": "Taller",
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
                        "value": "Piezas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "Horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "Kilos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": null,
                        "value": "Deja"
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
                        "value": "Tazas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "Platos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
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
                        "value": "Total"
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
                        "value": "Límite"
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
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "B2"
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
                  "valor": "0"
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
                  "activa": "Taller",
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
                    "Puesto",
                    "Clase",
                    "Taller"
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
                "value": "En B2 y B3 irá la respuesta: cuántas piezas haces de cada clase. Empieza con cero. Las columnas C, D y E dicen lo que lleva una sola pieza y lo que te deja."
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
                        "value": "Escribe los totales en la fila 4. Cada uno multiplica las piezas por su columna y suma:"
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
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En C4, las horas: "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B2*C2+B3*C3"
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
                        "value": "En D4, los kilos: "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B2*D2+B3*D3"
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
                        "value": "En E4, la ganancia: "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B2*E2+B3*E3"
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
                "value": "Los tres dan 0, porque aún no haces ninguna pieza."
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
                        "value": "En la pestaña Datos (Data), a la derecha, pulsa Solver. Se abre el cuadro que verás completo en el paso 6. Rellena sus tres primeros campos:"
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
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Establecer objetivo (Set Objective): escribe E4."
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
                        "value": "Para (To): marca Máx (Max), porque quieres la ganancia más alta. Mín (Min) buscaría la más baja y Valor de (Value Of), un número concreto."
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
                        "value": "Cambiando las celdas de variables (By Changing Variable Cells): escribe B2:B3."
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
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Para cada límite, pulsa Agregar (Add). El primero dice que las horas usadas no pasen de las que tienes:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 5
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr) auto minmax(0, 1fr)",
                "id": "excel-agregar-restriccion",
                "nombre": "Excel · Agregar restricción",
                "plantilla": "\"titulo titulo titulo\" \"referencia relacion restriccion\" \"botones botones botones\""
              },
              "descripcion": "El cuadro Agregar restricción. A la izquierda, la referencia de celda es C4. En el centro, la relación es menor o igual que. A la derecha, la restricción es C5.",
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
                  "valor": "Agregar restricción"
                },
                {
                  "activa": null,
                  "area": "referencia",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda",
                  "elegido": null,
                  "en": "Cell Reference",
                  "es": "Referencia de celda",
                  "id": "referencia",
                  "prefijo": "Referencia de celda:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "C4"
                },
                {
                  "activa": null,
                  "area": "relacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro, una lista desplegable",
                  "elegido": null,
                  "en": "Relationship",
                  "es": "Relación",
                  "id": "relacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "<= ▾"
                },
                {
                  "activa": null,
                  "area": "restriccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha",
                  "elegido": null,
                  "en": "Constraint",
                  "es": "Restricción",
                  "id": "restriccion",
                  "prefijo": "Restricción:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "C5"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Agregar",
                    "Cancelar"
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
                "value": "Pulsa Agregar, dentro de este cuadro, para escribir el segundo: D4 "
              },
              {
                "type": "inlineCode",
                "value": "<="
              },
              {
                "type": "text",
                "value": " D5, los kilos. Pulsa Agregar otra vez. El tercero dice que las piezas sean enteras: B2:B3 y, en la lista del centro, int (integer, entero). Excel escribe entero a la derecha. Ahora pulsa Aceptar."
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
                        "value": "Deja marcada la casilla Convertir variables sin restricciones en no negativas (Make Unconstrained Variables Non-Negative). Así no saldrá una cantidad menor que cero, como -5 tazas. En Método de resolución (Select a Solving Method) elige Simplex LP. Es el adecuado cuando las fórmulas solo suman cantidades multiplicadas por números fijos, como estas. El cuadro queda así:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 6
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-solver",
                "nombre": "Excel · Parámetros de Solver",
                "plantilla": "\"titulo\" \"objetivo\" \"para\" \"variables\" \"restricciones\" \"acciones\" \"negativas\" \"metodo\" \"botones\""
              },
              "descripcion": "El cuadro de Solver. Establecer objetivo: $E$4. Para: está marcado Máx. Cambiando las celdas de variables: $B$2:$B$3. Hay tres restricciones: $B$2:$B$3 entero, $C$4 menor o igual que $C$5 y $D$4 menor o igual que $D$5. Está marcada la casilla de no negativas. El método es Simplex LP. Abajo está elegido Resolver.",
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
                  "valor": "Parámetros de Solver"
                },
                {
                  "activa": null,
                  "area": "objetivo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Set Objective",
                  "es": "Establecer objetivo",
                  "id": "objetivo",
                  "prefijo": "Establecer objetivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "$E$4"
                },
                {
                  "activa": null,
                  "area": "para",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Establecer objetivo",
                  "elegido": null,
                  "en": "To",
                  "es": "Para",
                  "id": "para",
                  "prefijo": "Para:",
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "◉ Máx",
                    "○ Mín",
                    "○ Valor de:"
                  ]
                },
                {
                  "activa": null,
                  "area": "variables",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Para",
                  "elegido": null,
                  "en": "By Changing Variable Cells",
                  "es": "Cambiando las celdas de variables",
                  "id": "variables",
                  "prefijo": "Cambiando las celdas de variables:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "$B$2:$B$3"
                },
                {
                  "activa": null,
                  "area": "restricciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro, una lista",
                  "elegido": null,
                  "en": "Subject to the Constraints",
                  "es": "Sujeto a las restricciones",
                  "id": "restricciones",
                  "prefijo": "Sujeto a las restricciones:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "$B$2:$B$3 = entero",
                    "$C$4 <= $C$5",
                    "$D$4 <= $D$5"
                  ]
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la lista",
                  "elegido": null,
                  "en": "Constraint buttons",
                  "es": "Botones de restricción",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Agregar",
                    "Cambiar",
                    "Eliminar"
                  ]
                },
                {
                  "activa": null,
                  "area": "negativas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la lista",
                  "elegido": null,
                  "en": "Make Unconstrained Variables Non-Negative",
                  "es": "Convertir variables sin restricciones en no negativas",
                  "id": "no-negativas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☑ Convertir variables sin restricciones en no negativas"
                },
                {
                  "activa": null,
                  "area": "metodo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la casilla",
                  "elegido": null,
                  "en": "Select a Solving Method",
                  "es": "Método de resolución",
                  "id": "metodo",
                  "prefijo": "Método de resolución:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Simplex LP"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Resolver",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Resolver",
                    "Cerrar"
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
                        "value": "Pulsa Resolver (Solve). Solver contesta. Deja marcado Conservar solución de Solver (Keep Solver Solution) y pulsa Aceptar:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 7
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-resultados-de-solver",
                "nombre": "Excel · Resultados de Solver",
                "plantilla": "\"titulo\" \"mensaje\" \"opciones\" \"botones\""
              },
              "descripcion": "El cuadro Resultados de Solver. Dice que encontró una solución y que se cumplen todas las restricciones. Está marcado Conservar solución de Solver.",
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
                  "valor": "Resultados de Solver"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Solver encontró una solución. Se cumplen todas las restricciones…"
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del mensaje",
                  "elegido": null,
                  "en": "What to do with the solution",
                  "es": "Qué hacer con la solución",
                  "id": "opciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "◉ Conservar solución de Solver",
                    "○ Restaurar valores originales"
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
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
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
          }
        ],
        "id": "analisis-de-datos/excel/analisis-de-escenarios/solver/1",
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
              "descripcion": "La hoja Taller resuelta. Tazas, 20. Platos, 10. En la fila Total: 40 horas, 30 kilos y una ganancia de 220. E4 está seleccionada y su fórmula es =B2*E2+B3*E3.",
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
                "pestana": "Taller",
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
                        "value": "Piezas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "Horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "Kilos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": null,
                        "value": "Deja"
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
                        "value": "Tazas"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "Platos"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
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
                        "value": "Total"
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
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E4",
                        "selected": true,
                        "tabla": null,
                        "value": "220"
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
                        "value": "Límite"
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
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "E4",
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "E4"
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
                  "valor": "=B2*E2+B3*E3"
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
                  "activa": "Taller",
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
                    "Puesto",
                    "Clase",
                    "Taller"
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
                "value": "20 tazas y 10 platos dejan 220, más que cualquiera de tus tres intentos. Se gastan justo las 40 horas y los 30 kilos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Maximizar la ganancia"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Das clases de guitarra y tienes 12 horas a la semana. Una clase individual lleva 1 hora y te deja 12. Una clase en grupo lleva 2 horas y te deja 40, pero la sala grande solo está libre para 4 grupos."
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
                    "value": "Piensa en una hoja como la de Taller. ¿Qué calcularía la celda del objetivo? ¿Qué dos cantidades cambiaría Solver?"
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
                    "value": "Escribe las restricciones."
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
                    "value": "Encuentra la mejor combinación a mano. Piensa cuánto deja cada hora."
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
    "ensena": "solver",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar un límite. No escribes el de los kilos y Solver responde, sin ninguna queja, 40 tazas y 0 platos, con una ganancia de 240. Parece mejor que 220, pero D4 dice 40 kilos y solo tienes 30."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: Solver solo respeta lo que está en la lista de restricciones. No mira por su cuenta la fila Límite de tu hoja. Abre Solver, agrega D4 "
          },
          {
            "type": "inlineCode",
            "value": "<="
          },
          {
            "type": "text",
            "value": " D5 y resuelve de nuevo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/analisis-de-escenarios/solver",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Preparas la maleta para un viaje en avión. Hay un límite de peso y otro de espacio. No metes solo lo que más te gusta: buscas la mezcla que más te sirve sin pasarte de ninguno de los dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con las tazas y los platos pasa lo mismo. Una taza lleva 1 hora y 1 kilo; un plato, 2 horas y 1 kilo. Pruebas a mano tres combinaciones que caben en los límites:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres combinaciones. 30 tazas y ningún plato dejan 180. Ninguna taza y 20 platos dejan 200. 10 tazas y 15 platos dejan 210.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tazas",
                  "resaltada": false
                },
                {
                  "nombre": "platos",
                  "resaltada": false
                },
                {
                  "nombre": "ganancia",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "30"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "180"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": false,
                    "valor": "210"
                  }
                ]
              ],
              "nombre": "probar a mano"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Aquí mezclar deja más que hacer una sola cosa. ¿Habrá otra mezcla todavía mejor?"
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
            "value": "A pedirle a Excel la mejor combinación posible cuando el tiempo o el material tienen un límite."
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
            "value": "Para la feria siguiente harás tazas y platos. Una taza te deja 6: la vendes a 10 y hacerla cuesta 4. Un plato te deja 10. Parece fácil: solo platos. Pero cada plato lleva el doble de tiempo, y este mes tienes 40 horas y 30 kilos de barro. ¿Cuántas piezas haces de cada clase?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Aquí la ganancia no descuenta el alquiler del puesto, porque lo pagas igual hagas lo que hagas."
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
            "value": "Antes de confiar en la respuesta, compara la fila Total con la fila Límite: si algo se pasa, falta una restricción. Después busca tú una combinación que quepa y deje más. Si la encuentras, hay algo mal escrito en el cuadro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/definir-y-resolver-un-problema-con-solver-5d1a388f-079d-43ac-a7eb-f63e45925040",
    "requiere": [
      "analisis-de-datos/excel/analisis-de-escenarios/definicion",
      "analisis-de-datos/excel/analisis-de-escenarios/goal-seek",
      "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/analysis-toolpak-y-regresion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Porque el 20 y el 10 son números que Solver dejó escritos, no fórmulas. Hay que abrir Solver otra vez y pulsar Resolver. El cuadro recuerda lo que rellenaste. Con 60 horas la respuesta es 0 tazas y 30 platos, que dejan 300: ahora el tiempo alcanza justo para que las 30 piezas sean platos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El objetivo calcularía lo que ganas en total, y marcarías Máx. Solver cambiaría cuántas clases individuales y cuántas en grupo das."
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
                    "value": "Las horas usadas "
                  },
                  {
                    "type": "inlineCode",
                    "value": "<="
                  },
                  {
                    "type": "text",
                    "value": " 12, los grupos "
                  },
                  {
                    "type": "inlineCode",
                    "value": "<="
                  },
                  {
                    "type": "text",
                    "value": " 4 y las dos cantidades, enteras."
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
                    "value": "Una hora en grupo deja 20 (40 ÷ 2) y una individual, 12. Conviene hacer todos los grupos que se pueda: 4, que ocupan 8 horas y dejan 160. En las 4 horas que quedan caben 4 clases individuales, que dejan 48. En total, 208."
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
    "terminos": [
      "Solver",
      "Parámetros de Solver"
    ],
    "titulo": "Solver"
  },
  "analisis-de-datos/excel/analisis-de-escenarios/tabla-de-datos-con-dos-entradas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Crees que a 8 venderías 70 tazas; a 10, 50, y a 12, solo 30. Usa la tabla: ¿con qué precio ganas más?"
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
                "value": "tabla de datos con dos entradas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (two-variable data table) prueba dos listas a la vez y escribe un resultado donde se cruzan. La ayuda de Excel la llama tabla de datos de dos variables. Se prepara así:"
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
                    "value": "Una lista en la columna de la izquierda y otra en la fila de arriba."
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
                    "value": "La fórmula del resultado, en la esquina donde se juntan las dos listas."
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
                    "value": "Dos celdas de entrada, una por lista. Celda de entrada (fila) (Row input cell) es la celda de la hoja para los valores de la fila de arriba. Celda de entrada (columna) (Column input cell) es la celda para los de la izquierda."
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre feria.xlsx en la hoja Puesto, con el precio en 10 (B1), las tazas en 50 (B2) y la ganancia en B7. Trabaja más abajo, donde hay sitio."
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
                        "value": "En D10, D11 y D12 escribe los precios: 8, 10 y 12. En E9, F9 y G9 escribe las tazas: 30, 50 y 70."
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
                        "value": "En la esquina, D9, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B7"
                      },
                      {
                        "type": "text",
                        "value": ". Sale 180:"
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
              "descripcion": "Las filas 9 a 12 de la hoja Puesto. D9 vale 180 y su fórmula es =B7. A su derecha, en la fila 9, están 30, 50 y 70. Debajo, en la columna D, están 8, 10 y 12. El resto está vacío.",
              "hoja": {
                "columns": [
                  "D",
                  "E",
                  "F",
                  "G"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D9",
                        "selected": true,
                        "tabla": null,
                        "value": "180"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E9",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F9",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G9",
                        "selected": false,
                        "tabla": null,
                        "value": "70"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D10",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 10
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D11",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E11",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F11",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G11",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 11
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D12",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E12",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F12",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G12",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 12
                  }
                ],
                "selection": "D9",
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "D9"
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
                  "valor": "=B7"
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
                  "activa": "Puesto",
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
                    "Puesto",
                    "Clase"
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
                        "value": "Selecciona de D9 a G12. En la pestaña Datos (Data), pulsa Análisis de hipótesis (What-If Analysis) y elige Tabla de datos (Data Table)."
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
                        "value": "Rellena los dos campos y pulsa Aceptar (OK). Arriba están las tazas, así que en la fila va B2. A la izquierda están los precios, así que en la columna va B1:"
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
                "id": "excel-tabla-de-datos",
                "nombre": "Excel · Tabla de datos",
                "plantilla": "\"titulo\" \"fila\" \"columna\" \"botones\""
              },
              "descripcion": "El cuadro Tabla de datos con los dos campos rellenos. Celda de entrada de la fila: B2. Celda de entrada de la columna: B1.",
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
                  "valor": "Tabla de datos"
                },
                {
                  "activa": null,
                  "area": "fila",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Row input cell",
                  "es": "Celda de entrada (fila)",
                  "id": "celda-de-entrada-fila",
                  "prefijo": "Celda de entrada (fila):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "B2"
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la celda de entrada de la fila",
                  "elegido": null,
                  "en": "Column input cell",
                  "es": "Celda de entrada (columna)",
                  "id": "celda-de-entrada-columna",
                  "prefijo": "Celda de entrada (columna):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "B1"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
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
          }
        ],
        "id": "analisis-de-datos/excel/analisis-de-escenarios/tabla-de-datos-con-dos-entradas/1",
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
              "descripcion": "La tabla rellena. Con precio 8: 0 con 30 tazas, 80 con 50 y 160 con 70. Con precio 10: 60, 180 y 300. Con precio 12: 120, 280 y 440.",
              "hoja": {
                "columns": [
                  "D",
                  "E",
                  "F",
                  "G"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Puesto",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D9",
                        "selected": true,
                        "tabla": null,
                        "value": "180"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E9",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F9",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G9",
                        "selected": false,
                        "tabla": null,
                        "value": "70"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D10",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E10",
                        "selected": false,
                        "tabla": null,
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F10",
                        "selected": false,
                        "tabla": null,
                        "value": "80"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G10",
                        "selected": false,
                        "tabla": null,
                        "value": "160"
                      }
                    ],
                    "fija": false,
                    "number": 10
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D11",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E11",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F11",
                        "selected": false,
                        "tabla": null,
                        "value": "180"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G11",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 11
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D12",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E12",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F12",
                        "selected": false,
                        "tabla": null,
                        "value": "280"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G12",
                        "selected": false,
                        "tabla": null,
                        "value": "440"
                      }
                    ],
                    "fija": false,
                    "number": 12
                  }
                ],
                "selection": "D9",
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
                  "valor": "feria.xlsx - Excel"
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
                  "valor": "D9"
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
                  "valor": "=B7"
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
                  "activa": "Puesto",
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
                    "Puesto",
                    "Clase"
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
                "value": "Para leerla, busca el precio a la izquierda y las tazas arriba. A 12, vendiendo 30, ganas 120. A 8, vendiendo las mismas 30, no ganas nada: todo se va en pagar las tazas y el alquiler."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Precio y tazas a la vez"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Clase cobras 15 por alumno (B1), esperas 12 (B2), los ingredientes cuestan 5 por alumno (B3) y el local, 90 (B4). La ganancia está en B5. Quieres cruzar dos precios, 15 y 20, con 6, 9 y 12 alumnos."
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
                    "value": "Pones los precios a la izquierda, en D10 y D11, y los alumnos arriba, de E9 a G9. ¿Qué escribes en D9?"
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
                    "value": "¿Qué celda va en cada campo del cuadro?"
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
                    "value": "Calcula a mano las seis ganancias."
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
                    "value": "Si cobras 20, ¿con cuántos alumnos ya no pierdes?"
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
    "ensena": "tabla-de-datos-con-dos-entradas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambiar de sitio las dos celdas: B1 en el campo de la fila y B2 en el de la columna. La tabla se llena igual y nada parece mal, pero donde se cruzan 10 y 50 sale 340."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: Excel ha usado los precios como si fueran tazas y las tazas como si fueran precios. Se descubre con una sola celda: la de 10 y 50 tiene que decir 180, como B7. Selecciona de E10 a G12, pulsa la tecla de suprimir (Supr) y repite desde el paso 4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/analisis-de-escenarios/tabla-de-datos-con-dos-entradas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la agencia de envíos hay un cartel en la pared. A la izquierda está el peso y arriba, el destino. Pones un dedo en tu peso, otro en tu destino, y donde se cruzan está el precio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El cartel de una agencia de envíos. 1 kilo: 5 cerca y 9 lejos. 5 kilos: 8 cerca y 15 lejos, resaltado. 10 kilos: 12 cerca y 24 lejos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "peso",
                  "resaltada": false
                },
                {
                  "nombre": "cerca",
                  "resaltada": false
                },
                {
                  "nombre": "lejos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1 kilo"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5 kilos"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": true,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "10 kilos"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "24"
                  }
                ]
              ],
              "nombre": "lo que cuesta un envío"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Enviar 5 kilos lejos cuesta 15."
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
            "value": "A ver el resultado de todas las combinaciones de dos supuestos."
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
            "value": "Si subes el precio de las tazas, es normal que vendas menos. Mover solo el precio no te sirve para decidir. Quieres ver cada precio con cada número de tazas."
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
            "value": "Elige listas cortas. Con tres o cinco valores por lado, la tabla se entiende de un vistazo; con veinte, nadie la lee."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/calculate-multiple-results-by-using-a-data-table",
    "requiere": [
      "analisis-de-datos/excel/analisis-de-escenarios/data-tables"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con 10. A 8 y con 70 tazas ganas 160; a 10 y con 50, 180; a 12 y con 30, 120. El precio más alto no es el mejor si espanta a los clientes, y el más bajo tampoco."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "=B5"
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
                    "value": "Celda de entrada (fila): B2, los alumnos. Celda de entrada (columna): B1, el precio."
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
                    "value": "Con el precio de 15, cada alumno deja 10; con el de 20, deja 15. A eso se le restan los 90 del local:"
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
          "descripcion": "Las seis ganancias. Con precio 15: -30 con 6 alumnos, 0 con 9 y 30 con 12. Con precio 20: 0 con 6 alumnos, 45 con 9 y 90 con 12.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "6",
                  "resaltada": false
                },
                {
                  "nombre": "9",
                  "resaltada": false
                },
                {
                  "nombre": "12",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": false,
                    "valor": "-30"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "45"
                  },
                  {
                    "resaltada": false,
                    "valor": "90"
                  }
                ]
              ],
              "nombre": "ganancia de la clase"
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
                    "value": "Con 6: la ganancia es 0."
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
    "terminos": [
      "tabla de datos con dos entradas",
      "tablas de datos con dos entradas"
    ],
    "titulo": "Tabla de datos con dos entradas"
  }
};
