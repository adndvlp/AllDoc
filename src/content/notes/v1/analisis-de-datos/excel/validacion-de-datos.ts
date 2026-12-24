// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/validacion-de-datos/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No usas la lista: escribes a mano pendiente en G8 y pulsas Entrar. ¿Qué pasa? ¿Y si escribes cancelled?"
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
                "value": "validación de datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Data Validation) es una regla que pones a unas celdas y que decide qué se puede escribir en ellas. Según la ayuda de Excel, puede pedir un valor de una lista, un número o una fecha dentro de unos límites, o un texto de cierta longitud. Actúa cuando alguien escribe directamente en la celda."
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
                        "value": "Abre SalesCopy, la copia de Sales. Si no la tienes, duplica la hoja Sales y ponle ese nombre. Selecciona G2:G9, los ocho estados (status)."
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
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Validación de datos: el botón, no la flecha que lleva al lado. Se abre un cuadro. Quédate en su primera pestaña, Configuración (Settings)."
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
                        "value": "Abre la lista de Permitir (Allow) y elige Lista (List)."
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
                        "value": "En Origen (Source) escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "completed,cancelled,pending"
                      },
                      {
                        "type": "text",
                        "value": ": los tres estados, separados con comas y sin espacios. Si en tus fórmulas separas con punto y coma, úsalo también aquí:"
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
                "id": "excel-validacion-de-datos",
                "nombre": "Excel · Validación de datos",
                "plantilla": "\"titulo\" \"pestanas\" \"permitir\" \"casillas\" \"datos\" \"minimo\" \"maximo\" \"inicial\" \"final\" \"origen\" \"formula\" \"estilo\" \"encabezado\" \"mensaje\" \"botones\""
              },
              "descripcion": "El cuadro Validación de datos en la pestaña Configuración. Permitir, resaltado, dice Lista. Origen, también resaltado, dice completed, cancelled y pending, separados con comas. Las casillas Omitir blancos y Celda con lista desplegable están marcadas y el botón Aceptar, elegido.",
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
                  "valor": "Validación de datos"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Configuración",
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Configuración",
                    "Mensaje de entrada",
                    "Mensaje de error"
                  ]
                },
                {
                  "activa": null,
                  "area": "permitir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en Configuración",
                  "elegido": null,
                  "en": "Allow",
                  "es": "Permitir",
                  "id": "permitir",
                  "prefijo": "Permitir:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Lista"
                },
                {
                  "activa": null,
                  "area": "casillas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Permitir",
                  "elegido": null,
                  "en": "Check boxes",
                  "es": "Casillas",
                  "id": "casillas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "☑ Omitir blancos",
                    "☑ Celda con lista desplegable"
                  ]
                },
                {
                  "activa": null,
                  "area": "datos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir",
                  "elegido": null,
                  "en": "Data",
                  "es": "Datos",
                  "id": "datos",
                  "prefijo": "Datos:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "minimo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos",
                  "elegido": null,
                  "en": "Minimum",
                  "es": "Mínimo",
                  "id": "minimo",
                  "prefijo": "Mínimo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "maximo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Mínimo",
                  "elegido": null,
                  "en": "Maximum",
                  "es": "Máximo",
                  "id": "maximo",
                  "prefijo": "Máximo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "inicial",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos, si permites fechas",
                  "elegido": null,
                  "en": "Start date",
                  "es": "Fecha inicial",
                  "id": "fecha-inicial",
                  "prefijo": "Fecha inicial:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "final",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Fecha inicial",
                  "elegido": null,
                  "en": "End date",
                  "es": "Fecha final",
                  "id": "fecha-final",
                  "prefijo": "Fecha final:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "origen",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si permites una lista",
                  "elegido": null,
                  "en": "Source",
                  "es": "Origen",
                  "id": "origen",
                  "prefijo": "Origen:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "completed,cancelled,pending"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si la regla es personalizada",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estilo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda en Mensaje de error",
                  "elegido": null,
                  "en": "Style",
                  "es": "Estilo",
                  "id": "estilo",
                  "prefijo": "Estilo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "encabezado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Estilo",
                  "elegido": null,
                  "en": "Title",
                  "es": "Título",
                  "id": "titulo",
                  "prefijo": "Título:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Título",
                  "elegido": null,
                  "en": "Error message",
                  "es": "Mensaje de error",
                  "id": "mensaje-de-error",
                  "prefijo": "Mensaje de error:",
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
                    "Borrar todos",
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
                        "value": "A la derecha hay dos cuadritos con una marca, ☑. Deja los dos así: Celda con lista desplegable (In-cell dropdown) hace que cada celda muestre sus opciones, y Omitir blancos (Ignore blank) deja que quede vacía. Pulsa Aceptar (OK)."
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
                        "value": "Haz clic en G8, el estado del pedido 107. A su derecha aparece un botón ▾. Los que están en los encabezados son otros, los de filtrar:"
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
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Las columnas status, el estado, y channel, el canal de venta, de la hoja SalesCopy. G8, seleccionada, dice pending y lleva a su derecha el botón de su lista.",
              "hoja": {
                "columns": [
                  "G",
                  "H"
                ],
                "inmovilizadas": 0,
                "lista": "G8",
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
                        "selected": false,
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
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "G8",
                        "selected": true,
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
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "G8",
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
                  "valor": "G8"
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
                  "valor": "pending"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa ▾."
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
        "id": "analisis-de-datos/excel/validacion-de-datos/definicion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-lista-en-celda",
                "nombre": "Excel · celda con su lista abierta",
                "plantilla": "\"celda\" \"lista\""
              },
              "descripcion": "La celda G8 dice pending. Debajo está abierta su lista, resaltada, con tres opciones, completed, cancelled y pending.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "celda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la cuadrícula, con el botón ▾ a su derecha",
                  "elegido": null,
                  "en": "Cell",
                  "es": "Celda",
                  "id": "celda",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "pending ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la celda, al pulsar ▾",
                  "elegido": null,
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "completed",
                    "cancelled",
                    "pending"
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
                "value": "La lista ofrece los tres estados, en el orden en que los escribiste. Un clic en uno lo escribe en la celda. Con Esc, la cierras sin cambiar nada. El mismo botón sale en cualquiera de las ocho celdas cuando haces clic en ella."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "También puedes teclear el estado. Si no es uno de los tres, Excel muestra un aviso y no lo acepta. Pulsa Cancelar (Cancel) y la celda vuelve a decir lo que decía."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Déjalo así para la pregunta siguiente. Cuando acabes, comprueba que G8 dice pending y quita la regla: selecciona G2:G9, abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar. Los estados se quedan como están."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Restringir estado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy quieres que la columna channel, el canal de venta, solo acepte los dos que ya usa: Online, por internet, y Store, en la tienda. ¿Qué seleccionas, qué eliges en Permitir y qué escribes en Origen? Después alguien escribe tienda. ¿Entra?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "validacion-de-datos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dar la hoja por limpia porque tiene la regla. Según la ayuda de Excel, no hay aviso para los valores que ya estaban, ni para los que se copian o se arrastran desde otra celda. Si alguien copia complete y lo pega en G8, entra. Además, al pegar llega también la regla de la celda copiada; si no tenía ninguna, G8 se queda sin la suya."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para encontrar los que ya estaban mal, abre la flecha que está al lado del botón Validación de datos y elige la opción de rodear con un círculo los datos no válidos (Circle Invalid Data)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/validacion-de-datos/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la puerta de un cine miran cada entrada: si es válida, pasas; si no, te quedas fuera. La regla hace lo mismo con cada valor, justo cuando lo escribes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La regla solo admite completed, cancelled y pending. Entran completed y pending, que están en la lista. No entra complete, resaltado, porque no está.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "¿en la lista?",
                  "resaltada": false
                },
                {
                  "nombre": "entra",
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
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "complete"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pending"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "¿es uno de los tres estados?"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los tres estados son completado, cancelado y pendiente."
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
            "value": "A poner una regla en unas celdas para que solo acepten los valores que tú decides."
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
            "value": "Varias personas apuntan pedidos en la misma hoja. Una escribe completed, completado en inglés, y otra escribe complete, sin la d final. Para Excel son dos estados distintos, y al contar los completados faltan pedidos. Es más fácil impedir el error que buscarlo después."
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
            "value": "Pon la regla antes de que otras personas empiecen a escribir en la hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si los valores posibles son pocos, ofrece una lista: elegir es más rápido que teclear."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/more-on-data-validation",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La palabra pendiente significa lo mismo que pending, pero no está en la lista. Excel muestra el aviso y no la acepta. La palabra cancelled sí está, así que entra igual que si la eligieras con un clic."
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
            "value": "Seleccionas H2:H9. En Permitir eliges Lista y en Origen escribes "
          },
          {
            "type": "inlineCode",
            "value": "Online,Store"
          },
          {
            "type": "text",
            "value": ". La palabra tienda no entra: significa lo mismo que Store, pero la regla compara lo escrito, no lo que quiere decir."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "validación de datos",
      "Validación de datos"
    ],
    "titulo": "Validación de datos"
  },
  "analisis-de-datos/excel/validacion-de-datos/listas-desde-rangos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Products cambias A4, que dice P3, por P9 (después lo desharás con Ctrl+Z). No tocas la regla. ¿Qué ofrece ahora la lista de A1661?"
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
                "value": "lista desde un rango"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es una validación que lee sus opciones de unas celdas. En Origen (Source) escribes el signo = y después el rango, como "
          },
          {
            "type": "inlineCode",
            "value": "=Products!$A$2:$A$4"
          },
          {
            "type": "text",
            "value": ", o su nombre, que es más corto. Según la ayuda de Excel, si esas celdas forman parte de una tabla, como tProducts, las opciones se actualizan solas cuando agregas o quitas elementos."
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
                        "value": "En Products, selecciona A2:A4, los códigos de los tres productos (product_id), sin el encabezado."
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
                        "value": "Haz clic en el cuadro de nombres, a la izquierda de la barra de fórmulas. Escribe ProductosID y pulsa Entrar:"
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
              "descripcion": "Excel en la hoja Products con A2:A4 seleccionadas, los códigos P1, P2 y P3. En el cuadro de nombres, resaltado, está escrito ProductosID.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Products",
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
                        "tabla": "encabezado",
                        "value": "product_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "product_name"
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
                        "tabla": "banda",
                        "value": "P1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Mouse"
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
                        "selected": true,
                        "tabla": "fila",
                        "value": "P2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Monitor"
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
                        "selected": true,
                        "tabla": "banda",
                        "value": "P3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Cable"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "A2:A4",
                "tabla": "A1:D4"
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
                  "valor": "ProductosID"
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Products",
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
                        "value": "En Scratch, haz clic en A1661. En la pestaña Datos (Data) de la cinta, pulsa Validación de datos (Data Validation)."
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
                        "value": "En Permitir (Allow) elige Lista (List). En Origen escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=ProductosID"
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
              "start": 3
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-validacion-de-datos",
                "nombre": "Excel · Validación de datos",
                "plantilla": "\"titulo\" \"pestanas\" \"permitir\" \"casillas\" \"datos\" \"minimo\" \"maximo\" \"inicial\" \"final\" \"origen\" \"formula\" \"estilo\" \"encabezado\" \"mensaje\" \"botones\""
              },
              "descripcion": "El cuadro Validación de datos en la pestaña Configuración. Permitir dice Lista y Origen, resaltado, dice =ProductosID. El botón Aceptar está elegido.",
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
                  "valor": "Validación de datos"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Configuración",
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Configuración",
                    "Mensaje de entrada",
                    "Mensaje de error"
                  ]
                },
                {
                  "activa": null,
                  "area": "permitir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en Configuración",
                  "elegido": null,
                  "en": "Allow",
                  "es": "Permitir",
                  "id": "permitir",
                  "prefijo": "Permitir:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Lista"
                },
                {
                  "activa": null,
                  "area": "casillas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Permitir",
                  "elegido": null,
                  "en": "Check boxes",
                  "es": "Casillas",
                  "id": "casillas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "☑ Omitir blancos",
                    "☑ Celda con lista desplegable"
                  ]
                },
                {
                  "activa": null,
                  "area": "datos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir",
                  "elegido": null,
                  "en": "Data",
                  "es": "Datos",
                  "id": "datos",
                  "prefijo": "Datos:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "minimo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos",
                  "elegido": null,
                  "en": "Minimum",
                  "es": "Mínimo",
                  "id": "minimo",
                  "prefijo": "Mínimo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "maximo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Mínimo",
                  "elegido": null,
                  "en": "Maximum",
                  "es": "Máximo",
                  "id": "maximo",
                  "prefijo": "Máximo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "inicial",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos, si permites fechas",
                  "elegido": null,
                  "en": "Start date",
                  "es": "Fecha inicial",
                  "id": "fecha-inicial",
                  "prefijo": "Fecha inicial:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "final",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Fecha inicial",
                  "elegido": null,
                  "en": "End date",
                  "es": "Fecha final",
                  "id": "fecha-final",
                  "prefijo": "Fecha final:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "origen",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si permites una lista",
                  "elegido": null,
                  "en": "Source",
                  "es": "Origen",
                  "id": "origen",
                  "prefijo": "Origen:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=ProductosID"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si la regla es personalizada",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estilo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda en Mensaje de error",
                  "elegido": null,
                  "en": "Style",
                  "es": "Estilo",
                  "id": "estilo",
                  "prefijo": "Estilo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "encabezado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Estilo",
                  "elegido": null,
                  "en": "Title",
                  "es": "Título",
                  "id": "titulo",
                  "prefijo": "Título:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Título",
                  "elegido": null,
                  "en": "Error message",
                  "es": "Mensaje de error",
                  "id": "mensaje-de-error",
                  "prefijo": "Mensaje de error:",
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
                    "Borrar todos",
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
                "value": "El signo = le dice a Excel que busque ese nombre. Sin él, la lista tendría una sola opción, la palabra ProductosID."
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
                        "value": "Pulsa Aceptar (OK) y después el botón ▾ de A1661."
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
        "id": "analisis-de-datos/excel/validacion-de-datos/listas-desde-rangos/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-lista-en-celda",
                "nombre": "Excel · celda con su lista abierta",
                "plantilla": "\"celda\" \"lista\""
              },
              "descripcion": "La celda A1661 está vacía. Debajo está abierta su lista, resaltada, con las opciones P1, P2 y P3. El puntero señala P2, lista para elegirla.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "celda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la cuadrícula, con el botón ▾ a su derecha",
                  "elegido": null,
                  "en": "Cell",
                  "es": "Celda",
                  "id": "celda",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la celda, al pulsar ▾",
                  "elegido": "P2",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "P1",
                    "P2",
                    "P3"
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
                "value": "La lista ofrece P1, P2 y P3, los valores de A2:A4. Elige P2 y quedará escrito en A1661."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El mes que viene, cuando escribas un producto nuevo justo debajo de P3, la tabla tProducts crecerá y la lista lo ofrecerá también."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Déjalo así para la pregunta siguiente. Cuando acabes, borra lo escrito en A1661 (con la tecla Supr), abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar. El nombre ProductosID puede quedarse."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Elegir producto"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En A1665 de Scratch quieres elegir un cliente por su código. Los códigos están en la hoja Customers:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna A de la hoja Customers. A1 tiene el encabezado customer_id, y de A2 a A6 están los códigos C1, C2, C3, C4 y C5.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "valor",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A1"
                  },
                  {
                    "resaltada": false,
                    "valor": "customer_id"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A2"
                  },
                  {
                    "resaltada": false,
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A3"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A4"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A5"
                  },
                  {
                    "resaltada": false,
                    "valor": "C4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A6"
                  },
                  {
                    "resaltada": false,
                    "valor": "C5"
                  }
                ]
              ],
              "nombre": "columna A de Customers"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Ponle tú un nombre al rango. ¿Qué celdas seleccionas, qué escribes en Origen y cuántas opciones salen?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "lista-desde-un-rango",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Incluir el encabezado. Si ProductosID abarca A1:A4, product_id sale como una opción más y cualquiera puede elegirlo. Empieza en la primera fila de datos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/validacion-de-datos/listas-desde-rangos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un restaurante, los camareros leen el menú del día en una pizarra. Cuando cambia un plato, se corrige la pizarra y no hay que avisar a cada camarero. Aquí la pizarra son unas celdas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las celdas A2:A4 de la hoja Products reciben el nombre ProductosID, y ese nombre da las opciones de la lista, P1, P2 y P3.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Products!A2:A4"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Products!A2:A4",
                  "hasta": "ProductosID",
                  "rotulo": "se llaman"
                }
              ],
              "nodos": [
                {
                  "rotulo": "ProductosID"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "ProductosID",
                  "hasta": "P1, P2 y P3",
                  "rotulo": "da las opciones"
                }
              ],
              "nodos": [
                {
                  "rotulo": "P1, P2 y P3"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Products!A2:A4 → ProductosID: se llaman",
            "ProductosID → P1, P2 y P3: da las opciones"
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
            "value": "Cambiar las celdas de origen no corrige lo que ya se eligió. Si A1661 dijera P3 y el código pasara a P9, la celda seguiría con P3, y Excel no avisa."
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
            "value": "A tomar las opciones de una lista de unas celdas, en lugar de escribirlas dentro de la regla."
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
            "value": "Hoy vendes tres productos y el mes que viene serán más. Si escribes sus códigos dentro de la regla, tendrás que abrirla y corregirla cada vez. Si la regla los lee de la hoja Products, basta con tener esa hoja al día."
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
            "value": "Guarda las opciones en un solo sitio y corrígelas ahí."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si con el tiempo van a ser más, ponlas en una tabla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/create-a-drop-down-list",
    "requiere": [
      "analisis-de-datos/excel/validacion-de-datos/definicion",
      "analisis-de-datos/excel/referencias/rangos-con-nombre"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ofrece P1, P2 y P9. La regla no guarda los códigos, solo de qué celdas leerlos."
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
            "value": "Seleccionas A2:A6 de Customers y les pones un nombre, por ejemplo ClientesID. Con A1665 seleccionada, completas así el cuadro:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-validacion-de-datos",
            "nombre": "Excel · Validación de datos",
            "plantilla": "\"titulo\" \"pestanas\" \"permitir\" \"casillas\" \"datos\" \"minimo\" \"maximo\" \"inicial\" \"final\" \"origen\" \"formula\" \"estilo\" \"encabezado\" \"mensaje\" \"botones\""
          },
          "descripcion": "El cuadro Validación de datos. Permitir dice Lista y Origen, resaltado, dice =ClientesID. El botón Aceptar está elegido.",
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
              "valor": "Validación de datos"
            },
            {
              "activa": null,
              "area": "pestanas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": "Configuración",
              "en": "Dialog tabs",
              "es": "Pestañas del cuadro",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Configuración",
                "Mensaje de entrada",
                "Mensaje de error"
              ]
            },
            {
              "activa": null,
              "area": "permitir",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba en Configuración",
              "elegido": null,
              "en": "Allow",
              "es": "Permitir",
              "id": "permitir",
              "prefijo": "Permitir:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Lista"
            },
            {
              "activa": null,
              "area": "casillas",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de Permitir",
              "elegido": null,
              "en": "Check boxes",
              "es": "Casillas",
              "id": "casillas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "☑ Omitir blancos",
                "☑ Celda con lista desplegable"
              ]
            },
            {
              "activa": null,
              "area": "datos",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Permitir",
              "elegido": null,
              "en": "Data",
              "es": "Datos",
              "id": "datos",
              "prefijo": "Datos:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "minimo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Datos",
              "elegido": null,
              "en": "Minimum",
              "es": "Mínimo",
              "id": "minimo",
              "prefijo": "Mínimo:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "maximo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Mínimo",
              "elegido": null,
              "en": "Maximum",
              "es": "Máximo",
              "id": "maximo",
              "prefijo": "Máximo:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "inicial",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Datos, si permites fechas",
              "elegido": null,
              "en": "Start date",
              "es": "Fecha inicial",
              "id": "fecha-inicial",
              "prefijo": "Fecha inicial:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "final",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Fecha inicial",
              "elegido": null,
              "en": "End date",
              "es": "Fecha final",
              "id": "fecha-final",
              "prefijo": "Fecha final:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "origen",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Permitir, si permites una lista",
              "elegido": null,
              "en": "Source",
              "es": "Origen",
              "id": "origen",
              "prefijo": "Origen:",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=ClientesID"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Permitir, si la regla es personalizada",
              "elegido": null,
              "en": "Formula",
              "es": "Fórmula",
              "id": "formula",
              "prefijo": "Fórmula:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "estilo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda en Mensaje de error",
              "elegido": null,
              "en": "Style",
              "es": "Estilo",
              "id": "estilo",
              "prefijo": "Estilo:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "encabezado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de Estilo",
              "elegido": null,
              "en": "Title",
              "es": "Título",
              "id": "titulo",
              "prefijo": "Título:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Título",
              "elegido": null,
              "en": "Error message",
              "es": "Mensaje de error",
              "id": "mensaje-de-error",
              "prefijo": "Mensaje de error:",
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
                "Borrar todos",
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
            "value": "Salen cinco opciones, de C1 a C5. El encabezado quedó fuera."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "lista desde un rango",
      "listas desde rangos"
    ],
    "titulo": "Listas desde rangos"
  },
  "analisis-de-datos/excel/validacion-de-datos/restricciones-numericas-y-fechas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribes 100 en E3. Después lo intentas con dos y medio. ¿Cuál entra?"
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
                "value": "validación con límites"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " compara lo que escribes con uno o dos valores. En Permitir (Allow) eliges qué clase de dato quieres, como Número entero (Whole number), Decimal o Fecha (Date):"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres opciones de Permitir. Número entero acepta 3, pero no 2.5. Decimal acepta 3 y también 2.5. Fecha acepta un día, como 2026-02-05.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "opción",
                  "resaltada": false
                },
                {
                  "nombre": "acepta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Número entero"
                  },
                  {
                    "resaltada": false,
                    "valor": "3, pero no 2.5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Decimal"
                  },
                  {
                    "resaltada": false,
                    "valor": "3 y también 2.5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Fecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "2026-02-05"
                  }
                ]
              ],
              "nombre": "algunas opciones de Permitir"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En Datos (Data), un campo del mismo cuadro, eliges la comparación, como entre (between) o mayor que (greater than). Con «entre» hay dos límites, y los dos también valen. Para números se llaman Mínimo (Minimum) y Máximo (Maximum); para fechas, Fecha inicial (Start date) y Fecha final (End date)."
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
                        "value": "En SalesCopy, la copia de Sales, selecciona E2:E9, las cantidades (quantity)."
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
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Validación de datos (Data Validation)."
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
                        "value": "En Permitir elige Número entero. El campo Datos ya dice «entre»; no lo cambies. En Mínimo escribe 1 y en Máximo, 100:"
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
                "id": "excel-validacion-de-datos",
                "nombre": "Excel · Validación de datos",
                "plantilla": "\"titulo\" \"pestanas\" \"permitir\" \"casillas\" \"datos\" \"minimo\" \"maximo\" \"inicial\" \"final\" \"origen\" \"formula\" \"estilo\" \"encabezado\" \"mensaje\" \"botones\""
              },
              "descripcion": "El cuadro Validación de datos en la pestaña Configuración. Están resaltados Permitir, que dice Número entero; Datos, que dice entre; Mínimo, 1; y Máximo, 100.",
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
                  "valor": "Validación de datos"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Configuración",
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Configuración",
                    "Mensaje de entrada",
                    "Mensaje de error"
                  ]
                },
                {
                  "activa": null,
                  "area": "permitir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en Configuración",
                  "elegido": null,
                  "en": "Allow",
                  "es": "Permitir",
                  "id": "permitir",
                  "prefijo": "Permitir:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Número entero"
                },
                {
                  "activa": null,
                  "area": "casillas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Permitir",
                  "elegido": null,
                  "en": "Check boxes",
                  "es": "Casillas",
                  "id": "casillas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☑ Omitir blancos"
                },
                {
                  "activa": null,
                  "area": "datos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir",
                  "elegido": null,
                  "en": "Data",
                  "es": "Datos",
                  "id": "datos",
                  "prefijo": "Datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "entre"
                },
                {
                  "activa": null,
                  "area": "minimo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos",
                  "elegido": null,
                  "en": "Minimum",
                  "es": "Mínimo",
                  "id": "minimo",
                  "prefijo": "Mínimo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "1"
                },
                {
                  "activa": null,
                  "area": "maximo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Mínimo",
                  "elegido": null,
                  "en": "Maximum",
                  "es": "Máximo",
                  "id": "maximo",
                  "prefijo": "Máximo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "100"
                },
                {
                  "activa": null,
                  "area": "inicial",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos, si permites fechas",
                  "elegido": null,
                  "en": "Start date",
                  "es": "Fecha inicial",
                  "id": "fecha-inicial",
                  "prefijo": "Fecha inicial:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "final",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Fecha inicial",
                  "elegido": null,
                  "en": "End date",
                  "es": "Fecha final",
                  "id": "fecha-final",
                  "prefijo": "Fecha final:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "origen",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si permites una lista",
                  "elegido": null,
                  "en": "Source",
                  "es": "Origen",
                  "id": "origen",
                  "prefijo": "Origen:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si la regla es personalizada",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estilo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda en Mensaje de error",
                  "elegido": null,
                  "en": "Style",
                  "es": "Estilo",
                  "id": "estilo",
                  "prefijo": "Estilo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "encabezado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Estilo",
                  "elegido": null,
                  "en": "Title",
                  "es": "Título",
                  "id": "titulo",
                  "prefijo": "Título:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Título",
                  "elegido": null,
                  "en": "Error message",
                  "es": "Mensaje de error",
                  "id": "mensaje-de-error",
                  "prefijo": "Mensaje de error:",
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
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Borrar todos",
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
                        "value": "No cierres el cuadro. Haz clic en su pestaña Mensaje de error (Error Alert), donde preparas el aviso para quien se equivoque. En Estilo (Style) deja Detener (Stop). Como título (Title) escribe «Cantidad no válida» y debajo, en Mensaje de error (Error message), «Escribe un entero de 1 a 100.»:"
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
                "id": "excel-validacion-de-datos",
                "nombre": "Excel · Validación de datos",
                "plantilla": "\"titulo\" \"pestanas\" \"permitir\" \"casillas\" \"datos\" \"minimo\" \"maximo\" \"inicial\" \"final\" \"origen\" \"formula\" \"estilo\" \"encabezado\" \"mensaje\" \"botones\""
              },
              "descripcion": "El mismo cuadro en la pestaña Mensaje de error. Estilo, resaltado, dice Detener. El título es Cantidad no válida y el mensaje, resaltado, Escribe un entero de 1 a 100. El botón Aceptar está elegido.",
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
                  "valor": "Validación de datos"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Mensaje de error",
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Configuración",
                    "Mensaje de entrada",
                    "Mensaje de error"
                  ]
                },
                {
                  "activa": null,
                  "area": "permitir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en Configuración",
                  "elegido": null,
                  "en": "Allow",
                  "es": "Permitir",
                  "id": "permitir",
                  "prefijo": "Permitir:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "casillas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Permitir",
                  "elegido": null,
                  "en": "Check boxes",
                  "es": "Casillas",
                  "id": "casillas",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "datos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir",
                  "elegido": null,
                  "en": "Data",
                  "es": "Datos",
                  "id": "datos",
                  "prefijo": "Datos:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "minimo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos",
                  "elegido": null,
                  "en": "Minimum",
                  "es": "Mínimo",
                  "id": "minimo",
                  "prefijo": "Mínimo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "maximo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Mínimo",
                  "elegido": null,
                  "en": "Maximum",
                  "es": "Máximo",
                  "id": "maximo",
                  "prefijo": "Máximo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "inicial",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos, si permites fechas",
                  "elegido": null,
                  "en": "Start date",
                  "es": "Fecha inicial",
                  "id": "fecha-inicial",
                  "prefijo": "Fecha inicial:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "final",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Fecha inicial",
                  "elegido": null,
                  "en": "End date",
                  "es": "Fecha final",
                  "id": "fecha-final",
                  "prefijo": "Fecha final:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "origen",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si permites una lista",
                  "elegido": null,
                  "en": "Source",
                  "es": "Origen",
                  "id": "origen",
                  "prefijo": "Origen:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si la regla es personalizada",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estilo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda en Mensaje de error",
                  "elegido": null,
                  "en": "Style",
                  "es": "Estilo",
                  "id": "estilo",
                  "prefijo": "Estilo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Detener"
                },
                {
                  "activa": null,
                  "area": "encabezado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Estilo",
                  "elegido": null,
                  "en": "Title",
                  "es": "Título",
                  "id": "titulo",
                  "prefijo": "Título:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Cantidad no válida"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Título",
                  "elegido": null,
                  "en": "Error message",
                  "es": "Mensaje de error",
                  "id": "mensaje-de-error",
                  "prefijo": "Mensaje de error:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Escribe un entero de 1 a 100."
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
                    "Borrar todos",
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
                        "value": "Pulsa Aceptar (OK). En E3, que tiene un 1, escribe -1 y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/validacion-de-datos/restricciones-numericas-y-fechas/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-aviso-de-validacion",
                "nombre": "Excel · aviso de un valor no permitido",
                "plantilla": "\"titulo\" \"mensaje\" \"botones\""
              },
              "descripcion": "Un aviso con el título Cantidad no válida y, resaltado, el mensaje Escribe un entero de 1 a 100. Abajo están los botones Reintentar, Cancelar y Ayuda.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del aviso",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Cantidad no válida"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del aviso",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Escribe un entero de 1 a 100."
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del aviso",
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
                    "Reintentar",
                    "Cancelar",
                    "Ayuda"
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
                "value": "El -1 no entra. Con Reintentar (Retry) vuelves a escribir en la celda. Con Cancelar (Cancel), E3 recupera su 1:"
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
              "descripcion": "Las columnas product_id y quantity de la hoja SalesCopy. Las cantidades van de 1 a 4. E3, seleccionada, sigue con 1.",
              "hoja": {
                "columns": [
                  "D",
                  "E"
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
                        "selected": false,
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": true,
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
                "selection": "E3",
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
                  "valor": "E3"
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
                  "valor": "1"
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
                "value": "Déjalo así para la pregunta siguiente. Cuando acabes, escribe 1 en E3. Después selecciona E2:E9, abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Limitar cantidad"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy, la fecha de cada pedido (order_date) está en B2:B9, escrita como 2026-01-05. Solo quieres fechas de 2026. ¿Qué eliges en Permitir y en Datos, y qué escribes en Fecha inicial y en Fecha final? ¿Entra el 31 de diciembre de 2025?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "validacion-con-limites",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambiar el Estilo y creer que el valor se bloquea igual. Según la ayuda de Excel, solo uno de los tres lo impide:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los tres estilos avisan. Solo Detener, resaltado, bloquea el valor. Advertencia e Información dejan aceptarlo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "estilo",
                  "resaltada": false
                },
                {
                  "nombre": "avisa",
                  "resaltada": false
                },
                {
                  "nombre": "bloquea",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Detener"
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
                    "valor": "Advertencia"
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
                    "valor": "Información"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "qué hace cada estilo"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Advertencia (Warning) pregunta si quieres seguir e Información (Information) solo informa. En los dos casos el valor puede quedarse."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/validacion-de-datos/restricciones-numericas-y-fechas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En algunas atracciones de feria solo subes si mides entre dos marcas de la pared. Medir justo lo que dice una marca también vale. Una regla de 1 a 100 unidades funciona igual:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La regla acepta enteros entre 1 y 100. No entra -1, menor que 1. Entra 1, justo el mínimo. Entra 20, entre los dos. No entra 200, mayor que 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "qué mira",
                  "resaltada": false
                },
                {
                  "nombre": "entra",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "-1"
                  },
                  {
                    "resaltada": false,
                    "valor": "menor que 1"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "justo el mínimo"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "20"
                  },
                  {
                    "resaltada": false,
                    "valor": "entre los dos"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "mayor que 100"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "enteros entre 1 y 100"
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
            "value": "A aceptar solo los números o las fechas que están entre dos límites."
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
            "value": "Alguien apunta un pedido de -1 ratones, o teclea 200 en lugar de 20. Tu tienda nunca vende más de 100 unidades en un pedido. Si la celda conoce esos límites, puede rechazar los dos errores mientras se teclean."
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
            "value": "Piensa en el valor más pequeño y el más grande que tienen sentido, y ponlos en la regla."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un mensaje que dice qué escribir evita otro intento fallido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/apply-data-validation-to-cells",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
      "analisis-de-datos/excel/validacion-de-datos/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Entra 100, porque el máximo también vale. Dos y medio no entra: está entre 1 y 100, pero la regla pide un número entero."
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
            "columnas": "minmax(0, 1fr)",
            "id": "excel-validacion-de-datos",
            "nombre": "Excel · Validación de datos",
            "plantilla": "\"titulo\" \"pestanas\" \"permitir\" \"casillas\" \"datos\" \"minimo\" \"maximo\" \"inicial\" \"final\" \"origen\" \"formula\" \"estilo\" \"encabezado\" \"mensaje\" \"botones\""
          },
          "descripcion": "El cuadro Validación de datos. Permitir dice Fecha y Datos, entre. La fecha inicial es 2026-01-01 y la final, 2026-12-31. El botón Aceptar está elegido.",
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
              "valor": "Validación de datos"
            },
            {
              "activa": null,
              "area": "pestanas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": "Configuración",
              "en": "Dialog tabs",
              "es": "Pestañas del cuadro",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Configuración",
                "Mensaje de entrada",
                "Mensaje de error"
              ]
            },
            {
              "activa": null,
              "area": "permitir",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba en Configuración",
              "elegido": null,
              "en": "Allow",
              "es": "Permitir",
              "id": "permitir",
              "prefijo": "Permitir:",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Fecha"
            },
            {
              "activa": null,
              "area": "casillas",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de Permitir",
              "elegido": null,
              "en": "Check boxes",
              "es": "Casillas",
              "id": "casillas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "☑ Omitir blancos"
            },
            {
              "activa": null,
              "area": "datos",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Permitir",
              "elegido": null,
              "en": "Data",
              "es": "Datos",
              "id": "datos",
              "prefijo": "Datos:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "entre"
            },
            {
              "activa": null,
              "area": "minimo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Datos",
              "elegido": null,
              "en": "Minimum",
              "es": "Mínimo",
              "id": "minimo",
              "prefijo": "Mínimo:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "maximo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Mínimo",
              "elegido": null,
              "en": "Maximum",
              "es": "Máximo",
              "id": "maximo",
              "prefijo": "Máximo:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "inicial",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Datos, si permites fechas",
              "elegido": null,
              "en": "Start date",
              "es": "Fecha inicial",
              "id": "fecha-inicial",
              "prefijo": "Fecha inicial:",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "2026-01-01"
            },
            {
              "activa": null,
              "area": "final",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Fecha inicial",
              "elegido": null,
              "en": "End date",
              "es": "Fecha final",
              "id": "fecha-final",
              "prefijo": "Fecha final:",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "2026-12-31"
            },
            {
              "activa": null,
              "area": "origen",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Permitir, si permites una lista",
              "elegido": null,
              "en": "Source",
              "es": "Origen",
              "id": "origen",
              "prefijo": "Origen:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Permitir, si la regla es personalizada",
              "elegido": null,
              "en": "Formula",
              "es": "Fórmula",
              "id": "formula",
              "prefijo": "Fórmula:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "estilo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda en Mensaje de error",
              "elegido": null,
              "en": "Style",
              "es": "Estilo",
              "id": "estilo",
              "prefijo": "Estilo:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "encabezado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de Estilo",
              "elegido": null,
              "en": "Title",
              "es": "Título",
              "id": "titulo",
              "prefijo": "Título:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "mensaje",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Título",
              "elegido": null,
              "en": "Error message",
              "es": "Mensaje de error",
              "id": "mensaje-de-error",
              "prefijo": "Mensaje de error:",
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
                "Borrar todos",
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
            "value": "En Permitir, Fecha; en Datos, entre. Los límites son el primer y el último día de 2026. Si tu Excel no reconoce esas fechas, escríbelas con DATE (FECHA): "
          },
          {
            "type": "inlineCode",
            "value": "=DATE(2026,1,1)"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "=DATE(2026,12,31)"
          },
          {
            "type": "text",
            "value": ". El 31 de diciembre de 2025 no entra: es un día anterior a la fecha inicial."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "validación con límites"
    ],
    "titulo": "Restricciones numéricas y fechas"
  },
  "analisis-de-datos/excel/validacion-de-datos/validacion-personalizada": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambias A5, que dice 104. Primero pruebas 108 y después 109. ¿Cuántas veces cuenta la regla cada número, y cuál entra?"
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
                "value": "validación personalizada"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " usa una fórmula como regla. Si la fórmula da TRUE (VERDADERO), el valor entra. Si da FALSE (FALSO), no. La escribes para la primera celda que seleccionas y Excel la adapta a las demás, como cuando copias una fórmula."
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
                        "value": "En SalesCopy, la copia de Sales, haz clic en A2 y arrastra hasta A9: son los números de pedido (order_id). Empieza por A2, porque la fórmula se escribe para ella."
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
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Validación de datos (Data Validation)."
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
                        "value": "En Permitir (Allow) elige Personalizada (Custom). En Fórmula (Formula) escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=COUNTIF($A$2:$A$9,A2)=1"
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
                "id": "excel-validacion-de-datos",
                "nombre": "Excel · Validación de datos",
                "plantilla": "\"titulo\" \"pestanas\" \"permitir\" \"casillas\" \"datos\" \"minimo\" \"maximo\" \"inicial\" \"final\" \"origen\" \"formula\" \"estilo\" \"encabezado\" \"mensaje\" \"botones\""
              },
              "descripcion": "El cuadro Validación de datos en la pestaña Configuración. Permitir, resaltado, dice Personalizada. Fórmula, también resaltada, dice =COUNTIF($A$2:$A$9,A2)=1. El botón Aceptar está elegido.",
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
                  "valor": "Validación de datos"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Configuración",
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Configuración",
                    "Mensaje de entrada",
                    "Mensaje de error"
                  ]
                },
                {
                  "activa": null,
                  "area": "permitir",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba en Configuración",
                  "elegido": null,
                  "en": "Allow",
                  "es": "Permitir",
                  "id": "permitir",
                  "prefijo": "Permitir:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Personalizada"
                },
                {
                  "activa": null,
                  "area": "casillas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Permitir",
                  "elegido": null,
                  "en": "Check boxes",
                  "es": "Casillas",
                  "id": "casillas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☑ Omitir blancos"
                },
                {
                  "activa": null,
                  "area": "datos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir",
                  "elegido": null,
                  "en": "Data",
                  "es": "Datos",
                  "id": "datos",
                  "prefijo": "Datos:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "minimo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos",
                  "elegido": null,
                  "en": "Minimum",
                  "es": "Mínimo",
                  "id": "minimo",
                  "prefijo": "Mínimo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "maximo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Mínimo",
                  "elegido": null,
                  "en": "Maximum",
                  "es": "Máximo",
                  "id": "maximo",
                  "prefijo": "Máximo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "inicial",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Datos, si permites fechas",
                  "elegido": null,
                  "en": "Start date",
                  "es": "Fecha inicial",
                  "id": "fecha-inicial",
                  "prefijo": "Fecha inicial:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "final",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Fecha inicial",
                  "elegido": null,
                  "en": "End date",
                  "es": "Fecha final",
                  "id": "fecha-final",
                  "prefijo": "Fecha final:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "origen",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si permites una lista",
                  "elegido": null,
                  "en": "Source",
                  "es": "Origen",
                  "id": "origen",
                  "prefijo": "Origen:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Permitir, si la regla es personalizada",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=COUNTIF($A$2:$A$9,A2)=1"
                },
                {
                  "activa": null,
                  "area": "estilo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda en Mensaje de error",
                  "elegido": null,
                  "en": "Style",
                  "es": "Estilo",
                  "id": "estilo",
                  "prefijo": "Estilo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "encabezado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Estilo",
                  "elegido": null,
                  "en": "Title",
                  "es": "Título",
                  "id": "titulo",
                  "prefijo": "Título:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Título",
                  "elegido": null,
                  "en": "Error message",
                  "es": "Mensaje de error",
                  "id": "mensaje-de-error",
                  "prefijo": "Mensaje de error:",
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
                    "Borrar todos",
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
                "value": "COUNTIF, que en un Excel en español es CONTAR.SI, cuenta cuántas veces está el valor de A2 en A2:A9. El =1 del final pregunta si está una sola vez. Los $ dejan fijo el rango. A2 no los lleva, así que cambia en cada fila:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "La regla de tres celdas. En A2, A3 y A9 el rango es siempre $A$2:$A$9. Lo que cambia es la celda que se cuenta, A2, A3 o A9.",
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
                        "valor": "=COUNTIF($A$2:$A$9,A2)=1"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A3"
                      },
                      {
                        "resaltada": false,
                        "valor": "=COUNTIF($A$2:$A$9,A3)=1"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A9"
                      },
                      {
                        "resaltada": false,
                        "valor": "=COUNTIF($A$2:$A$9,A9)=1"
                      }
                    ]
                  ],
                  "nombre": "la regla de cada celda"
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
                        "value": "Pulsa Aceptar (OK). En A3, que dice 102, escribe 101 y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/validacion-de-datos/validacion-personalizada/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Excel muestra un aviso y no acepta el 101. Pulsa Cancelar (Cancel) y A3 vuelve a decir 102:"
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
              "descripcion": "Las columnas order_id y order_date de la hoja SalesCopy. Los ocho pedidos van del 101 al 108, sin repetir. A3, seleccionada, sigue con 102.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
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
                        "ref": "A1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "order_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "order_date"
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
                        "tabla": "banda",
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "2026-01-05"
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
                        "selected": true,
                        "tabla": "fila",
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "2026-01-10"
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
                        "tabla": "banda",
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "2026-01-20"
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
                        "tabla": "fila",
                        "value": "104"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "2026-02-02"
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
                        "tabla": "banda",
                        "value": "105"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "2026-02-05"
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
                        "tabla": "fila",
                        "value": "106"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "2026-02-05"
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
                        "tabla": "banda",
                        "value": "107"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "2026-02-10"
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
                        "tabla": "fila",
                        "value": "108"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "2026-02-15"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "A3",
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
                  "valor": "A3"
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
                  "valor": "102"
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
                "value": "Con 101 en A3 habría dos: el nuevo y el de A2. La regla de A3 da FALSE."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Déjalo así para la pregunta siguiente. Cuando acabes, escribe 104 en A5. Después selecciona A2:A9, abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Evitar un número repetido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En B1681:B1684 de Scratch vas a apuntar códigos de cliente. Todos empiezan por C, como C1. Escribe la fórmula de la regla para B1681. Te sirve LEFT (IZQUIERDA), y la letra con la que comparas va entre comillas. ¿Entra el código C7? ¿Y P2, que es de un producto? ¿Qué fórmula usa Excel en B1683?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "validacion-personalizada",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el rango sin $: "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTIF(A2:A9,A2)=1"
          },
          {
            "type": "text",
            "value": ". En A3 la regla pasa a contar en A3:A10, donde ya no está A2. El 101 repetido parece único y entra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/validacion-de-datos/validacion-personalizada",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una carrera, cada corredor lleva un número en la camiseta, y antes de dar uno miras que nadie lo tenga ya. La regla hace algo parecido: cuenta cuántas veces está el número en la columna, incluido el que acabas de escribir. Si está una sola vez, nadie más lo tiene:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cambias el pedido 102 por otro número. Si escribes 109, está una sola vez en la columna y entra. Si escribes 101, está dos veces, porque ya había un 101, y no entra. Esta fila está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "veces que está",
                  "resaltada": false
                },
                {
                  "nombre": "entra",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "109"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "101"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "cambias el 102 por otro número"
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
            "value": "A escribir tu propia regla con una fórmula."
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
            "value": "Cada pedido necesita un número propio. Si dos llevan el 101 y un cliente pregunta por él, no sabrás de cuál habla. Ninguna opción ya preparada dice «que no se repita», pero puedes escribir esa regla tú."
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
            "value": "Escribe la regla como una pregunta de sí o no."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de fiarte, pruébala con un valor bueno y con uno malo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/dev/add-ins/excel/excel-add-ins-data-validation",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
      "analisis-de-datos/excel/validacion-de-datos/definicion",
      "analisis-de-datos/excel/agregaciones-condicionales/countif",
      "analisis-de-datos/excel/referencias/absolutas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El 108 lo cuenta dos veces, en A5 y en A9: da FALSE y no entra. El 109 lo cuenta una vez, en A5: da TRUE y entra."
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
            "value": "=LEFT(B1681,1)=\"C\""
          },
          {
            "type": "text",
            "value": ". LEFT toma el primer carácter y la comparación mira si es una C. Con C7 da TRUE y entra. Con P2 da FALSE y no entra. La regla solo mira la primera letra, no si el cliente existe. En B1683, Excel usa "
          },
          {
            "type": "inlineCode",
            "value": "=LEFT(B1683,1)=\"C\""
          },
          {
            "type": "text",
            "value": ": la celda no lleva $, así que cambia con la fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "validación personalizada",
      "Personalizada"
    ],
    "titulo": "Validación personalizada"
  }
};
