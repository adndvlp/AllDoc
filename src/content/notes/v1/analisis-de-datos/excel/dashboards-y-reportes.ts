// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/dashboards-y-reportes/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quien pregunta mira tu tablero un minuto cada lunes. ¿Cuáles de estas tres cosas pondrías en él y cuáles dejarías para un reporte?"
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
                    "value": "La lista de los seis pedidos, con su cliente."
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
                    "value": "Cuánto falta para llegar a la meta del mes."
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
                    "value": "Por qué se canceló un pedido."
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
                        "value": "dashboard"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": ", o tablero, es una hoja que reúne a la vista las métricas y los gráficos que responden una pregunta. Se mira a menudo y en poco tiempo."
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
                        "value": "reporte"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " da el detalle: las filas, los casos y las explicaciones. Se lee con calma."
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
            "value": "Excel no tiene un botón que cree dashboards. Se hacen con lo que ya conoces: celdas, fórmulas y gráficos. Por eso se empieza con cuatro decisiones:"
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
                    "value": "La pregunta que responde."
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
                    "value": "Las métricas. Con tres o cuatro suele bastar."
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
                    "value": "El periodo, es decir, de qué fecha a qué fecha."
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
                    "value": "Qué datos entran y cuáles no."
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
                        "value": "Antes de abrir Excel, decide. Para este tablero:"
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
              "descripcion": "Las cuatro decisiones. La pregunta es cómo van las ventas. Las métricas son lo vendido, los pedidos y el ticket promedio. El periodo es enero y febrero. Los datos son los pedidos completados.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "decisión",
                      "resaltada": false
                    },
                    {
                      "nombre": "respuesta",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "pregunta"
                      },
                      {
                        "resaltada": false,
                        "valor": "¿cómo van las ventas?"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "métricas"
                      },
                      {
                        "resaltada": false,
                        "valor": "vendido, pedidos, ticket"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "periodo"
                      },
                      {
                        "resaltada": false,
                        "valor": "enero y febrero"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "datos"
                      },
                      {
                        "resaltada": false,
                        "valor": "pedidos completados"
                      }
                    ]
                  ],
                  "nombre": "las cuatro decisiones"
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
                        "value": "Abre ventas.xlsx y pulsa Archivo > Guardar como (Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige Documentos. Escribe el nombre tablero y pulsa Guardar:"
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
                "id": "excel-guardar-como",
                "nombre": "Excel · Guardar como",
                "plantilla": "\"titulo\" \"carpeta\" \"nueva\" \"nombre\" \"tipo\" \"botones\""
              },
              "descripcion": "El cuadro Guardar como. La carpeta es Documentos y el nombre de archivo, resaltado, es tablero. El tipo es Libro de Excel (*.xlsx).",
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
                  "valor": "Guardar como"
                },
                {
                  "activa": null,
                  "area": "carpeta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Folder",
                  "es": "Carpeta",
                  "id": "carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Documentos"
                },
                {
                  "activa": null,
                  "area": "nueva",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la carpeta",
                  "elegido": null,
                  "en": "New folder",
                  "es": "Nueva carpeta",
                  "id": "nueva-carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la parte baja del cuadro",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre de archivo",
                  "id": "nombre-de-archivo",
                  "prefijo": "Nombre de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tablero"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre de archivo",
                  "elegido": null,
                  "en": "Save as type",
                  "es": "Tipo",
                  "id": "tipo",
                  "prefijo": "Tipo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Libro de Excel (*.xlsx)"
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
                    "Guardar",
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
                "value": "La barra de título dice ahora tablero.xlsx: ya estás en la copia. En este grupo trabajarás siempre en tablero.xlsx, que es una copia. ventas.xlsx se queda como está."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si en las pestañas ves la hoja Resumen, de la ficha «Tablas dinámicas», aquí no la necesitas. Haz clic en su pestaña con el botón derecho del ratón y elige Eliminar (Delete):"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu-contextual",
                "nombre": "Excel · menú del botón derecho",
                "plantilla": "\"celda\" \"elemento\" \"menu\" \"submenu\""
              },
              "descripcion": "El menú que se abre al hacer clic derecho en la pestaña Resumen, recortado en esta figura. Está elegida la opción Eliminar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "celda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la cuadrícula, donde se hizo clic",
                  "elegido": null,
                  "en": "Cell",
                  "es": "Celda",
                  "id": "celda",
                  "prefijo": "Clic derecho en",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "elemento",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "donde se hizo clic",
                  "elegido": null,
                  "en": "Item",
                  "es": "Elemento",
                  "id": "elemento",
                  "prefijo": "Clic derecho en",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "la pestaña Resumen"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al ratón",
                  "elegido": "Eliminar",
                  "en": "Context Menu",
                  "es": "Menú contextual",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Insertar…",
                    "Eliminar",
                    "Cambiar nombre",
                    "Mover o copiar…"
                  ]
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del primero, al elegir una opción con ▸",
                  "elegido": null,
                  "en": "Submenu",
                  "es": "Segundo menú",
                  "id": "submenu",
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
            "datos": [
              {
                "type": "text",
                "value": "Si Excel pregunta, confirma. En ventas.xlsx la hoja sigue estando."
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
                        "value": "Pulsa el botón + (Nueva hoja, New Sheet), a la derecha de las pestañas. Haz doble clic en la pestaña nueva, escribe Tablero y pulsa Entrar. Después arrastra esa pestaña hacia la izquierda, hasta que sea la primera."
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
                        "value": "En A1 escribe el título: Ventas. En la fila 4 van los nombres de las métricas: Vendido en A4, Pedidos en B4 y Ticket promedio en C4. Las filas 2 y 3 quedan vacías; las usarás más adelante."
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
                        "value": "Las cifras salen de la hoja de ventas (Sales), donde está la tabla tSales. Mira dos de sus columnas, el estado (status) y el importe (amount). Los pedidos completados dicen completed. Todos los pedidos de la tabla son de enero y febrero, así que las fórmulas no tienen que mirar la fecha:"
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
              "descripcion": "Los ocho pedidos con su número (order_id), su estado y su importe. Están resaltados los seis completados, con importes 200, 300, 300, 100, 200 y 100. El 103 está cancelado, de 600, y el 107, pendiente, de 300.",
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
                        "resaltada": true,
                        "valor": "101"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "102"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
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
                        "resaltada": true,
                        "valor": "104"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "105"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "106"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "107"
                      },
                      {
                        "resaltada": false,
                        "valor": "pending"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "108"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ]
                  ],
                  "nombre": "tabla tSales, hoja Sales"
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
                        "value": "Vuelve a Tablero. Debajo de cada nombre, en la fila 5, escribe su fórmula y pulsa Entrar. SUMIF (SUMAR.SI) suma los importes completados. COUNTIF (CONTAR.SI) cuenta esos pedidos. La tercera fórmula divide lo primero entre lo segundo:"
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
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En A5, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUMIF(tSales[status],\"completed\",tSales[amount])"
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
                        "value": "En B5, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=COUNTIF(tSales[status],\"completed\")"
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
                        "value": "En C5, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=A5/B5"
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
                "value": "Al acabar, vuelve a hacer clic en C5 para ver su fórmula en la barra."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/dashboards-y-reportes/definicion/1",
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
              "descripcion": "La hoja Tablero, la primera del libro. A1 dice Ventas. En la fila 4 están los nombres Vendido, Pedidos y Ticket promedio. En la fila 5, sus valores: 1200, 6 y 200. C5 está seleccionada y su fórmula es =A5/B5.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Tablero",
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
                        "value": "Ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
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
                        "value": "Vendido"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Pedidos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "Ticket promedio"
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
                        "value": "1200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "C5",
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
                  "valor": "tablero.xlsx - Excel"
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
                  "valor": "C5"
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
                  "valor": "=A5/B5"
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
                  "activa": "Tablero",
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
                    "Tablero",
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
                "value": "Se vendió 1200 en 6 pedidos: 200 por pedido, de media. Las tres cifras hablan de los mismos pedidos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los ocho pedidos, uno por uno, siguen en la hoja Sales. Ese es el detalle. La meta y el gráfico los añadirás más adelante, en este mismo grupo de fichas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro (Archivo > Guardar). Hazlo también al acabar cada ficha de este grupo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Resumen comercial"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Das clases de yoga tres días por semana, con 15 lugares cada día. Cada domingo, quien te alquila el local te pregunta si las clases se llenan. Esta fue la semana:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres clases de 15 lugares. El lunes vinieron 12 alumnos, el miércoles 15 y el viernes 9.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "alumnos",
                  "resaltada": false
                },
                {
                  "nombre": "lugares",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "miércoles"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "viernes"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ]
              ],
              "nombre": "clases de la semana"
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
                    "value": "Escribe la pregunta, el periodo y tres métricas para tu tablero."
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
                    "value": "Calcula esas métricas."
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
                    "value": "Di una cosa que dejarías para el reporte."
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
    "ensena": "dashboard",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Juntar cifras que cuentan cosas distintas. En B5 escribes "
          },
          {
            "type": "inlineCode",
            "value": "=COUNTA(tSales[order_id])"
          },
          {
            "type": "text",
            "value": " y sale 8. El ticket promedio baja a 150. Tu tablero dice que 8 pedidos trajeron 1200, y no es verdad: los trajeron 6."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: COUNTA (CONTARA) cuenta también el pedido cancelado y el pendiente, y la suma los deja fuera. Vuelve a la decisión «datos: pedidos completados» y comprueba que todas las cifras la cumplen."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dashboards-y-reportes/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Al manejar un auto miras el tablero un segundo: la velocidad, la gasolina y poco más. No puedes pararte a leer. En el taller te dan otra cosa: una hoja con cada pieza y su precio, para leerla con calma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una panadería puede tener su propio tablero:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "repeat(3, minmax(0, 1fr))",
            "id": "excel-tablero",
            "nombre": "Excel · dashboard en una hoja",
            "plantilla": "\"titulo titulo titulo\" \"fecha fecha fecha\" \"tarjetaa tarjetab tarjetac\" \"segmentacion segmentacion segmentacion\" \"grafico grafico grafico\" \"pie pie pie\""
          },
          "descripcion": "El tablero de una panadería. Arriba, tres cifras en grande: vendido 2000, clientes 400 y por cliente 5. Debajo, un gráfico con lo vendido cada día, que crece de 250 el lunes a 400 el viernes y el sábado.",
          "grafica": {
            "botones": [],
            "categorias": [
              "lun",
              "mar",
              "mié",
              "jue",
              "vie",
              "sáb"
            ],
            "descripcion": "Seis columnas, de lunes a sábado. Lunes 250, martes 300, miércoles 300, jueves 350, viernes 400 y sábado 400.",
            "ejes": {},
            "etiquetas": [],
            "horizontal": false,
            "partes": [],
            "porcentaje": false,
            "series": [
              {
                "nombre": "vendido",
                "valores": [
                  250,
                  300,
                  300,
                  350,
                  400,
                  400
                ]
              }
            ],
            "tipo": "columnas",
            "titulo": "Vendido cada día"
          },
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba a la izquierda",
              "elegido": null,
              "en": "Title",
              "es": "Título",
              "id": "titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Panadería, esta semana"
            },
            {
              "activa": null,
              "area": "fecha",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título",
              "elegido": null,
              "en": "Date",
              "es": "Fecha",
              "id": "fecha",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "tarjetaa",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título, a la izquierda",
              "elegido": null,
              "en": "First card",
              "es": "Primera tarjeta",
              "id": "tarjeta-1",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Vendido",
                "2000"
              ]
            },
            {
              "activa": null,
              "area": "tarjetab",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro de la fila de tarjetas",
              "elegido": null,
              "en": "Second card",
              "es": "Segunda tarjeta",
              "id": "tarjeta-2",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Clientes",
                "400"
              ]
            },
            {
              "activa": null,
              "area": "tarjetac",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la fila de tarjetas",
              "elegido": null,
              "en": "Third card",
              "es": "Tercera tarjeta",
              "id": "tarjeta-3",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Por cliente",
                "5"
              ]
            },
            {
              "activa": null,
              "area": "segmentacion",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": null,
              "en": "Slicer",
              "es": "Segmentación de datos",
              "id": "segmentacion",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "grafico",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": null,
              "en": "Chart",
              "es": "Gráfico",
              "grafico": true,
              "id": "grafico",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "pie",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del todo",
              "elegido": null,
              "en": "Footer",
              "es": "Pie",
              "id": "pie",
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
        "datos": [
          {
            "type": "text",
            "value": "De un vistazo sabes cuánto se vendió y qué días se vende más. Los recibos de esos 400 clientes, uno por uno, están en otra parte."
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
            "value": "A juntar en una sola hoja los números que responden una pregunta que te hacen a menudo."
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
            "value": "Cada lunes te preguntan cómo van las ventas. Buscas lo vendido en una hoja, el número de pedidos en otra y el ticket promedio en una tercera. El lunes siguiente, otra vez lo mismo. Si los tres números estuvieran juntos y siempre en el mismo sitio, bastaría con abrir el libro."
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
            "value": "¿Dudas de si una cifra hace falta? Quítala una semana. Si nadie pregunta por ella, sobraba."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/create-and-share-a-dashboard-with-excel-and-microsoft-groups",
    "requiere": [
      "analisis-de-datos/excel/metricas-de-negocio/definicion",
      "analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio",
      "analisis-de-datos/excel/agregaciones-condicionales/sumif",
      "analisis-de-datos/excel/agregaciones-condicionales/countif"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el tablero, solo cuánto falta para la meta. Es un número y ayuda a responder cómo van las ventas. La lista y el motivo de la cancelación son detalle: van en un reporte, para quien quiera saber más."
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
            "value": "Hay varias respuestas buenas. Esta es una:"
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
                    "value": "Pregunta: ¿se llenan las clases? Periodo: esta semana."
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
                    "value": "Métricas: 36 alumnos (12 + 15 + 9), 45 lugares (3 × 15) y 80 % de lugares ocupados (36 ÷ 45 = 0.8)."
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
                    "value": "Para el reporte: los nombres de quienes vinieron cada día."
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
    "terminos": [
      "dashboard",
      "dashboards",
      "tablero",
      "tableros",
      "reporte",
      "reportes"
    ],
    "titulo": "Dashboards y reportes"
  },
  "analisis-de-datos/excel/dashboards-y-reportes/diseno-de-un-dashboard": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A los dos meses juntos les faltó un 4 % para la meta. ¿Qué mes lo explica? ¿En qué pieza del tablero lo ves?"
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
                "value": "diseño de un dashboard"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es decidir qué entra en la hoja, dónde va y de qué tamaño. Estas reglas sirven casi siempre:"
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
                    "value": "Todo cabe en una pantalla, sin tener que bajar."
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
                    "value": "Lo más importante va arriba a la izquierda, por donde se empieza a leer. El detalle va debajo."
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
                    "value": "Las cifras principales son pocas y van en grande."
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
                    "value": "Todas las piezas cuentan el mismo periodo. Si una cuenta otro, su título lo dice."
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
                    "value": "Cada título dice qué se cuenta."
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
                        "value": "En tablero.xlsx, haz clic en la pestaña Tablero. Selecciona E4:E7, la tarjeta de febrero, y pulsa la tecla de suprimir (Supr). Las demás tarjetas juntan enero y febrero, y lo de cada mes lo va a contar un gráfico."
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
                        "value": "En A1 cambia el título por Ventas completadas. En A2 escribe el periodo: Enero y febrero de 2026."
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
                        "value": "Selecciona A5:C5, las tres cifras. En la pestaña Inicio (Home) de la cinta, al lado del nombre del tipo de letra, hay un campo con un número. Es Tamaño de fuente (Font Size); fuente es aquí el tipo de letra. Escribe 20 y pulsa Entrar. Si en una celda ves #### en lugar del número, no cabe. Arrastra hacia la derecha el borde derecho de la letra de su columna, arriba."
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
                        "value": "Abre la hoja de metas (Targets) y haz clic en A2. Inserta un gráfico de columnas como el de la ficha «Gráficos»: Insertar > Gráficos recomendados > Todos los gráficos > Columna > Columna agrupada > Aceptar. Ponle el título Meta y venta de cada mes."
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
                        "value": "El gráfico está en la hoja de metas y lo quieres en Tablero. Haz clic en su borde para elegirlo. En la cinta aparece una pestaña más, Diseño de gráfico (Chart Design). Ábrela y pulsa Mover gráfico (Move Chart), a la derecha del todo. Elige Objeto en (Object in), busca Tablero en la lista de al lado y pulsa Aceptar:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-mover-grafico",
                "nombre": "Excel · Mover gráfico",
                "plantilla": "\"titulo titulo\" \"destino hoja\" \"botones botones\""
              },
              "descripcion": "El cuadro Mover gráfico, con dos opciones: Hoja nueva y Objeto en. Está elegida Objeto en, y en su lista de hojas pone Tablero. Abajo, Aceptar y Cancelar.",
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
                  "valor": "Mover gráfico"
                },
                {
                  "activa": null,
                  "area": "destino",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda",
                  "elegido": null,
                  "en": "Choose where to place the chart",
                  "es": "Dónde colocar el gráfico",
                  "id": "destino",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "○ Hoja nueva",
                    "◉ Objeto en"
                  ]
                },
                {
                  "activa": null,
                  "area": "hoja",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Objeto en",
                  "elegido": null,
                  "en": "Sheet list",
                  "es": "Lista de hojas",
                  "id": "hoja",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Tablero ▾"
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
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Excel te lleva a la hoja Tablero. Arrastra el gráfico hasta dejarlo debajo de las tarjetas, a partir de la fila 9. Si no cabe entero en la pantalla, hazlo más pequeño: arrastra una de sus esquinas hacia dentro."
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
                        "value": "Haz clic en una celda vacía, para que el gráfico deje de estar elegido. Abre la pestaña Vista (View) de la cinta. En el grupo Mostrar (Show), quita la marca del cuadrito Líneas de cuadrícula (Gridlines). Son las rayas grises entre las celdas. Si la ventana es estrecha, los cuadritos están dentro de un botón, Mostrar:"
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
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Vista elegida en la cinta. Debajo, el botón Mostrar y sus cuatro cuadritos: Regla, Barra de fórmulas y Encabezados tienen marca. Líneas de cuadrícula, elegida, ya no la tiene.",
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
                  "elegido": "Vista",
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
                    "Datos",
                    "Vista"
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
                  "valor": "Mostrar ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "☐ Líneas de cuadrícula",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☑ Regla",
                    "☐ Líneas de cuadrícula",
                    "☑ Barra de fórmulas",
                    "☑ Encabezados"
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
                "value": "Las celdas siguen ahí, aunque no veas sus bordes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/dashboards-y-reportes/diseno-de-un-dashboard/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "repeat(3, minmax(0, 1fr))",
                "id": "excel-tablero",
                "nombre": "Excel · dashboard en una hoja",
                "plantilla": "\"titulo titulo titulo\" \"fecha fecha fecha\" \"tarjetaa tarjetab tarjetac\" \"segmentacion segmentacion segmentacion\" \"grafico grafico grafico\" \"pie pie pie\""
              },
              "descripcion": "La hoja Tablero ya ordenada y sin rayas. Arriba, el título Ventas completadas y el periodo, enero y febrero de 2026. Debajo, tres tarjetas en grande: Vendido 1200, con Meta: 1250 y -4%, Pedidos 6 y Ticket promedio 200. Al final, el gráfico de la meta y la venta de cada mes.",
              "grafica": {
                "botones": [],
                "categorias": [
                  "2026-01-01",
                  "2026-02-01"
                ],
                "descripcion": "Dos grupos de dos columnas. En enero, la meta (target) llega a 600 y la venta (actual) a 500. En febrero, la meta llega a 650 y la venta a 700.",
                "ejes": {},
                "etiquetas": [],
                "horizontal": false,
                "partes": [],
                "porcentaje": false,
                "series": [
                  {
                    "nombre": "target",
                    "valores": [
                      600,
                      650
                    ]
                  },
                  {
                    "nombre": "actual",
                    "valores": [
                      500,
                      700
                    ]
                  }
                ],
                "tipo": "columnas",
                "titulo": "Meta y venta de cada mes"
              },
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba a la izquierda",
                  "elegido": null,
                  "en": "Title",
                  "es": "Título",
                  "id": "titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ventas completadas"
                },
                {
                  "activa": null,
                  "area": "fecha",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título",
                  "elegido": null,
                  "en": "Date",
                  "es": "Fecha",
                  "id": "fecha",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Enero y febrero de 2026"
                },
                {
                  "activa": null,
                  "area": "tarjetaa",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título, a la izquierda",
                  "elegido": null,
                  "en": "First card",
                  "es": "Primera tarjeta",
                  "id": "tarjeta-1",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "tarjeta": true,
                  "valor": [
                    "Vendido",
                    "1200",
                    "Meta: 1250",
                    "-4%"
                  ]
                },
                {
                  "activa": null,
                  "area": "tarjetab",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la fila de tarjetas",
                  "elegido": null,
                  "en": "Second card",
                  "es": "Segunda tarjeta",
                  "id": "tarjeta-2",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "tarjeta": true,
                  "valor": [
                    "Pedidos",
                    "6"
                  ]
                },
                {
                  "activa": null,
                  "area": "tarjetac",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la fila de tarjetas",
                  "elegido": null,
                  "en": "Third card",
                  "es": "Tercera tarjeta",
                  "id": "tarjeta-3",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "tarjeta": true,
                  "valor": [
                    "Ticket promedio",
                    "200"
                  ]
                },
                {
                  "activa": null,
                  "area": "segmentacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las tarjetas",
                  "elegido": null,
                  "en": "Slicer",
                  "es": "Segmentación de datos",
                  "id": "segmentacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "grafico",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las tarjetas",
                  "elegido": null,
                  "en": "Chart",
                  "es": "Gráfico",
                  "grafico": true,
                  "id": "grafico",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pie",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Footer",
                  "es": "Pie",
                  "id": "pie",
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
            "datos": [
              {
                "type": "text",
                "value": "Arriba está la respuesta corta, en grande. Debajo, el gráfico, para quien quiera saber más. En él, target es la meta y actual, lo que se vendió. La cuadrícula ya no distrae."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ordenar la hoja Tablero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una librería quiere responder esta pregunta: ¿cómo van las ventas de marzo? Este es su tablero:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "repeat(3, minmax(0, 1fr))",
            "id": "excel-tablero",
            "nombre": "Excel · dashboard en una hoja",
            "plantilla": "\"titulo titulo titulo\" \"fecha fecha fecha\" \"tarjetaa tarjetab tarjetac\" \"segmentacion segmentacion segmentacion\" \"grafico grafico grafico\" \"pie pie pie\""
          },
          "descripcion": "El tablero de la librería. El título dice Datos. Hay tres tarjetas, en este orden: Clientes 40, Libros 90 y Vendido 1800. Debajo, un gráfico con el título Total y dos columnas, enero 1500 y febrero 1700.",
          "grafica": {
            "botones": [],
            "categorias": [
              "enero",
              "febrero"
            ],
            "descripcion": "Dos columnas. Enero llega a 1500 y febrero, a 1700.",
            "ejes": {},
            "etiquetas": [],
            "horizontal": false,
            "partes": [],
            "porcentaje": false,
            "series": [
              {
                "nombre": "total",
                "valores": [
                  1500,
                  1700
                ]
              }
            ],
            "tipo": "columnas",
            "titulo": "Total"
          },
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba a la izquierda",
              "elegido": null,
              "en": "Title",
              "es": "Título",
              "id": "titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Datos"
            },
            {
              "activa": null,
              "area": "fecha",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título",
              "elegido": null,
              "en": "Date",
              "es": "Fecha",
              "id": "fecha",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "tarjetaa",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título, a la izquierda",
              "elegido": null,
              "en": "First card",
              "es": "Primera tarjeta",
              "id": "tarjeta-1",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Clientes",
                "40"
              ]
            },
            {
              "activa": null,
              "area": "tarjetab",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro de la fila de tarjetas",
              "elegido": null,
              "en": "Second card",
              "es": "Segunda tarjeta",
              "id": "tarjeta-2",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Libros",
                "90"
              ]
            },
            {
              "activa": null,
              "area": "tarjetac",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la fila de tarjetas",
              "elegido": null,
              "en": "Third card",
              "es": "Tercera tarjeta",
              "id": "tarjeta-3",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Vendido",
                "1800"
              ]
            },
            {
              "activa": null,
              "area": "segmentacion",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": null,
              "en": "Slicer",
              "es": "Segmentación de datos",
              "id": "segmentacion",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "grafico",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": null,
              "en": "Chart",
              "es": "Gráfico",
              "grafico": true,
              "id": "grafico",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "pie",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del todo",
              "elegido": null,
              "en": "Footer",
              "es": "Pie",
              "id": "pie",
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
        "datos": [
          {
            "type": "text",
            "value": "Busca al menos tres problemas y di cómo arreglarías cada uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "diseno-de-dashboard",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Llenar la hoja «por si acaso». Añades otro gráfico, una tabla y tres cifras más. Ahora hay que bajar para verlo todo, y quien mira no sabe por dónde empezar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa no es que falte espacio: es que nadie eligió. Deja lo que responde la pregunta y pasa lo demás a otra hoja, que será tu reporte."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dashboards-y-reportes/diseno-de-un-dashboard",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la portada de un periódico, la noticia más importante va arriba y con letras enormes. Debajo hay una foto que la acompaña. Los detalles están en las páginas de dentro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La portada de un periódico, de arriba abajo. Primero el titular, enorme. En medio, la foto. Abajo, avisos que mandan a las páginas de dentro.",
          "pasos": [],
          "raices": [
            {
              "hijos": [
                {
                  "hijos": [],
                  "rotulo": "Arriba, enorme: el titular"
                },
                {
                  "hijos": [],
                  "rotulo": "En medio: la foto"
                },
                {
                  "hijos": [],
                  "rotulo": "Abajo: «más en la página 4»"
                }
              ],
              "rotulo": "Portada"
            }
          ],
          "relaciones": [
            "Portada contiene Arriba, enorme: el titular",
            "Portada contiene En medio: la foto",
            "Portada contiene Abajo: «más en la página 4»"
          ],
          "tipo": "contenedor"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quien solo la mira cinco segundos se lleva lo principal."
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
            "value": "A ordenar un dashboard para que se entienda en unos segundos."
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
            "value": "Tu hoja Tablero ya muestra cuatro cifras: 1200, 6, 200 y 700. Alguien la mira y pregunta: ¿se vendió 1200 o 700? Las dos son ciertas: una junta dos meses y la otra es solo de febrero. Pero están en la misma fila y son del mismo tamaño, así que hay que leer todos los letreros para saberlo."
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
            "value": "Enséñalo cinco segundos a alguien, tápalo y pregúntale qué vio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gráfico en 3D parece más vistoso, pero cuesta más leer la altura de sus columnas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/power-bi/create-reports/service-dashboards-design-tips",
    "requiere": [
      "analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas",
      "analisis-de-datos/excel/graficos/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Enero. En el gráfico, su columna de venta llega a 500 y la de su meta, a 600: faltaron 100. Febrero se pasó por 50, y no alcanzó para taparlo."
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
                    "value": "El título, «Datos», no dice qué se cuenta ni de cuándo. Mejor «Ventas de marzo»."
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
                    "value": "Vendido, que es lo que se pregunta, está en último lugar. Tiene que ser la primera tarjeta, a la izquierda."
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
                    "value": "El gráfico no dice de qué es el total y no llega a marzo. Mejor «Vendido cada mes», con enero, febrero y marzo."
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
            "value": "Quizá has visto uno más: falta la meta, así que no se sabe si 1800 es mucho o poco."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "diseño de un dashboard",
      "líneas de cuadrícula",
      "Líneas de cuadrícula"
    ],
    "titulo": "Diseño de un dashboard"
  },
  "analisis-de-datos/excel/dashboards-y-reportes/diseno-y-actualizacion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar el libro, que el pedido 107 deja de estar pendiente y pasa a completed. Es de febrero y vale 300. ¿Qué piezas cambian solas? ¿Qué tendrías que hacer tú?"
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
                "value": "Actualizar un dashboard"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es poner al día todas sus piezas. No todas lo hacen igual:"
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
                    "value": "Las fórmulas se calculan solas cuando cambia una celda que leen."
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
                    "value": "Un gráfico hecho con celdas se vuelve a dibujar en cuanto cambian esas celdas."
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
                    "value": "Las tablas dinámicas, y los gráficos dinámicos que salen de ellas, suelen esperar a que pulses Actualizar todo (Refresh All), en la pestaña Datos (Data). Es el mismo botón que pone al día las conexiones."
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
                    "value": "Un número o un texto escrito a mano se queda igual hasta que alguien lo cambia."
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "fecha de los datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es el último día que está en los datos. Se escribe a la vista, junto al título. No es el día en que abres el libro."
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
                        "value": "En tablero.xlsx, abre la hoja de ventas (Sales) y haz clic en A10, debajo del último pedido de la tabla tSales. Escribe este pedido completado, de la columna A a la I. Pasa de una celda a la siguiente con la tecla de tabulación (Tab) y, al final, pulsa Entrar:"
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
              "descripcion": "Los nueve datos del pedido nuevo. order_id 109, order_date 2026-02-16, customer_id C5, product_id P3, quantity 1, unit_price 50, status completed, channel Store y amount 50.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "columna",
                      "resaltada": false
                    },
                    {
                      "nombre": "encabezado",
                      "resaltada": false
                    },
                    {
                      "nombre": "escribe",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "A"
                      },
                      {
                        "resaltada": false,
                        "valor": "order_id"
                      },
                      {
                        "resaltada": false,
                        "valor": "109"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "B"
                      },
                      {
                        "resaltada": false,
                        "valor": "order_date"
                      },
                      {
                        "resaltada": false,
                        "valor": "2026-02-16"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C"
                      },
                      {
                        "resaltada": false,
                        "valor": "customer_id"
                      },
                      {
                        "resaltada": false,
                        "valor": "C5"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D"
                      },
                      {
                        "resaltada": false,
                        "valor": "product_id"
                      },
                      {
                        "resaltada": false,
                        "valor": "P3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "E"
                      },
                      {
                        "resaltada": false,
                        "valor": "quantity"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "F"
                      },
                      {
                        "resaltada": false,
                        "valor": "unit_price"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "G"
                      },
                      {
                        "resaltada": false,
                        "valor": "status"
                      },
                      {
                        "resaltada": false,
                        "valor": "completed"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "H"
                      },
                      {
                        "resaltada": false,
                        "valor": "channel"
                      },
                      {
                        "resaltada": false,
                        "valor": "Store"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "I"
                      },
                      {
                        "resaltada": false,
                        "valor": "amount"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ]
                  ],
                  "nombre": "Fila 10 de tSales"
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
                        "value": "Haz clic en la pestaña Tablero. Las tarjetas ya han cambiado: Vendido dice 1250, Pedidos dice 7 y la diferencia con la meta es 0%."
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
                        "value": "Haz clic en la pestaña Canales, la de las dos tablas dinámicas. Lo normal es que, en la tabla Por estado, completed (completados) siga en 1200. Si ya dice 1250, tu Excel las actualiza solo. En la pestaña Datos (Data), pulsa Actualizar todo (Refresh All). Las dos tablas dinámicas se ponen al día a la vez: completed pasa a 1250, y los dos totales, de 2100 a 2150."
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
                        "value": "Vuelve a Tablero y mira el gráfico. Enero llega a 500 y febrero, a 700: siguen sumando 1200. Sale de la hoja Targets, donde la venta de febrero es un número escrito a mano. Ve a Targets, escribe 750 en C3 y pulsa Entrar. Son los 700 de antes más los 50 del pedido, que es de febrero y está completado."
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
                        "value": "En A3 de Tablero escribe hasta qué día llegan los datos: Datos hasta el 16/02/2026. Es la fecha del último pedido."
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
        "id": "analisis-de-datos/excel/dashboards-y-reportes/diseno-y-actualizacion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "repeat(3, minmax(0, 1fr))",
                "id": "excel-tablero",
                "nombre": "Excel · dashboard en una hoja",
                "plantilla": "\"titulo titulo titulo\" \"fecha fecha fecha\" \"tarjetaa tarjetab tarjetac\" \"segmentacion segmentacion segmentacion\" \"grafico grafico grafico\" \"pie pie pie\""
              },
              "descripcion": "La hoja Tablero al día. Debajo del título está el periodo y, después, la línea resaltada Datos hasta el 16/02/2026. Las tarjetas dicen Vendido 1250, con Meta: 1250 y 0%, Pedidos 7 y Ticket promedio 178.57. En el gráfico, la venta de febrero sube hasta 750.",
              "grafica": {
                "botones": [],
                "categorias": [
                  "2026-01-01",
                  "2026-02-01"
                ],
                "descripcion": "Dos grupos de dos columnas. En enero, la meta (target) llega a 600 y la venta (actual) a 500. En febrero, la meta llega a 650 y la venta a 750.",
                "ejes": {},
                "etiquetas": [],
                "horizontal": false,
                "partes": [],
                "porcentaje": false,
                "series": [
                  {
                    "nombre": "target",
                    "valores": [
                      600,
                      650
                    ]
                  },
                  {
                    "nombre": "actual",
                    "valores": [
                      500,
                      750
                    ]
                  }
                ],
                "tipo": "columnas",
                "titulo": "Meta y venta de cada mes"
              },
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba a la izquierda",
                  "elegido": null,
                  "en": "Title",
                  "es": "Título",
                  "id": "titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ventas completadas"
                },
                {
                  "activa": null,
                  "area": "fecha",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título",
                  "elegido": null,
                  "en": "Date",
                  "es": "Fecha",
                  "id": "fecha",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Enero y febrero de 2026",
                    "Datos hasta el 16/02/2026"
                  ]
                },
                {
                  "activa": null,
                  "area": "tarjetaa",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título, a la izquierda",
                  "elegido": null,
                  "en": "First card",
                  "es": "Primera tarjeta",
                  "id": "tarjeta-1",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "tarjeta": true,
                  "valor": [
                    "Vendido",
                    "1250",
                    "Meta: 1250",
                    "0%"
                  ]
                },
                {
                  "activa": null,
                  "area": "tarjetab",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la fila de tarjetas",
                  "elegido": null,
                  "en": "Second card",
                  "es": "Segunda tarjeta",
                  "id": "tarjeta-2",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "tarjeta": true,
                  "valor": [
                    "Pedidos",
                    "7"
                  ]
                },
                {
                  "activa": null,
                  "area": "tarjetac",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la fila de tarjetas",
                  "elegido": null,
                  "en": "Third card",
                  "es": "Tercera tarjeta",
                  "id": "tarjeta-3",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "tarjeta": true,
                  "valor": [
                    "Ticket promedio",
                    "178.57"
                  ]
                },
                {
                  "activa": null,
                  "area": "segmentacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las tarjetas",
                  "elegido": null,
                  "en": "Slicer",
                  "es": "Segmentación de datos",
                  "id": "segmentacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "grafico",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las tarjetas",
                  "elegido": null,
                  "en": "Chart",
                  "es": "Gráfico",
                  "grafico": true,
                  "id": "grafico",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pie",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Footer",
                  "es": "Pie",
                  "id": "pie",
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
            "datos": [
              {
                "type": "text",
                "value": "Lo vendido sale en tres sitios, y ahora los tres dicen lo mismo:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Las ventas completadas en tres sitios. En la tarjeta Vendido, en la fila completed de la hoja Canales y en el gráfico, que sale de la hoja Targets, antes sumaban 1200 y ahora suman 1250.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "dónde",
                      "resaltada": false
                    },
                    {
                      "nombre": "antes",
                      "resaltada": false
                    },
                    {
                      "nombre": "ahora",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "tarjeta Vendido"
                      },
                      {
                        "resaltada": false,
                        "valor": "1200"
                      },
                      {
                        "resaltada": false,
                        "valor": "1250"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "hoja Canales"
                      },
                      {
                        "resaltada": false,
                        "valor": "1200"
                      },
                      {
                        "resaltada": false,
                        "valor": "1250"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "gráfico, Targets"
                      },
                      {
                        "resaltada": false,
                        "valor": "1200"
                      },
                      {
                        "resaltada": false,
                        "valor": "1250"
                      }
                    ]
                  ],
                  "nombre": "ventas completadas"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la hoja Canales es la fila completed. En el gráfico son sus dos meses: 500 + 750 son 1250."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El periodo de A2 también está escrito a mano. Si el pedido fuera de marzo, tendrías que cambiarlo y añadir la meta de marzo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El ticket promedio es 1250 ÷ 7. En tu celda puede tener más o menos decimales."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Actualizar el tablero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una biblioteca tiene este tablero. La tarjeta es una fórmula. El gráfico es un gráfico dinámico. En la tabla de préstamos, el último es del 4 de marzo de 2026:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "repeat(3, minmax(0, 1fr))",
            "id": "excel-tablero",
            "nombre": "Excel · dashboard en una hoja",
            "plantilla": "\"titulo titulo titulo\" \"fecha fecha fecha\" \"tarjetaa tarjetab tarjetac\" \"segmentacion segmentacion segmentacion\" \"grafico grafico grafico\" \"pie pie pie\""
          },
          "descripcion": "El tablero de la biblioteca. Debajo del título dice Datos hasta el 28/02/2026. Una tarjeta dice Préstamos 340. El gráfico, Préstamos por sala, muestra infantil 120 y adultos 190.",
          "grafica": {
            "botones": [],
            "categorias": [
              "infantil",
              "adultos"
            ],
            "descripcion": "Dos columnas. La sala infantil llega a 120 y la de adultos, a 190.",
            "ejes": {},
            "etiquetas": [],
            "horizontal": false,
            "partes": [],
            "porcentaje": false,
            "series": [
              {
                "nombre": "préstamos",
                "valores": [
                  120,
                  190
                ]
              }
            ],
            "tipo": "columnas",
            "titulo": "Préstamos por sala"
          },
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba a la izquierda",
              "elegido": null,
              "en": "Title",
              "es": "Título",
              "id": "titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Préstamos de libros"
            },
            {
              "activa": null,
              "area": "fecha",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título",
              "elegido": null,
              "en": "Date",
              "es": "Fecha",
              "id": "fecha",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Datos hasta el 28/02/2026"
            },
            {
              "activa": null,
              "area": "tarjetaa",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título, a la izquierda",
              "elegido": null,
              "en": "First card",
              "es": "Primera tarjeta",
              "id": "tarjeta-1",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Préstamos",
                "340"
              ]
            },
            {
              "activa": null,
              "area": "tarjetab",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro de la fila de tarjetas",
              "elegido": null,
              "en": "Second card",
              "es": "Segunda tarjeta",
              "id": "tarjeta-2",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": null
            },
            {
              "activa": null,
              "area": "tarjetac",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la fila de tarjetas",
              "elegido": null,
              "en": "Third card",
              "es": "Tercera tarjeta",
              "id": "tarjeta-3",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": null
            },
            {
              "activa": null,
              "area": "segmentacion",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": null,
              "en": "Slicer",
              "es": "Segmentación de datos",
              "id": "segmentacion",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "grafico",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": null,
              "en": "Chart",
              "es": "Gráfico",
              "grafico": true,
              "id": "grafico",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "pie",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del todo",
              "elegido": null,
              "en": "Footer",
              "es": "Pie",
              "id": "pie",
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
                    "value": "¿Qué dos cosas se han quedado atrás? ¿Cómo lo sabes?"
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
                    "value": "¿Qué pulsas para arreglar el gráfico?"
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
                    "value": "¿Qué fecha escribes?"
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
    "ensena": "actualizar-dashboard",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner "
          },
          {
            "type": "inlineCode",
            "value": "=TODAY()"
          },
          {
            "type": "text",
            "value": " como fecha del dashboard. Lo abres en abril y dice abril, aunque el último pedido sea de febrero. Parece recién actualizado y no lo está."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: TODAY y NOW dicen cuándo se calculó la hoja, no hasta cuándo llegan los datos. Escribe la fecha del último dato."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dashboards-y-reportes/diseno-y-actualizacion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el estadio, el marcador cambia solo con cada gol. En la calle, un bar tiene el resultado en una pizarra, y alguien lo escribe con tiza. Por eso pone también hasta qué minuto llega."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El mismo partido en dos sitios. El marcador del estadio cambia solo y dice 2-1, hasta el minuto 75. La pizarra se cambia a mano y dice 1-1, hasta el minuto 60.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
                  "resaltada": false
                },
                {
                  "nombre": "goles",
                  "resaltada": false
                },
                {
                  "nombre": "cambia",
                  "resaltada": false
                },
                {
                  "nombre": "hasta",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "estadio"
                  },
                  {
                    "resaltada": false,
                    "valor": "2-1"
                  },
                  {
                    "resaltada": false,
                    "valor": "solo"
                  },
                  {
                    "resaltada": false,
                    "valor": "min. 75"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pizarra"
                  },
                  {
                    "resaltada": false,
                    "valor": "1-1"
                  },
                  {
                    "resaltada": false,
                    "valor": "a mano"
                  },
                  {
                    "resaltada": false,
                    "valor": "min. 60"
                  }
                ]
              ],
              "nombre": "el mismo partido"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La pizarra no miente: en el minuto 60 iban 1-1. Quien la lee sabe que después pudo haber más goles."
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
            "value": "Excel también puede buscar esa fecha. En una celda vacía, "
          },
          {
            "type": "inlineCode",
            "value": "=MAX(tSales[order_date])"
          },
          {
            "type": "text",
            "value": " da la del último pedido, esté completado o no. Si la celda muestra un número como 46069, ponle formato de fecha. Después escribe esa fecha en A3."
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
            "value": "A poner al día todas las piezas de un dashboard y a decir hasta qué día llegan sus datos."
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
            "value": "Entra un pedido de 50. La tarjeta dice ahora 1250, la tabla dinámica sigue en 1200 y las columnas del gráfico suman 1200. ¿A cuál le crees? Cada pieza se pone al día de una manera, y es fácil que una se quede atrás."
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
            "value": "Antes de compartirlo, quita los filtros y busca la misma cifra en dos piezas. Si no coincide, una se quedó atrás o no cuenta lo mismo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/refresh-pivottable-data",
    "requiere": [
      "analisis-de-datos/excel/dashboards-y-reportes/diseno-de-un-dashboard",
      "analisis-de-datos/excel/dashboards-y-reportes/interactividad",
      "analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen",
      "analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones",
      "analisis-de-datos/excel/fechas-y-horas/today-y-now"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambian solas las tarjetas. Vendido sube a 1550, un 24 % por encima de la meta. Pedidos sube a 8, y el ticket promedio, a 193.75."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Te toca pulsar Actualizar todo para las tablas dinámicas y escribir 1050 (750 + 300) en C3 de Targets para el gráfico. La fecha de los datos no cambia: el último pedido sigue siendo el del día 16."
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
                    "value": "El gráfico: 120 + 190 = 310, y la tarjeta dice 340. Le faltan 30 préstamos. Y la fecha: dice 28 de febrero y ya hay préstamos de marzo."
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
                    "value": "Actualizar todo, en la pestaña Datos."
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
                    "value": "Datos hasta el 04/03/2026."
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
      "actualizar un dashboard",
      "fecha de los datos"
    ],
    "titulo": "Actualizar un dashboard"
  },
  "analisis-de-datos/excel/dashboards-y-reportes/interactividad": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsas Store (tienda). Estos son los tres pedidos de la tienda:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres pedidos. Uno de P2, completado, de 300. Uno de P3, completado, de 100. Uno de P2, pendiente, de 300.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "estado",
                  "resaltada": false
                },
                {
                  "nombre": "importe",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "P2"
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
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P2"
                  },
                  {
                    "resaltada": false,
                    "valor": "pending"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "Store, en la hoja Sales"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué filas y qué total muestra cada tabla dinámica? ¿Y si solo estuviera conectada la primera?"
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
                "value": "dashboard interactivo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " deja que quien lo mira elija qué quiere ver, sin tocar las fórmulas. Para eso sirven las segmentaciones de datos y las escalas de tiempo, que filtran tablas dinámicas con un clic."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una segmentación nueva solo filtra la tabla dinámica que tenías elegida al crearla. En el cuadro Conexiones de informe (Report Connections) eliges cuáles le obedecen: cada marca es un cable. Excel llama ahí «informe» a una tabla dinámica."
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
                    "value": "Solo puedes conectar tablas dinámicas que tengan el mismo origen."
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
                    "value": "Un gráfico dinámico obedece a los mismos botones que su tabla dinámica."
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
                    "value": "Las fórmulas que leen la tabla original, como SUMIF, no obedecen a ningún botón."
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
                "value": "Vas a practicar en una hoja aparte, sin tocar Tablero."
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
                        "value": "En tablero.xlsx, haz clic en la pestaña Sales y después en A2. En la pestaña Insertar (Insert) de la cinta, pulsa Tabla dinámica (PivotTable), deja elegida la hoja nueva (New Worksheet) y pulsa Aceptar (OK)."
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
                        "value": "Haz doble clic en la pestaña de la hoja nueva, escribe Canales y pulsa Entrar. En el panel Campos de tabla dinámica, marca status (estado) y amount (importe)."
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
                        "value": "Ponle un nombre para reconocerla después. Haz clic en A4 y abre la pestaña Analizar tabla dinámica (PivotTable Analyze) de la cinta. A la izquierda del todo está el campo Nombre de tabla dinámica (PivotTable Name), con un nombre que puso Excel. Bórralo, escribe Por estado y pulsa Entrar."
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
                        "value": "Vuelve a Sales, haz clic en A2 y pulsa otra vez Tabla dinámica en la pestaña Insertar. Esta vez elige Hoja de cálculo existente (Existing Worksheet). En el campo Ubicación (Location) escribe Canales!D3, la celda donde empezará, y pulsa Aceptar:"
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
                "id": "excel-crear-tabla-dinamica",
                "nombre": "Excel · Crear tabla dinámica",
                "plantilla": "\"titulo\" \"rango\" \"destino\" \"celda\" \"botones\""
              },
              "descripcion": "El cuadro para crear la tabla dinámica. El campo Tabla o rango dice tSales. Está elegida la opción Hoja de cálculo existente y el campo Ubicación dice Canales!D3. Abajo, Aceptar y Cancelar.",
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
                  "valor": "Tabla dinámica desde una tabla o rango"
                },
                {
                  "activa": null,
                  "area": "rango",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Table/Range",
                  "es": "Tabla o rango",
                  "id": "rango",
                  "prefijo": "Tabla o rango:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "destino",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del rango",
                  "elegido": null,
                  "en": "Choose where to place the PivotTable",
                  "es": "Dónde colocar la tabla dinámica",
                  "id": "destino",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "○ Nueva hoja de cálculo",
                    "◉ Hoja de cálculo existente"
                  ]
                },
                {
                  "activa": null,
                  "area": "celda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las dos opciones",
                  "elegido": null,
                  "en": "Location",
                  "es": "Ubicación",
                  "id": "ubicacion",
                  "prefijo": "Ubicación:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Canales!D3"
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
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el panel, marca product_id (producto) y amount. Haz clic en D4 y ponle el nombre Por producto, como en el paso 3."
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
                        "value": "Haz clic en A4, en la tabla Por estado. En la pestaña Insertar, pulsa Segmentación de datos (Slicer), marca channel (canal) y pulsa Aceptar. Si el cuadro de botones tapa las tablas, arrástralo hacia la derecha."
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
                        "value": "Pulsa Online (por internet). El total de Por estado baja de 2100 a 1400. El de Por producto sigue en 2100: no está conectada."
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
                        "value": "Con el cuadro de botones todavía elegido, abre la pestaña Segmentación (Slicer) de la cinta y pulsa Conexiones de informe. Marca el cuadrito de Por producto y pulsa Aceptar:"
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
                "columnas": "minmax(0, 3fr) minmax(0, 2fr)",
                "id": "excel-conexiones-de-informe",
                "nombre": "Excel · Conexiones de informe",
                "plantilla": "\"titulo titulo\" \"nombre hoja\" \"botones botones\""
              },
              "descripcion": "El cuadro Conexiones de informe de la segmentación channel. En la columna Nombre están las dos tablas dinámicas, Por estado y Por producto, las dos marcadas. En la columna Hoja, las dos dicen Canales. Abajo, Aceptar y Cancelar.",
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
                  "valor": "Conexiones de informe (channel)"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la primera columna de la lista, con un cuadrito por tabla dinámica",
                  "elegido": null,
                  "en": "Name",
                  "es": "Nombre",
                  "id": "nombre",
                  "prefijo": "Nombre",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☑ Por estado",
                    "☑ Por producto"
                  ]
                },
                {
                  "activa": null,
                  "area": "hoja",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la segunda columna de la lista",
                  "elegido": null,
                  "en": "Sheet",
                  "es": "Hoja",
                  "id": "hoja",
                  "prefijo": "Hoja",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Canales",
                    "Canales"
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
        "id": "analisis-de-datos/excel/dashboards-y-reportes/interactividad/1",
        "resultado": [
          {
            "datos": {
              "descripcion": "Las dos tablas dinámicas con Online pulsado. Por estado: cancelled 600 y completed 800, total general 1400. Por producto: P1 500, P2 600 y P3 300, total general 1400. Los dos totales están resaltados.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "Etiquetas de fila",
                      "resaltada": false
                    },
                    {
                      "nombre": "Suma de amount",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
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
                        "valor": "completed"
                      },
                      {
                        "resaltada": false,
                        "valor": "800"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "Total general"
                      },
                      {
                        "resaltada": true,
                        "valor": "1400"
                      }
                    ]
                  ],
                  "nombre": "Por estado, en A3:B6"
                },
                {
                  "columnas": [
                    {
                      "nombre": "Etiquetas de fila",
                      "resaltada": false
                    },
                    {
                      "nombre": "Suma de amount",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "P1"
                      },
                      {
                        "resaltada": false,
                        "valor": "500"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "P2"
                      },
                      {
                        "resaltada": false,
                        "valor": "600"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "P3"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "Total general"
                      },
                      {
                        "resaltada": true,
                        "valor": "1400"
                      }
                    ]
                  ],
                  "nombre": "Por producto, en D3:E7"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Las dos muestran ahora los mismos cinco pedidos, los de Online. Un solo clic ha filtrado las dos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Controlar dos tablas dinámicas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda de plantas tiene dos locales, uno en el norte y otro en el sur. En marzo vendieron 900 entre los dos. La tarjeta y el gráfico de su tablero salen de dos tablas dinámicas con el mismo origen. Alguien ha pulsado Norte:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "repeat(3, minmax(0, 1fr))",
            "id": "excel-tablero",
            "nombre": "Excel · dashboard en una hoja",
            "plantilla": "\"titulo titulo titulo\" \"fecha fecha fecha\" \"tarjetaa tarjetab tarjetac\" \"segmentacion segmentacion segmentacion\" \"grafico grafico grafico\" \"pie pie pie\""
          },
          "descripcion": "El tablero de la tienda de plantas. Una tarjeta dice Vendido 900. La segmentación tiene los botones Norte y Sur, y está pulsado Norte. El gráfico, Vendido por producto, muestra macetas 300 y semillas 200.",
          "grafica": {
            "botones": [],
            "categorias": [
              "macetas",
              "semillas"
            ],
            "descripcion": "Dos columnas. Macetas llega a 300 y semillas, a 200.",
            "ejes": {},
            "etiquetas": [],
            "horizontal": false,
            "partes": [],
            "porcentaje": false,
            "series": [
              {
                "nombre": "vendido",
                "valores": [
                  300,
                  200
                ]
              }
            ],
            "tipo": "columnas",
            "titulo": "Vendido por producto"
          },
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba a la izquierda",
              "elegido": null,
              "en": "Title",
              "es": "Título",
              "id": "titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Plantas, marzo"
            },
            {
              "activa": null,
              "area": "fecha",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título",
              "elegido": null,
              "en": "Date",
              "es": "Fecha",
              "id": "fecha",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "tarjetaa",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título, a la izquierda",
              "elegido": null,
              "en": "First card",
              "es": "Primera tarjeta",
              "id": "tarjeta-1",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": [
                "Vendido",
                "900"
              ]
            },
            {
              "activa": null,
              "area": "tarjetab",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro de la fila de tarjetas",
              "elegido": null,
              "en": "Second card",
              "es": "Segunda tarjeta",
              "id": "tarjeta-2",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": null
            },
            {
              "activa": null,
              "area": "tarjetac",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de la fila de tarjetas",
              "elegido": null,
              "en": "Third card",
              "es": "Tercera tarjeta",
              "id": "tarjeta-3",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "tarjeta": true,
              "valor": null
            },
            {
              "activa": null,
              "area": "segmentacion",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": "Norte",
              "en": "Slicer",
              "es": "Segmentación de datos",
              "id": "segmentacion",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Norte",
                "Sur"
              ]
            },
            {
              "activa": null,
              "area": "grafico",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de las tarjetas",
              "elegido": null,
              "en": "Chart",
              "es": "Gráfico",
              "grafico": true,
              "id": "grafico",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "pie",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del todo",
              "elegido": null,
              "en": "Footer",
              "es": "Pie",
              "id": "pie",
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
                    "value": "¿Qué pieza no obedece al botón? ¿Cómo lo sabes?"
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
                    "value": "¿Qué número debería mostrar?"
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
                    "value": "¿Qué harías para arreglarlo?"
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
            "value": "Al acabar, vuelve a la hoja Canales de tablero.xlsx y pulsa Borrar filtro (Clear Filter), arriba a la derecha del cuadro de botones. Los dos totales vuelven a 2100."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "dashboard-interactivo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Esperar que cambien también las tarjetas de la hoja Tablero. Pulsas Online y Vendido sigue en 1200. No está roto: esa cifra sale de SUMIF, que lee la tabla tSales entera. Los botones filtran las tablas dinámicas, no los datos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para que una tarjeta siga a los botones, su número tiene que salir de una tabla dinámica conectada:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=GETPIVOTDATA(\"amount\",Canales!$A$3,\"status\",\"completed\")",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con Online pulsado da 800. En tu tablero deja la fórmula de Vendido como está, porque ahí quieres las ventas de todos los canales."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dashboards-y-reportes/interactividad",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un interruptor puede encender varias lámparas, pero solo las que tienen el cable conectado a él. Las demás se quedan como estaban."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres lámparas y un interruptor. La del techo y la de la mesa tienen cable y se encienden al pulsar. La del pasillo, resaltada, no tiene cable y sigue igual.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lámpara",
                  "resaltada": false
                },
                {
                  "nombre": "cable",
                  "resaltada": false
                },
                {
                  "nombre": "al pulsar",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "techo"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "se enciende"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "mesa"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  },
                  {
                    "resaltada": false,
                    "valor": "se enciende"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "pasillo"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  },
                  {
                    "resaltada": true,
                    "valor": "sigue igual"
                  }
                ]
              ],
              "nombre": "un interruptor"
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
            "value": "Una segmentación controla también tablas dinámicas que están en otra hoja. Por eso muchos dashboards enseñan solo los botones y los gráficos, y dejan las tablas dinámicas aparte."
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
            "value": "A filtrar varias tablas dinámicas a la vez con los mismos botones."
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
            "value": "Enseñas dos resúmenes: las ventas por estado y las ventas por producto. Te piden ver solo lo vendido por internet. Filtras el primero, te olvidas del segundo y comparas dos números que no hablan de lo mismo."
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
            "value": "Si dos resúmenes cuentan lo mismo y sus totales dejan de coincidir al pulsar un botón, mira primero las conexiones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/use-slicers-to-filter-data",
    "requiere": [
      "analisis-de-datos/excel/dashboards-y-reportes/definicion",
      "analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas",
      "analisis-de-datos/excel/tablas-dinamicas/segmentadores-y-escala-de-tiempo",
      "analisis-de-datos/excel/tablas-dinamicas/getpivotdata"
    ],
    "respuesta": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Por estado: completed 400 y pending 300. Total, 700."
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
                    "value": "Por producto: P2 600 y P3 100. Total, 700."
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
            "value": "Si solo estuviera conectada la primera, la segunda seguiría enseñando los tres productos y un total de 2100."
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
                    "value": "La tarjeta. Sus 900 son lo que vendieron los dos locales juntos. El gráfico sí obedece: sus columnas suman 300 + 200 = 500, menos que 900."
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
                    "value": "Debería mostrar 500, lo que vendió el norte."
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
                    "value": "Hacer clic en la segmentación, abrir la pestaña Segmentación de la cinta y pulsar Conexiones de informe. Ahí, marcar la tabla dinámica de la que sale la tarjeta."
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
      "interactividad",
      "interactivo",
      "interactivos"
    ],
    "titulo": "Interactividad"
  },
  "analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En enero se vendió 500 y la meta era 600. ¿Qué diría cada una de las cuatro partes en la tarjeta de enero?"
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
                "value": "tarjeta de KPI"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un recuadro con una sola métrica y con lo que hace falta para valorarla. KPI son las siglas en inglés de indicador clave: una métrica que has decidido vigilar. La tarjeta tiene cuatro partes:"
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
                    "value": "Nombre y periodo: qué se cuenta y de cuándo."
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
                    "value": "Cifra: el resultado, en grande."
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
                    "value": "Meta: adónde querías llegar."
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
                    "value": "Diferencia: a qué distancia quedaste de la meta. En una tarjeta suele ir en porcentaje: cifra ÷ meta − 1."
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
            "value": "Ese porcentaje es el cumplimiento de meta menos 100. Un cumplimiento del 110 % es una diferencia de +10 %, y uno del 90 %, de −10 %. En Excel, una tarjeta puede ser un grupo de celdas juntas y nada más."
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
                        "value": "En tablero.xlsx, mira la hoja de metas (Targets). Febrero está en la fila 3. En B3 está la meta (target) y en C3, lo que se vendió (actual), contando solo pedidos completados:"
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 2,
              "description": "La hoja Targets. En la fila 3, febrero, B3 guarda la meta, 650, y C3 guarda la venta real, 700. En la fila 2, enero, la meta es 600 y la venta, 500.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "month"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "target"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "actual"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "2026-01-01"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "600"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": "500"
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "2026-02-01"
                    },
                    {
                      "ref": "B3",
                      "selected": true,
                      "value": "650"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": "700"
                    }
                  ],
                  "fija": false,
                  "number": 3
                }
              ],
              "selection": "B3:C3",
              "sheet": "Targets"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Vuelve a la hoja Tablero. En E4 escribe el nombre y el periodo: Vendido en febrero."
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
                        "value": "En E5 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=Targets!C3"
                      },
                      {
                        "type": "text",
                        "value": ", la cifra. Pulsa Entrar después de cada fórmula."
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
                        "value": "En E6 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=\"Meta: \"&Targets!B3"
                      },
                      {
                        "type": "text",
                        "value": ". El signo & une el texto con el número. Deja un espacio antes de cerrar las comillas, para que no queden pegados."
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
                        "value": "En E7 escribe la diferencia, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=E5/Targets!B3-1"
                      },
                      {
                        "type": "text",
                        "value": ". La meta se vuelve a leer en Targets porque E6 es ahora un texto, y con un texto no se puede dividir. Selecciona otra vez E7 y pulsa el botón % de la cinta (pestaña Inicio, Home)."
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
        "id": "analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas/1",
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
              "descripcion": "Las celdas de la tarjeta, en la columna E de la hoja Tablero. E4 dice Vendido en febrero, E5 dice 700, E6 dice Meta: 650 y E7, seleccionada, 8%. La barra de fórmulas contiene =E5/Targets!B3-1.",
              "hoja": {
                "columns": [
                  "E",
                  "F"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Tablero",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E4",
                        "selected": false,
                        "tabla": null,
                        "value": "Vendido en febrero"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F4",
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
                        "ref": "E5",
                        "selected": false,
                        "tabla": null,
                        "value": "700"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F5",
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
                        "ref": "E6",
                        "selected": false,
                        "tabla": null,
                        "value": "Meta: 650"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F6",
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
                        "ref": "E7",
                        "selected": true,
                        "tabla": null,
                        "value": "8%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "E7",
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
                  "valor": "tablero.xlsx - Excel"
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
                  "valor": "E7"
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
                  "valor": "=E5/Targets!B3-1"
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
                  "activa": "Tablero",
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
                    "Tablero",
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
                "value": "Febrero quedó un 8 % por encima de su meta. Excel no escribe el signo más: si no hay un menos delante, te pasaste. El número sin redondear tanto es +7.69 %: 700 ÷ 650 = 1.0769, y al restar 1 queda 0.0769."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La cifra todavía se ve pequeña. El tamaño lo cambiarás más adelante, en este mismo grupo de fichas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Tarjeta de febrero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La tarjeta de lo vendido, en la columna A, todavía no tiene meta. Su cifra, 1200, junta enero y febrero. Las metas de esos dos meses están en B2 y B3 de la hoja Targets: 600 y 650."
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
                    "value": "En A6 pon la meta de los dos meses juntos, con la palabra Meta delante, como en E6."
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
                    "value": "En A7 pon la diferencia, con el botón %."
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
            "value": "¿Qué dice ahora la tarjeta? ¿Les pondrías también una meta a los pedidos y al ticket promedio?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Deja A6 y A7 como te queden. Las usarás más adelante."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "tarjeta-de-kpi",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Comparar la cifra con la meta de otra cosa. Si en E5 sumas todos los pedidos de febrero, sale 1000, y E7 presume de un 54 % por encima de la meta (1000 ÷ 650 − 1)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: ese 1000 incluye un pedido pendiente de 300, y la meta es de ventas completadas. No confundas ventas totales con ventas completadas. La cifra y la meta tienen que contar lo mismo y en el mismo periodo. Aquí son 700 y 650."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/dashboards-y-reportes/tarjetas-kpi-y-metas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El contador de pasos del celular no enseña solo 8800. Dice también que querías llegar a 8000 y que te pasaste un 10 %."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-tarjeta",
            "nombre": "Excel · tarjeta de KPI",
            "plantilla": "\"nombre nombre\" \"cifra cifra\" \"meta diferencia\""
          },
          "descripcion": "Una tarjeta con cuatro partes resaltadas. Arriba, el nombre y el periodo: pasos, hoy. En el centro, en grande, la cifra: 8800. Abajo a la izquierda, la meta: 8000. Abajo a la derecha, la diferencia: +10 %.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "nombre",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la tarjeta",
              "elegido": null,
              "en": "Label",
              "es": "Nombre y periodo",
              "id": "nombre",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Pasos, hoy"
            },
            {
              "activa": null,
              "area": "cifra",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro, en grande",
              "elegido": null,
              "en": "Value",
              "es": "Cifra",
              "id": "cifra",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "8800"
            },
            {
              "activa": null,
              "area": "meta",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo a la izquierda",
              "elegido": null,
              "en": "Target",
              "es": "Meta",
              "id": "meta",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Meta: 8000"
            },
            {
              "activa": null,
              "area": "diferencia",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo a la derecha",
              "elegido": null,
              "en": "Variance",
              "es": "Diferencia",
              "id": "diferencia",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "+10 %"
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
            "value": "A mostrar una cifra junto a su meta, para que se entienda sin preguntar."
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
            "value": "Tu tablero dice que has vendido 1200. Quien lo mira pregunta: ¿eso es mucho o poco? Con la meta al lado no tendría que preguntarlo."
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
            "value": "Lee la tarjeta en voz alta. Si no te sale una frase completa, le falta una parte."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿No hay meta? Pon en su lugar la cifra del mes pasado, con su nombre: Mes anterior."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/key-performance-indicators-kpis-in-power-pivot",
    "requiere": [
      "analisis-de-datos/excel/dashboards-y-reportes/definicion",
      "analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta",
      "analisis-de-datos/excel/formulas-y-operadores/concatenacion-con"
    ],
    "respuesta": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Nombre: Vendido en enero."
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
                    "value": "Cifra: 500."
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
                    "value": "Meta: 600."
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
                    "value": "Diferencia: −17 %, porque 500 ÷ 600 − 1 = −0.1667. El signo menos avisa de que no se llegó."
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
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "A6: "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=\"Meta: \"&SUM(Targets!B2:B3)"
                  },
                  {
                    "type": "text",
                    "value": " da Meta: 1250."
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
                    "value": "A7: "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=A5/SUM(Targets!B2:B3)-1"
                  },
                  {
                    "type": "text",
                    "value": " da -4%, porque 1200 ÷ 1250 = 0.96."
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
          "descripcion": "Las dos primeras tarjetas de la hoja Tablero. La de lo vendido dice 1200, Meta: 1250 y -4%. La de los pedidos dice 6 y no tiene meta. Está seleccionada A7, y su fórmula es =A5/SUM(Targets!B2:B3)-1.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Tablero",
            "propuesta": null,
            "relleno": null,
            "rows": [
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A4",
                    "selected": false,
                    "tabla": null,
                    "value": "Vendido"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "Pedidos"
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
                    "value": "1200"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "6"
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
                    "value": "Meta: 1250"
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
                    "selected": true,
                    "tabla": null,
                    "value": "-4%"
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
            "selection": "A7",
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
              "valor": "tablero.xlsx - Excel"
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
              "valor": "A7"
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
              "valor": "=A5/SUM(Targets!B2:B3)-1"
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
              "activa": "Tablero",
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
                "Tablero",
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
            "value": "A la suma de los dos meses le faltó un 4 % para llegar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "A los pedidos y al ticket promedio, no. En el libro no hay ninguna meta para ellos, porque nadie la ha decidido. Si te la inventas, la tarjeta dirá que vas bien o mal sin motivo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "tarjeta de KPI",
      "tarjetas de KPI",
      "Tarjetas KPI"
    ],
    "titulo": "Tarjetas KPI y metas"
  }
};
