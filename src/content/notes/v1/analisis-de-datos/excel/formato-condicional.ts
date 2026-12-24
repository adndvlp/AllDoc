// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/formato-condicional/administrar-reglas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Añades otra regla en I2:I9: mayor que 500, con relleno rojo. Entra arriba de la amarilla. ¿De qué color queda I4, que dice 600? ¿Y I3, que dice 300?"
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
                "value": "Administrar reglas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Manage Rules) abre un cuadro con las reglas de formato condicional de la hoja, por orden de prioridad. Si dos se cumplen y chocan, como dos colores de relleno, gana la de arriba. Si no chocan, como un relleno y una letra en negrita, se ven las dos. Cada regla dice en "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Se aplica a"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Applies to) qué celdas puede pintar. Las reglas nuevas entran arriba."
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
                        "value": "Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Selecciona I2:I5, solo cuatro de los ocho importes (amount). Es a propósito: después corregirás ese rango."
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
                        "value": "En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting). Elige Reglas para resaltar celdas (Highlight Cells Rules) y Es mayor que (Greater Than). Escribe 250. Abre la lista de la derecha y elige Relleno amarillo con texto amarillo oscuro (Yellow Fill with Dark Yellow Text):"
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
                "columnas": "minmax(0, 2fr) minmax(0, 3fr)",
                "id": "excel-regla-para-resaltar",
                "nombre": "Excel · Regla para resaltar celdas",
                "plantilla": "\"titulo titulo\" \"instruccion instruccion\" \"valor formato\" \"botones botones\""
              },
              "descripcion": "El cuadro Es mayor que. El valor, resaltado, es 250. El formato, también resaltado, es Relleno amarillo con texto amarillo oscuro. El botón Aceptar está elegido.",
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
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Es mayor que"
                },
                {
                  "activa": null,
                  "area": "instruccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Instruction",
                  "es": "Instrucción",
                  "id": "instruccion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Aplicar formato a las celdas que son MAYORES QUE:"
                },
                {
                  "activa": null,
                  "area": "valor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda",
                  "elegido": null,
                  "en": "Value",
                  "es": "Valor",
                  "id": "valor",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "250"
                },
                {
                  "activa": null,
                  "area": "formato",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha, después de con",
                  "elegido": null,
                  "en": "Format",
                  "es": "Formato",
                  "id": "formato",
                  "prefijo": "con",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Relleno amarillo con texto amarillo oscuro"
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
                        "value": "Pulsa Aceptar (OK). Se pintan I3, I4 e I5. I8 también dice 300, pero queda fuera de la regla."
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
                        "value": "Pulsa Formato condicional y elige Administrar reglas, la última opción."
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
                        "value": "El cuadro empieza enseñando solo las reglas de las celdas seleccionadas. Arriba, en Mostrar reglas de formato para (Show formatting rules for), elige Esta hoja (This Worksheet)."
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
                        "value": "En Se aplica a, borra lo que hay y escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=$I$2:$I$9"
                      },
                      {
                        "type": "text",
                        "value": ". Excel escribe así los rangos de este campo, con = y $:"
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
                "columnas": "minmax(0, 3fr) minmax(0, 2fr)",
                "id": "excel-administrador-de-reglas",
                "nombre": "Excel · Administrador de reglas de formato condicionales",
                "plantilla": "\"titulo titulo\" \"mostrar mostrar\" \"acciones acciones\" \"encabezados alcance\" \"reglauno rangouno\" \"reglados rangodos\" \"botones botones\""
              },
              "descripcion": "El cuadro Administrador de reglas de formato condicionales con las reglas de esta hoja. Encima de la lista están los botones Nueva regla, Editar regla, Eliminar regla, subir y bajar. Hay una, Valor de celda mayor que 250, con relleno amarillo. Su rango en Se aplica a, resaltado, dice =$I$2:$I$9. El botón Aceptar está elegido.",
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
                  "valor": "Administrador de reglas de formato condicionales"
                },
                {
                  "activa": null,
                  "area": "mostrar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Show formatting rules for",
                  "es": "Mostrar reglas de formato para",
                  "id": "mostrar",
                  "prefijo": "Mostrar reglas de formato para:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Esta hoja"
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de las reglas",
                  "elegido": null,
                  "en": "Rule buttons",
                  "es": "Botones de las reglas",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Nueva regla…",
                    "Editar regla…",
                    "Eliminar regla",
                    "▲",
                    "▼"
                  ]
                },
                {
                  "activa": null,
                  "area": "encabezados",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de las reglas, a la izquierda",
                  "elegido": null,
                  "en": "Rule header",
                  "es": "Encabezado de las reglas",
                  "id": "encabezado-regla",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Regla (aplicada en el orden mostrado)"
                },
                {
                  "activa": null,
                  "area": "alcance",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del encabezado de las reglas",
                  "elegido": null,
                  "en": "Applies to header",
                  "es": "Encabezado de los rangos",
                  "id": "encabezado-rango",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Se aplica a"
                },
                {
                  "activa": null,
                  "area": "reglauno",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la primera fila",
                  "elegido": null,
                  "en": "First rule",
                  "es": "Primera regla",
                  "id": "regla-1",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Valor de celda > 250",
                    "relleno amarillo"
                  ]
                },
                {
                  "activa": null,
                  "area": "rangouno",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la primera regla",
                  "elegido": null,
                  "en": "Applies to",
                  "es": "Se aplica a",
                  "id": "rango-1",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=$I$2:$I$9"
                },
                {
                  "activa": null,
                  "area": "reglados",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la primera regla",
                  "elegido": null,
                  "en": "Second rule",
                  "es": "Segunda regla",
                  "id": "regla-2",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "rangodos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la segunda regla",
                  "elegido": null,
                  "en": "Applies to",
                  "es": "Se aplica a",
                  "id": "rango-2",
                  "prefijo": null,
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
                    "Cancelar",
                    "Aplicar"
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
                        "value": "Pulsa Aceptar y haz clic en G2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 7
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/formato-condicional/administrar-reglas/1",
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
              "descripcion": "Las tres últimas columnas de la hoja SalesCopy. En la columna I tienen relleno amarillo I3, I4, I5 e I8, que dicen 300, 600, 300 y 300. La regla no pinta los demás importes.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "formato": {
                  "amarillo": [
                    "I3",
                    "I4",
                    "I5",
                    "I8"
                  ]
                },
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
                        "ref": "G1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": "encabezado",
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
                        "ref": "G2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "formato": "amarillo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "cancelled"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "formato": "amarillo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "I4",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "formato": "amarillo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "pending"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "formato": "amarillo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "I8",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "G2",
                "tabla": "A1:I9"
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
                  "valor": "G2"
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
                  "valor": "completed"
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
                "value": "Ahora también se pinta I8. La condición es la misma; lo que cambió es hasta dónde llega la regla."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet). Para quitar una sola, selecciónala en Administrar reglas y pulsa Eliminar regla (Delete Rule)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Corregir alcance"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En las cantidades de SalesCopy, E2:E9, hay dos reglas. De arriba abajo: mayor que 1, relleno verde; mayor que 3, relleno rojo. Las cantidades son, por orden, 2, 1, 2, 3, 2, 4, 1 y 2. Querías ver en rojo el pedido de 4 unidades. ¿De qué color está E7, que dice 4, y qué cambias? ¿Qué celdas no pinta ninguna regla?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "administrar-reglas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar arriba la regla menos exigente. Todo lo que es mayor que 500 también es mayor que 250, así que con la amarilla arriba el rojo no se ve nunca. Selecciona la regla más exigente en el cuadro y súbela con el botón ▲ (Move Up)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formato-condicional/administrar-reglas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un almacén hay una hoja con dos instrucciones. La primera: «si pesa más de 20 kilos, al suelo». La segunda: «si pesa más de 5 kilos, a la mesa». Un paquete de 30 kilos cumple las dos. Lees de arriba abajo, haces caso a la primera que sirve y lo dejas en el suelo. Excel hace lo mismo con sus reglas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos reglas en orden. La primera pinta de rojo lo mayor que 500 y la segunda, de amarillo lo mayor que 250. Un importe de 200 no cumple ninguna. Uno de 300 cumple la segunda y queda amarillo. Uno de 600, resaltado, cumple las dos y queda rojo, porque la primera está arriba.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "orden",
                  "resaltada": false
                },
                {
                  "nombre": "regla",
                  "resaltada": false
                },
                {
                  "nombre": "relleno",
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
                    "valor": "mayor que 500"
                  },
                  {
                    "resaltada": false,
                    "valor": "rojo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "mayor que 250"
                  },
                  {
                    "resaltada": false,
                    "valor": "amarillo"
                  }
                ]
              ],
              "nombre": "dos reglas, de arriba abajo"
            },
            {
              "columnas": [
                {
                  "nombre": "importe",
                  "resaltada": false
                },
                {
                  "nombre": "cumple",
                  "resaltada": false
                },
                {
                  "nombre": "relleno",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "ninguna"
                  },
                  {
                    "resaltada": false,
                    "valor": "ninguno"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "300"
                  },
                  {
                    "resaltada": false,
                    "valor": "la 2"
                  },
                  {
                    "resaltada": false,
                    "valor": "amarillo"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "600"
                  },
                  {
                    "resaltada": true,
                    "valor": "la 1 y la 2"
                  },
                  {
                    "resaltada": true,
                    "valor": "rojo"
                  }
                ]
              ],
              "nombre": "cómo queda cada importe"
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
            "value": "A la derecha de cada regla hay un cuadrito que se marca, Detener si es verdad (Stop if true). Imagina que la regla de arriba pone relleno rojo y la de abajo, negrita. Una celda que cumple las dos lleva ambas cosas. Si marcas el cuadrito de la de arriba, esa celda solo lleva el relleno: Excel no sigue con las de abajo."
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
            "value": "A corregir una regla que ya existe: a qué celdas llega y cuál manda cuando hay varias."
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
            "value": "Pusiste una regla de color, pero seleccionaste cuatro importes en lugar de los ocho. Los que quedaron fuera no se pintan, aunque cumplan la condición. No hace falta borrar la regla y empezar de nuevo: puedes abrirla y cambiar hasta dónde llega."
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
            "value": "Si un color no cuadra, abre este cuadro antes de añadir otra regla."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pocas reglas se entienden mejor: borra las que ya nadie necesita."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/conditional-formatting-compatibility-issues-for-excel",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
      "analisis-de-datos/excel/formato-condicional/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "I4 queda roja: cumple las dos y gana la de arriba. I3 sigue amarilla, porque 300 solo cumple la de 250."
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
            "value": "E7 está verde: 4 cumple las dos reglas y gana la de arriba. Subes la regla de mayor que 3:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 3fr) minmax(0, 2fr)",
            "id": "excel-administrador-de-reglas",
            "nombre": "Excel · Administrador de reglas de formato condicionales",
            "plantilla": "\"titulo titulo\" \"mostrar mostrar\" \"acciones acciones\" \"encabezados alcance\" \"reglauno rangouno\" \"reglados rangodos\" \"botones botones\""
          },
          "descripcion": "El Administrador de reglas de formato condicionales con dos reglas, resaltadas. La primera es Valor de celda mayor que 3, con relleno rojo. La segunda es Valor de celda mayor que 1, con relleno verde. Las dos se aplican a =$E$2:$E$9.",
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
              "valor": "Administrador de reglas de formato condicionales"
            },
            {
              "activa": null,
              "area": "mostrar",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Show formatting rules for",
              "es": "Mostrar reglas de formato para",
              "id": "mostrar",
              "prefijo": "Mostrar reglas de formato para:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Esta hoja"
            },
            {
              "activa": null,
              "area": "acciones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima de las reglas",
              "elegido": null,
              "en": "Rule buttons",
              "es": "Botones de las reglas",
              "id": "acciones",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Nueva regla…",
                "Editar regla…",
                "Eliminar regla",
                "▲",
                "▼"
              ]
            },
            {
              "activa": null,
              "area": "encabezados",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "encima de las reglas, a la izquierda",
              "elegido": null,
              "en": "Rule header",
              "es": "Encabezado de las reglas",
              "id": "encabezado-regla",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Regla (aplicada en el orden mostrado)"
            },
            {
              "activa": null,
              "area": "alcance",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del encabezado de las reglas",
              "elegido": null,
              "en": "Applies to header",
              "es": "Encabezado de los rangos",
              "id": "encabezado-rango",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Se aplica a"
            },
            {
              "activa": null,
              "area": "reglauno",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en la primera fila",
              "elegido": null,
              "en": "First rule",
              "es": "Primera regla",
              "id": "regla-1",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Valor de celda > 3",
                "relleno rojo"
              ]
            },
            {
              "activa": null,
              "area": "rangouno",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la primera regla",
              "elegido": null,
              "en": "Applies to",
              "es": "Se aplica a",
              "id": "rango-1",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "=$E$2:$E$9"
            },
            {
              "activa": null,
              "area": "reglados",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la primera regla",
              "elegido": null,
              "en": "Second rule",
              "es": "Segunda regla",
              "id": "regla-2",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Valor de celda > 1",
                "relleno verde"
              ]
            },
            {
              "activa": null,
              "area": "rangodos",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la segunda regla",
              "elegido": null,
              "en": "Applies to",
              "es": "Se aplica a",
              "id": "rango-2",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "=$E$2:$E$9"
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
                "Cancelar",
                "Aplicar"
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
            "value": "Ahora E7 queda roja y E2, E4, E5, E6 y E9, verdes. A E3 y E8 no las pinta ninguna, porque 1 no es mayor que 1."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "administrar reglas",
      "Administrar reglas",
      "Se aplica a",
      "Mostrar reglas de formato para",
      "Detener si es verdad"
    ],
    "titulo": "Administrar reglas"
  },
  "analisis-de-datos/excel/formato-condicional/barras-escalas-e-iconos": {
    "anticipa": [
      "administrar-reglas"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En I4 cambias 600 por 6000. ¿Qué pasa con las barras de los otros siete pedidos? ¿Han cambiado sus importes? Si lo pruebas, pulsa Ctrl+Z (Deshacer) antes de seguir."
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
            "value": "Estos tres formatos condicionales comparan cada celda con las demás de su rango:"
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
                    "value": "Las "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "barras de datos"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Data Bars) dibujan una barra más larga cuanto mayor es el valor."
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
                    "value": "Las "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "escalas de color"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Color Scales) cambian el fondo poco a poco, del color del menor al del mayor."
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
                    "value": "Los "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "conjuntos de iconos"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Icon Sets) separan los valores en grupos, como alto, medio y bajo, y ponen un símbolo a cada uno."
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
                        "value": "Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Selecciona I2:I9, los importes (amount)."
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
                        "value": "En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting) y elige Barras de datos:"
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
              "descripcion": "La pestaña Inicio elegida. Debajo, el botón Formato condicional con su lista abierta y resaltada. Barras de datos está elegida.",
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Formato condicional ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Barras de datos",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Reglas para resaltar celdas",
                    "Reglas superiores e inferiores",
                    "Barras de datos",
                    "Escalas de color",
                    "Conjuntos de iconos",
                    "Nueva regla…",
                    "Borrar reglas",
                    "Administrar reglas…"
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
                        "value": "Se abre una lista de colores. En el segundo grupo, Relleno sólido (Solid Fill), haz clic en el primer color, el azul. No hay que aceptar nada: las barras aparecen al momento."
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
                        "value": "Haz clic en G2 para quitar la selección."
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
        "id": "analisis-de-datos/excel/formato-condicional/barras-escalas-e-iconos/1",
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
              "descripcion": "Las tres últimas columnas de la hoja SalesCopy. Cada importe de la columna I lleva una barra. La de 600, en I4, ocupa toda la celda. Las de 300 llegan a la mitad. Las de 100, en I6 e I9, son las más cortas.",
              "hoja": {
                "barras": "I2:I9",
                "columns": [
                  "G",
                  "H",
                  "I"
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
                        "ref": "G1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": "encabezado",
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
                        "ref": "G2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "dibujo": {
                          "barra": 33.3
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "dibujo": {
                          "barra": 50
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "cancelled"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "dibujo": {
                          "barra": 100
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I4",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "dibujo": {
                          "barra": 50
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "dibujo": {
                          "barra": 16.7
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "dibujo": {
                          "barra": 33.3
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "pending"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "dibujo": {
                          "barra": 50
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I8",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "dibujo": {
                          "barra": 16.7
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "G2",
                "tabla": "A1:I9"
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
                  "valor": "G2"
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
                  "valor": "completed"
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
                "value": "La barra de 600 es la más larga y las dos de 100, las más cortas e iguales. Se ve que un pedido vale mucho más que los demás. Los números se siguen leyendo sobre la barra, en la misma celda. Las escalas de color y los iconos se ponen igual: están debajo de Barras de datos, en la misma lista."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comparar importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quitas las barras y pones tres flechas en los ocho importes: Formato condicional, Conjuntos de iconos y la primera opción, la de flechas de colores. Los límites son los de la nota: de 435 en adelante, flecha hacia arriba; de 265 a 435, de lado; por debajo de 265, hacia abajo. ¿Qué flecha llevan 100, 200, 300 y 600? ¿Cuántos pedidos tienen cada una?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "barras-escalas-e-iconos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Comparar barras de dos rangos distintos. Si pones unas en las cantidades y otras en los importes, la cantidad 4 y el importe 600 tienen las dos la barra más larga. Cada una es el mayor valor de su columna, y nada más. Compara solo barras de la misma regla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formato-condicional/barras-escalas-e-iconos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pones varios lápices juntos y ves enseguida cuál es el más largo, sin medirlos. Una barra dentro de la celda hace lo mismo con un número. También sirven un color o una flecha:"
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
          "descripcion": "Un libro de ejemplo con los importes 100, 300 y 600 en tres columnas. En la primera, cada celda tiene una barra más larga cuanto mayor es el número. En la segunda, el fondo pasa del rojo de 100 al amarillo de 300 y al verde de 600. En la tercera, 100 lleva una flecha hacia abajo, 300 una de lado y 600 una hacia arriba.",
          "hoja": {
            "barras": "A2:A4",
            "columns": [
              "A",
              "B",
              "C"
            ],
            "escala": "B2:B4",
            "iconos": "C2:C4",
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Hoja1",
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
                    "value": "barra"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "color"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "icono"
                  }
                ],
                "fija": false,
                "number": 1
              },
              {
                "cells": [
                  {
                    "dibujo": {
                      "barra": 16.7
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A2",
                    "selected": false,
                    "tabla": null,
                    "value": "100"
                  },
                  {
                    "dibujo": {
                      "escala": "#f8696b"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "100"
                  },
                  {
                    "dibujo": {
                      "icono": "↓"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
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
                    "dibujo": {
                      "barra": 50
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "300"
                  },
                  {
                    "dibujo": {
                      "escala": "#ffeb84"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "300"
                  },
                  {
                    "dibujo": {
                      "icono": "→"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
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
                    "dibujo": {
                      "barra": 100
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A4",
                    "selected": false,
                    "tabla": null,
                    "value": "600"
                  },
                  {
                    "dibujo": {
                      "escala": "#63be7b"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "600"
                  },
                  {
                    "dibujo": {
                      "icono": "↑"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": null,
                    "value": "600"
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
              "valor": "ejemplo.xlsx - Excel"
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
              "valor": "barra"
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
              "activa": "Hoja1",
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
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Hoja1"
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
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con tres flechas, Excel mide la distancia entre el menor y el mayor; no cuenta cuántos pedidos hay. De 100 a 600 van 500. Si no cambias nada, la flecha hacia arriba empieza en el 67 % de esa distancia y la de lado, en el 33 %:"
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
                    "value": "Hacia arriba: 500 × 67 ÷ 100 = 335, y 100 + 335 = 435."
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
                    "value": "De lado: 500 × 33 ÷ 100 = 165, y 100 + 165 = 265."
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
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A ver de un vistazo qué valores son grandes y cuáles pequeños dentro de un rango."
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
            "value": "Una regla como «mayor que 300» contesta sí o no. Ahora quieres comparar los ocho importes entre sí: cuál destaca y por cuánto. Leer los números uno a uno es lento; un dibujo dentro de cada celda se entiende antes."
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
            "value": "Si un valor enorme es un error, corrígelo antes de sacar conclusiones del dibujo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe cerca qué significa cada color o icono: quien abre la hoja no vio tu regla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/usar-barras-de-datos-escalas-de-color-y-conjuntos-de-iconos-para-resaltar-datos-f118d0a6-5921-4e2e-905b-fe00f3378fb9",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
      "analisis-de-datos/excel/formato-condicional/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se acortan mucho, porque ahora se comparan con 6000. Sus importes son los mismos. La barra solo dice cuánto es cada valor al lado de los demás."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "excel",
            "nombre": "Excel",
            "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
          },
          "descripcion": "Las tres últimas columnas de la hoja SalesCopy. En la columna I, 600 lleva una flecha hacia arriba. Los tres 300 llevan una flecha de lado. Los dos 200 y los dos 100 llevan una flecha hacia abajo.",
          "hoja": {
            "columns": [
              "G",
              "H",
              "I"
            ],
            "iconos": "I2:I9",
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
                    "ref": "G1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "status"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "channel"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I1",
                    "selected": false,
                    "tabla": "encabezado",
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
                    "ref": "G2",
                    "selected": true,
                    "tabla": "banda",
                    "value": "completed"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Online"
                  },
                  {
                    "dibujo": {
                      "icono": "↓"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I2",
                    "selected": false,
                    "tabla": "banda",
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
                    "ref": "G3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "completed"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Store"
                  },
                  {
                    "dibujo": {
                      "icono": "→"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I3",
                    "selected": false,
                    "tabla": "fila",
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
                    "ref": "G4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "cancelled"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Online"
                  },
                  {
                    "dibujo": {
                      "icono": "↑"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I4",
                    "selected": false,
                    "tabla": "banda",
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
                    "ref": "G5",
                    "selected": false,
                    "tabla": "fila",
                    "value": "completed"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H5",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Online"
                  },
                  {
                    "dibujo": {
                      "icono": "→"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I5",
                    "selected": false,
                    "tabla": "fila",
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
                    "ref": "G6",
                    "selected": false,
                    "tabla": "banda",
                    "value": "completed"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H6",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Store"
                  },
                  {
                    "dibujo": {
                      "icono": "↓"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I6",
                    "selected": false,
                    "tabla": "banda",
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
                    "ref": "G7",
                    "selected": false,
                    "tabla": "fila",
                    "value": "completed"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H7",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Online"
                  },
                  {
                    "dibujo": {
                      "icono": "↓"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I7",
                    "selected": false,
                    "tabla": "fila",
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
                    "ref": "G8",
                    "selected": false,
                    "tabla": "banda",
                    "value": "pending"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H8",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Store"
                  },
                  {
                    "dibujo": {
                      "icono": "→"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I8",
                    "selected": false,
                    "tabla": "banda",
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
                    "ref": "G9",
                    "selected": false,
                    "tabla": "fila",
                    "value": "completed"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "H9",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Online"
                  },
                  {
                    "dibujo": {
                      "icono": "↓"
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "I9",
                    "selected": false,
                    "tabla": "fila",
                    "value": "100"
                  }
                ],
                "fija": false,
                "number": 9
              }
            ],
            "selection": "G2",
            "tabla": "A1:I9"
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
              "valor": "G2"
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
              "valor": "completed"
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
            "value": "600 supera 435 y lleva la flecha hacia arriba: un pedido. 300 está entre los dos límites y la lleva de lado: tres pedidos. 100 y 200 no llegan a 265 y la llevan hacia abajo: cuatro pedidos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "barra de datos",
      "barras de datos",
      "Barras de datos",
      "escala de color",
      "escalas de color",
      "conjunto de iconos",
      "conjuntos de iconos"
    ],
    "titulo": "Barras, escalas e iconos"
  },
  "analisis-de-datos/excel/formato-condicional/definicion": {
    "anticipa": [
      "barras-escalas-e-iconos",
      "administrar-reglas"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En I2 cambias 200 por 500. ¿Qué pasa con I2? ¿Y con I4? Si lo pruebas, pulsa Ctrl+Z (Deshacer) antes de seguir."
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
                "value": "formato condicional"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Conditional Formatting) es una regla que cambia el aspecto de las celdas que cumplen una condición, por ejemplo su color de fondo, que Excel llama relleno (Fill). Si el valor cambia, Excel vuelve a mirar la condición. La regla no toca el valor, solo cómo se ve."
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
                        "value": "Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Selecciona I2:I9, los ocho importes (amount)."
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
                        "value": "En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional y elige Reglas para resaltar celdas (Highlight Cells Rules):"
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
              "descripcion": "La pestaña Inicio elegida. Debajo, el botón Formato condicional con su lista abierta. Reglas para resaltar celdas, la primera opción, está elegida.",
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
                  "valor": "Formato condicional ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Reglas para resaltar celdas",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Reglas para resaltar celdas",
                    "Reglas superiores e inferiores",
                    "Barras de datos",
                    "Escalas de color",
                    "Conjuntos de iconos",
                    "Nueva regla…",
                    "Borrar reglas",
                    "Administrar reglas…"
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
                        "value": "Se abre otra lista al lado. Elige Es mayor que (Greater Than)."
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
                        "value": "Aparece un cuadro con un número que propone Excel. Bórralo y escribe 300. Deja el formato que ya trae, Relleno rojo claro con texto rojo oscuro (Light Red Fill with Dark Red Text):"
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
                "columnas": "minmax(0, 2fr) minmax(0, 3fr)",
                "id": "excel-regla-para-resaltar",
                "nombre": "Excel · Regla para resaltar celdas",
                "plantilla": "\"titulo titulo\" \"instruccion instruccion\" \"valor formato\" \"botones botones\""
              },
              "descripcion": "El cuadro Es mayor que. El valor, resaltado, es 300. El formato, también resaltado, es Relleno rojo claro con texto rojo oscuro. El botón Aceptar está elegido.",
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
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Es mayor que"
                },
                {
                  "activa": null,
                  "area": "instruccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Instruction",
                  "es": "Instrucción",
                  "id": "instruccion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Aplicar formato a las celdas que son MAYORES QUE:"
                },
                {
                  "activa": null,
                  "area": "valor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda",
                  "elegido": null,
                  "en": "Value",
                  "es": "Valor",
                  "id": "valor",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "300"
                },
                {
                  "activa": null,
                  "area": "formato",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha, después de con",
                  "elegido": null,
                  "en": "Format",
                  "es": "Formato",
                  "id": "formato",
                  "prefijo": "con",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Relleno rojo claro con texto rojo oscuro"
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
                        "value": "Pulsa Aceptar (OK) y haz clic en otra celda, como G2, para ver bien los colores."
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
        "id": "analisis-de-datos/excel/formato-condicional/definicion/1",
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
              "descripcion": "Las tres últimas columnas de la hoja SalesCopy. En la columna I, los importes, solo I4, que dice 600, tiene el relleno rojo claro.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "formato": {
                  "rojo": [
                    "I4"
                  ]
                },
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
                        "ref": "G1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": "encabezado",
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
                        "ref": "G2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "cancelled"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "formato": "rojo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "I4",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "pending"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I8",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "G2",
                "tabla": "A1:I9"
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
                  "valor": "G2"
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
                  "valor": "completed"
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
                "value": "Solo se pinta I4, el importe del pedido 103. Los tres pedidos de 300 no se pintan: la regla pide más de 300, y 300 no es mayor que 300. Ningún número ha cambiado. Los dos tonos que alternan las filas son de la tabla, no de la regla."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: en Inicio, Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Resaltar importes altos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres ver los pedidos de una sola unidad. En SalesCopy, las cantidades (quantity) están en E2:E9 y son, por orden, 2, 1, 2, 3, 2, 4, 1 y 2. En Reglas para resaltar celdas, junto a Es mayor que, está Es menor que (Less Than). ¿Qué número escribes en el cuadro? ¿Qué celdas se pintan?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "formato-condicional",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Querer quitar el color como si lo hubieras puesto a mano, con el bote de pintura de Inicio (Fill Color). Según la ayuda de Excel, si la condición se cumple, el formato de la regla se ve por encima del que pones a mano. Para quitarlo, borra la regla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formato-condicional/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un coche, la luz de la gasolina se enciende cuando queda poca. Nadie la pulsa: depende del nivel. Aquí el color de una celda depende de su valor."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres importes y la regla mayor que 300. Ni 200 ni 300 la cumplen y no se pintan. 600, resaltado, la cumple y se pinta.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "importe",
                  "resaltada": false
                },
                {
                  "nombre": "la cumple",
                  "resaltada": false
                },
                {
                  "nombre": "se pinta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "200"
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
                    "valor": "300"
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
                    "resaltada": true,
                    "valor": "600"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "la regla es «mayor que 300»"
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
            "value": "A hacer que Excel pinte solo las celdas que cumplen una condición."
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
            "value": "Cada mañana repasas los importes para encontrar los pedidos de más de 300. Con ocho pedidos se ven enseguida; con ochocientos, alguno se te escapa. Y si los pintas a mano, tienes que repetirlo cada vez que cambia un número."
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
            "value": "Antes de elegir un color, decide qué pregunta debe contestar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si casi todo queda pintado, la condición es demasiado amplia."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/use-conditional-formatting-to-highlight-information-in-excel",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "I2 se pinta sola, porque 500 es mayor que 300. I4 sigue pintada: su valor no cambió y aún cumple la condición. Al deshacer el cambio, I2 vuelve a 200 y pierde el color."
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
            "value": "Escribes 2. Se pintan E3 y E8, las cantidades de los pedidos 102 y 107:"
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
          "descripcion": "Las columnas product_id y quantity de la hoja SalesCopy. En la columna E, solo E3 y E8, que dicen 1, tienen el relleno rojo claro.",
          "hoja": {
            "columns": [
              "D",
              "E"
            ],
            "formato": {
              "rojo": [
                "E3",
                "E8"
              ]
            },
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
                    "ref": "D1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "product_id"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "quantity"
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
                    "selected": true,
                    "tabla": "banda",
                    "value": "P1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E2",
                    "selected": false,
                    "tabla": "banda",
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
                    "ref": "D3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "P2"
                  },
                  {
                    "filtrada": false,
                    "formato": "rojo",
                    "lista": false,
                    "propuesta": false,
                    "ref": "E3",
                    "selected": false,
                    "tabla": "fila",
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
                    "ref": "D4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "P2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "2"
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
                    "tabla": "fila",
                    "value": "P1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E5",
                    "selected": false,
                    "tabla": "fila",
                    "value": "3"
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
                    "tabla": "banda",
                    "value": "P3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E6",
                    "selected": false,
                    "tabla": "banda",
                    "value": "2"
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
                    "tabla": "fila",
                    "value": "P3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E7",
                    "selected": false,
                    "tabla": "fila",
                    "value": "4"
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
                    "tabla": "banda",
                    "value": "P2"
                  },
                  {
                    "filtrada": false,
                    "formato": "rojo",
                    "lista": false,
                    "propuesta": false,
                    "ref": "E8",
                    "selected": false,
                    "tabla": "banda",
                    "value": "1"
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
                    "tabla": "fila",
                    "value": "P3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E9",
                    "selected": false,
                    "tabla": "fila",
                    "value": "2"
                  }
                ],
                "fija": false,
                "number": 9
              }
            ],
            "selection": "D2",
            "tabla": "A1:I9"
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
              "resaltada": false,
              "sinTipos": false,
              "valor": "P1"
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
            "value": "Con un 1 en el cuadro no se pintaría ninguna, porque ninguna cantidad es menor que 1."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "formato condicional",
      "Formato condicional"
    ],
    "titulo": "Formato condicional"
  },
  "analisis-de-datos/excel/formato-condicional/duplicados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En B5 cambias eva@example.com por luis@example.com. ¿Qué celdas quedan pintadas? Si lo pruebas, pulsa después Ctrl+Z (Deshacer) hasta que B5 vuelva a decir eva@example.com."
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
            "value": "La regla "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Valores duplicados"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Duplicate Values) es un formato condicional que pinta cada celda cuyo valor está más de una vez en el rango elegido. No borra ni marca filas: solo cambia el color de esas celdas. El mismo cuadro permite pintar lo contrario, los valores únicos, que están una sola vez."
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
                        "value": "Haz clic en la pestaña LeadsCopy, la copia de Leads. Si no la tienes, copia la hoja Leads y ponle ese nombre. Selecciona B2:B6, los cinco correos (email)."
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
                        "value": "En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting). Elige Reglas para resaltar celdas (Highlight Cells Rules) y después Valores duplicados."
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
                        "value": "En el cuadro, deja Duplicado (Duplicate) y el formato que propone:"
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
                "columnas": "minmax(0, 2fr) minmax(0, 3fr)",
                "id": "excel-regla-para-resaltar",
                "nombre": "Excel · Regla para resaltar celdas",
                "plantilla": "\"titulo titulo\" \"instruccion instruccion\" \"valor formato\" \"botones botones\""
              },
              "descripcion": "El cuadro Valores duplicados. El primer campo, resaltado, dice Duplicado. El formato es Relleno rojo claro con texto rojo oscuro. El botón Aceptar está elegido.",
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
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Valores duplicados"
                },
                {
                  "activa": null,
                  "area": "instruccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Instruction",
                  "es": "Instrucción",
                  "id": "instruccion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Aplicar formato a celdas que contengan:"
                },
                {
                  "activa": null,
                  "area": "valor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda",
                  "elegido": null,
                  "en": "Value",
                  "es": "Valor",
                  "id": "valor",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Duplicado"
                },
                {
                  "activa": null,
                  "area": "formato",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha, después de con",
                  "elegido": null,
                  "en": "Format",
                  "es": "Formato",
                  "id": "formato",
                  "prefijo": "con",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Relleno rojo claro con texto rojo oscuro"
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
                        "value": "Pulsa Aceptar (OK) y haz clic en C2, para ver bien los colores."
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
        "id": "analisis-de-datos/excel/formato-condicional/duplicados/1",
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
              "descripcion": "Las columnas email y source de la hoja LeadsCopy. B2, B4 y B6, las tres con ana@example.com, tienen el relleno rojo claro. B3, con luis@example.com, y B5, con eva@example.com, no.",
              "hoja": {
                "columns": [
                  "B",
                  "C"
                ],
                "formato": {
                  "rojo": [
                    "B2",
                    "B4",
                    "B6"
                  ]
                },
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
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "email"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "source"
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "formato": "rojo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "Ads"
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
                        "tabla": "fila",
                        "value": "luis@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Organic"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "formato": "rojo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Referral"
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
                        "tabla": "fila",
                        "value": "eva@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Ads"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "formato": "rojo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Ads"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "C2",
                "tabla": "A1:C6"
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
                  "valor": "C2"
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
                  "valor": "Ads"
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
                "value": "Se pintan B2, B4 y B6, las tres con ana@example.com. También la primera: la regla no distingue el original de las copias."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Resaltar correos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy, la tercera columna, customer_id, dice qué cliente hizo cada pedido. Aquí C1, C2, C3 y C4 son clientes, no celdas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ocho pedidos con su cliente. Los pedidos 101, 103 y 106 son del cliente C1. El 102 y el 105, de C2. El 104 y el 108, de C3. El 107, de C4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pedido",
                  "resaltada": false
                },
                {
                  "nombre": "cliente",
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
              "nombre": "el cliente de cada pedido"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Seleccionas los ocho clientes y pones la regla Valores duplicados. ¿En qué pedido queda el cliente sin pintar? En el primer campo del cuadro puedes cambiar Duplicado por Único (Unique). ¿Qué se pintaría entonces?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "resaltar-duplicados",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seleccionar varias columnas para buscar filas repetidas. La regla no compara filas: cuenta cada valor en todo lo seleccionado. Con A2:C6 se pintarían también C2, C5 y C6, porque las tres dicen Ads. Y la fila 5, la de eva@example.com, no está repetida."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formato-condicional/duplicados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos personas apuntaron cosas en la misma lista de la compra. Antes de salir, la repasas y rodeas con un círculo lo que está más de una vez."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una lista con pan, leche, pan y huevos. Pan está dos veces y se rodean las dos, resaltadas. Leche y huevos están una vez y no se rodean.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "apuntado",
                  "resaltada": false
                },
                {
                  "nombre": "veces",
                  "resaltada": false
                },
                {
                  "nombre": "lo rodeas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "pan"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "leche"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "pan"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "huevos"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "la lista de la compra"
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
            "value": "A pintar los valores que se repiten, sin escribir ninguna fórmula."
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
            "value": "En Leads, la hoja de posibles clientes, hay correos repetidos. Ya sabes señalarlos con COUNTIF en una columna nueva. Cuando solo quieres echar un vistazo, es más rápido pintarlos donde están."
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
            "value": "Que algo se repita no siempre es un error: un cliente puede hacer varios pedidos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de borrar lo pintado, elige cuál de las copias conservas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/use-conditional-formatting-to-highlight-information-in-excel",
    "requiere": [
      "analisis-de-datos/excel/formato-condicional/definicion",
      "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las cinco. Ahora luis@example.com está en B3 y en B5, así que esas dos se pintan. Las tres de ana@example.com siguen como estaban. Todas llevan el mismo color: la regla no dice cuál va con cuál."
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
            "value": "En el pedido 107. Su cliente, C4, solo aparece una vez; los otros tres, dos o más. Con Único se pinta justo lo contrario:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 2fr) minmax(0, 3fr)",
            "id": "excel-regla-para-resaltar",
            "nombre": "Excel · Regla para resaltar celdas",
            "plantilla": "\"titulo titulo\" \"instruccion instruccion\" \"valor formato\" \"botones botones\""
          },
          "descripcion": "El cuadro Valores duplicados. El primer campo, resaltado, dice Único. El formato es Relleno rojo claro con texto rojo oscuro. El botón Aceptar está elegido.",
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
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Valores duplicados"
            },
            {
              "activa": null,
              "area": "instruccion",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Instruction",
              "es": "Instrucción",
              "id": "instruccion",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Aplicar formato a celdas que contengan:"
            },
            {
              "activa": null,
              "area": "valor",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda",
              "elegido": null,
              "en": "Value",
              "es": "Valor",
              "id": "valor",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Único"
            },
            {
              "activa": null,
              "area": "formato",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha, después de con",
              "elegido": null,
              "en": "Format",
              "es": "Formato",
              "id": "formato",
              "prefijo": "con",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Relleno rojo claro con texto rojo oscuro"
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
        "datos": [
          {
            "type": "text",
            "value": "Solo se pinta el cliente del 107. Así encuentras a quien ha comprado una sola vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Valores duplicados"
    ],
    "titulo": "Duplicados"
  },
  "analisis-de-datos/excel/formato-condicional/reglas-con-formulas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con la misma selección, la fórmula es "
          },
          {
            "type": "inlineCode",
            "value": "=$H2=\"Store\""
          },
          {
            "type": "text",
            "value": ". La columna H es el canal de venta (channel) y Store es la tienda. ¿Qué filas se pintan? Mira la figura del resultado."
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
                "value": "regla con fórmula"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " pinta las celdas en las que su fórmula da TRUE (VERDADERO). La fórmula empieza por = y se escribe para la primera celda que seleccionas. En las demás, Excel la adapta como cuando copias una fórmula. Los $ deciden qué parte se queda fija."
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
                        "value": "Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Haz clic en A2 y arrastra hasta I9. Empieza por A2, porque la fórmula se escribe para ella."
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
                        "value": "En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting) y elige Nueva regla (New Rule)."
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
                        "value": "Arriba, en Seleccionar un tipo de regla (Select a Rule Type), elige la última opción, la de la fórmula (Use a formula to determine which cells to format)."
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
                        "value": "En el campo que aparece debajo (Format values where this formula is true), escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=$G2=\"cancelled\""
                      },
                      {
                        "type": "text",
                        "value": ":"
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
                "id": "excel-nueva-regla-de-formato",
                "nombre": "Excel · Nueva regla de formato",
                "plantilla": "\"titulo\" \"tipos\" \"formula\" \"formato\" \"botones\""
              },
              "descripcion": "El cuadro Nueva regla de formato. De los seis tipos de la lista, resaltada, está elegido el último, Utilice una fórmula que determine las celdas para aplicar formato. La fórmula, también resaltada, es =$G2=\"cancelled\". Debajo están los botones Formato, Aceptar y Cancelar.",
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
                  "valor": "Nueva regla de formato"
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, en una lista",
                  "elegido": "Utilice una fórmula que determine las celdas para aplicar formato",
                  "en": "Select a Rule Type",
                  "es": "Seleccionar un tipo de regla",
                  "id": "tipos-de-regla",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Aplicar formato a todas las celdas según sus valores",
                    "Aplicar formato únicamente a las celdas que contengan",
                    "Aplicar formato únicamente a los valores con rango inferior o superior",
                    "Aplicar formato únicamente a los valores que estén por encima o por debajo del promedio",
                    "Aplicar formato únicamente a los valores únicos o duplicados",
                    "Utilice una fórmula que determine las celdas para aplicar formato"
                  ]
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la lista",
                  "elegido": null,
                  "en": "Format values where this formula is true",
                  "es": "Fórmula de la regla",
                  "id": "formula",
                  "prefijo": "Dar formato a los valores donde esta fórmula sea verdadera:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=$G2=\"cancelled\""
                },
                {
                  "activa": null,
                  "area": "formato",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la fórmula, a la derecha",
                  "elegido": null,
                  "en": "Format",
                  "es": "Formato",
                  "id": "boton-formato",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Formato…"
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
                        "value": "Pulsa Formato (Format). En la pestaña Relleno (Fill) del cuadro que se abre, elige un color claro y pulsa Aceptar (OK). En la figura del resultado es un rojo claro. Pulsa Aceptar otra vez para cerrar la regla y haz clic en G2."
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
            "datos": [
              {
                "type": "text",
                "value": "La fórmula pregunta si el estado de la fila 2 es cancelled. El $ fija la columna G, así que toda la fila mira el estado. El 2 va sin $ y cambia en cada fila:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "La fórmula de cuatro celdas. A2 e I2, de la fila 2, miran $G2. A4 e I4, de la fila 4, miran $G4.",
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
                        "valor": "=$G2=\"cancelled\""
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "I2"
                      },
                      {
                        "resaltada": false,
                        "valor": "=$G2=\"cancelled\""
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A4"
                      },
                      {
                        "resaltada": false,
                        "valor": "=$G4=\"cancelled\""
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "I4"
                      },
                      {
                        "resaltada": false,
                        "valor": "=$G4=\"cancelled\""
                      }
                    ]
                  ],
                  "nombre": "la fórmula de cada celda"
                }
              ]
            },
            "tipo": "datos"
          }
        ],
        "id": "analisis-de-datos/excel/formato-condicional/reglas-con-formulas/1",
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
              "descripcion": "Las tres últimas columnas de la hoja SalesCopy. Toda la fila 4, la del pedido cancelado, tiene el relleno rojo claro. Las demás filas no.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "formato": {
                  "rojo": [
                    "G4",
                    "H4",
                    "I4"
                  ]
                },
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
                        "ref": "G1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": "encabezado",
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
                        "ref": "G2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": "fila",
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
                        "formato": "rojo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "G4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "cancelled"
                      },
                      {
                        "filtrada": false,
                        "formato": "rojo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "H4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "formato": "rojo",
                        "lista": false,
                        "propuesta": false,
                        "ref": "I4",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "G8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "pending"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I8",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "G9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "G2",
                "tabla": "A1:I9"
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
                  "valor": "G2"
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
                  "valor": "completed"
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
                "value": "La figura muestra las tres últimas columnas, pero en tu hoja el color va de A4 a I4. Es el pedido 103, el único cancelado."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Resaltar cancelados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy quieres pintar completas las filas con un importe de 100 o menos. Los importes están en la columna I. Son los de la figura del resultado. ¿Qué seleccionas, qué fórmula escribes y qué filas se pintan?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "regla-con-formula",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar el $ y escribir "
          },
          {
            "type": "inlineCode",
            "value": "=G2=\"cancelled\""
          },
          {
            "type": "text",
            "value": ". Al pasar a la columna B, la fórmula mira H; en la C, mira I. En la fila 4, cada celda pregunta por una distinta:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fila 4 con la fórmula sin $. A4, resaltada, mira G4, que dice cancelled, y se pinta. B4 mira H4, que dice Online, y C4 mira I4, que dice 600. Ninguna de las dos se pinta.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "mira",
                  "resaltada": false
                },
                {
                  "nombre": "dice",
                  "resaltada": false
                },
                {
                  "nombre": "se pinta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "A4"
                  },
                  {
                    "resaltada": true,
                    "valor": "G4"
                  },
                  {
                    "resaltada": true,
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B4"
                  },
                  {
                    "resaltada": false,
                    "valor": "H4"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C4"
                  },
                  {
                    "resaltada": false,
                    "valor": "I4"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "sin $, en la fila 4"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo se pinta A4, y no la fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/formato-condicional/reglas-con-formulas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un restaurante, un cartel de «reservada» sobre una mesa vale para todas sus sillas. Aquí la mesa es la fila y las sillas, sus celdas. El cartel es el estado del pedido, que está en la columna G: por ejemplo, cancelled (cancelado)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres celdas y el estado que mira cada una. A3 mira G3, que dice completed, y no se pinta. A4 e I4, resaltadas, miran G4, que dice cancelled, y se pintan.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "mira",
                  "resaltada": false
                },
                {
                  "nombre": "dice",
                  "resaltada": false
                },
                {
                  "nombre": "se pinta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A3"
                  },
                  {
                    "resaltada": false,
                    "valor": "G3"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "A4"
                  },
                  {
                    "resaltada": true,
                    "valor": "G4"
                  },
                  {
                    "resaltada": true,
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "I4"
                  },
                  {
                    "resaltada": true,
                    "valor": "G4"
                  },
                  {
                    "resaltada": true,
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "¿el pedido está cancelado?"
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
            "value": "En el campo de la fórmula, las flechas del teclado no mueven el cursor: añaden celdas de la hoja. Para corregir una letra, haz clic justo donde está."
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
            "value": "A pintar una fila entera según lo que dice una de sus celdas."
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
            "value": "Quieres localizar los pedidos cancelados y ver de una vez su cliente, su fecha y su importe. Una regla como «mayor que 300» pinta la misma celda que mira. Aquí las nueve celdas de la fila tienen que mirar una sola, la del estado."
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
            "value": "¿Una fila pintada a medias? Mira primero los $ de la fórmula."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La celda que decide el color no tiene por qué ser la que se pinta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/use-conditional-formatting-to-highlight-information-in-excel",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
      "analisis-de-datos/excel/formato-condicional/definicion",
      "analisis-de-datos/excel/referencias/mixtas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las filas 3, 6 y 8, porque H3, H6 y H8 dicen Store. Son los pedidos 102, 105 y 107."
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
            "value": "Seleccionas A2:I9, empezando por A2, y escribes "
          },
          {
            "type": "inlineCode",
            "value": "=$I2<=100"
          },
          {
            "type": "text",
            "value": ". Se pintan las filas 6 y 9, las dos con importe 100. Son los pedidos 105 y 108. El signo <= incluye el propio 100; con "
          },
          {
            "type": "inlineCode",
            "value": "=$I2<100"
          },
          {
            "type": "text",
            "value": " no se pintaría ninguna."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "regla con fórmula",
      "reglas con fórmulas"
    ],
    "titulo": "Reglas con fórmulas"
  }
};
