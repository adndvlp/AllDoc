// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy cambias el importe del pedido 109 de 50 a 80. Tu Excel no actualiza solo. ¿Cuánto dice completed al volver a ResumenCopy? ¿Y después de pulsar Actualizar?"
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
                    "value": "El "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "origen de una tabla dinámica"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (source data) es la tabla o el rango del que lee los datos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Actualizar"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Refresh) hace que lea otra vez ese mismo origen y repita las cuentas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Cambiar origen de datos"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Change Data Source) hace que lea otra tabla u otro rango."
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
            "value": "Lo normal es que tengas que pedirlo tú. Algunas versiones recientes de Excel ya actualizan solas las tablas dinámicas nuevas."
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
                "value": "Vas a añadir un pedido, así que trabajas con la copia de los datos y con un resumen aparte."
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
                        "value": "Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Haz clic en A2. Sus encabezados deben llevar el botón ▾; si no lo llevan, pulsa Ctrl+T y acepta para convertirla en tabla."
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
                        "value": "En la pestaña Insertar (Insert) de la cinta, pulsa Tabla dinámica (PivotTable). En el cuadro verás otro nombre en lugar de tSales: es el que Excel puso a la tabla al copiar la hoja. Deja elegida la opción de una hoja nueva (New Worksheet) y pulsa Aceptar (OK)."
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
                        "value": "Haz doble clic en la pestaña de la hoja nueva, escribe ResumenCopy y pulsa Entrar. En el panel, marca status (estado) y amount (importe). completed (completados) suma 1200 y el total general es 2100."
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
                        "value": "Vuelve a SalesCopy. En A10, debajo del último pedido, escribe 109 y pulsa la tecla de tabulación (Tab) para pasar a B10. Sigue igual hasta la columna I con los datos de este pedido:"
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
                  "nombre": "pedido nuevo, fila 10"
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
                        "value": "Tras el último dato, pulsa Entrar. La tabla crece y el pedido queda dentro:"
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
              "descripcion": "Las tres últimas columnas de SalesCopy. La fila 10 tiene el pedido nuevo, completed, Store y 50, y ya lleva el tono de la tabla.",
              "hoja": {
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
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G10",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H10",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I10",
                        "selected": true,
                        "tabla": "banda",
                        "value": "50"
                      }
                    ],
                    "fija": false,
                    "number": 10
                  }
                ],
                "selection": "I10",
                "tabla": "A1:I10"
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
                  "valor": "I10"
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
                  "valor": "50"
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
                    "Resumen",
                    "Sales",
                    "ResumenCopy",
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
                        "value": "Haz clic en la pestaña ResumenCopy. Casi siempre completed sigue en 1200. Haz clic con el botón derecho en B4 y elige Actualizar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 6
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen/1",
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
              "descripcion": "La tabla dinámica de ResumenCopy después de actualizar. Cancelled suma 600, completed 1250 y pending 300. El total general es 2150.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "ResumenCopy",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1250"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "pending"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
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
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2150"
                      }
                    ],
                    "fija": false,
                    "number": 7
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
                  "valor": "B4"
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
                  "valor": "600"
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
                  "activa": "ResumenCopy",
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
                    "Resumen",
                    "Sales",
                    "ResumenCopy",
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
                "value": "completed pasa de 1200 a 1250 y el total general, de 2100 a 2150: los 50 del pedido 109. cancelled (cancelados) y pending (pendientes) no cambian. Si ya viste 1250 antes de pulsar, tu Excel actualiza solo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Agregar un registro"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un compañero hizo una tabla dinámica con sus gastos. Este es su origen:"
          }
        ],
        "tipo": "texto"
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
          "descripcion": "El cuadro Cambiar origen de datos de tabla dinámica. El campo Tabla o rango dice Gastos!$A$1:$C$20.",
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
              "valor": "Cambiar origen de datos de tabla dinámica"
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
              "valor": "Gastos!$A$1:$C$20"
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
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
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
            "value": "Hoy ha escrito cuatro gastos más, en las filas 21 a 24. Pulsa Actualizar y el total no cambia. ¿Por qué? ¿Qué debe escribir en Tabla o rango? ¿Qué le aconsejas para no repetirlo el mes que viene?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, deja el libro como estaba. En SalesCopy, haz clic derecho en el número 10, a la izquierda de la fila, y elimina la fila. Elimina también la hoja ResumenCopy: clic derecho en su pestaña y la opción de eliminar (Delete)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "actualizar-tabla-dinamica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Actualizar una tabla dinámica cuyo origen es un rango fijo, como "
          },
          {
            "type": "inlineCode",
            "value": "$A$1:$I$9"
          },
          {
            "type": "text",
            "value": " (los signos $ los pone Excel). Si el pedido nuevo está en la fila 10, queda fuera de ese rango. Actualizar vuelve a leer las filas de la 1 a la 9, y el total no cambia. Con una tabla de Excel no pasa, porque crece con cada fila que escribes debajo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tabla dinámica es como una foto de los datos. Si después entra alguien en la sala, en la foto no aparece. Tienes que hacer otra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En los datos hay una fila nueva, resaltada, de la tienda sur con 10. El resumen de antes dice que sur suma 25. El resumen actualizado dice 35.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tienda",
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
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "sur"
                  },
                  {
                    "resaltada": true,
                    "valor": "10"
                  }
                ]
              ],
              "nombre": "datos"
            },
            {
              "columnas": [
                {
                  "nombre": "tienda",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ]
              ],
              "nombre": "resumen de antes"
            },
            {
              "columnas": [
                {
                  "nombre": "tienda",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": true,
                    "valor": "35"
                  }
                ]
              ],
              "nombre": "resumen actualizado"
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
            "value": "Para cambiar el origen, haz clic en la tabla dinámica y abre la pestaña Analizar tabla dinámica (PivotTable Analyze). Pulsa Cambiar origen de datos, escribe el rango o el nombre de la tabla y pulsa Aceptar. Aquí el origen nuevo es la tabla tSales:"
          }
        ],
        "tipo": "texto"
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
          "descripcion": "El cuadro Cambiar origen de datos de tabla dinámica. El campo Tabla o rango dice tSales. Abajo están Aceptar y Cancelar.",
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
              "valor": "Cambiar origen de datos de tabla dinámica"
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
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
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
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A poner al día una tabla dinámica cuando cambian sus datos."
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
            "value": "Llega un pedido nuevo y lo apuntas en la tabla de ventas. Abres el resumen y sigue igual que antes. Si alguien decide con ese número, decide con datos viejos."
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
            "value": "Antes de enviar un resumen, actualízalo y compara su total con la suma de la columna original."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay un atajo para actualizar la tabla dinámica en la que estás (Alt+F5)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-ES/Excel/change-the-source-data-for-a-pivottable",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion",
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Primero 1250, el número de la última lectura. Después de actualizar, 1200 + 80 = 1280."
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
            "value": "El rango acaba en la fila 20, así que los cuatro gastos nuevos quedan fuera. Con Cambiar origen de datos, escribe "
          },
          {
            "type": "inlineCode",
            "value": "Gastos!$A$1:$C$24"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para no repetirlo, puede convertir los gastos en una tabla de Excel, con Insertar y Tabla, y poner como origen el nombre de esa tabla. Las filas que añada después entrarán con solo actualizar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "actualizar",
      "Actualizar",
      "Cambiar origen de datos",
      "origen de una tabla dinámica"
    ],
    "titulo": "Actualizar y cambiar origen"
  },
  "analisis-de-datos/excel/tablas-dinamicas/agrupar-fechas": {
    "anticipa": [
      "actualizar-tabla-dinamica"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda tiene 80 en enero de 2025 y 100 en enero de 2026. Agrupas sus fechas solo por Meses. ¿Qué suma sale en ene? ¿Qué cambiarías?"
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
            "value": "Agrupar fechas es pedir a la tabla dinámica que use una parte de la fecha, como el mes, el trimestre o el año, para formar los grupos. Se hace en el cuadro Agrupar (Group), y puedes elegir varias partes a la vez."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo funciona si todas las celdas de la columna son fechas de verdad, no textos que lo parecen. Los datos originales no cambian: cada pedido conserva su día."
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
                        "value": "Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha."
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
                        "value": "En las áreas del panel, arrastra status desde Filas hasta Filtros (Filters). Después arrastra order_date (fecha del pedido) desde la lista de campos hasta Filas (Rows)."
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
                        "value": "En B1, pulsa el botón ▾, elige completed (completados) y pulsa Aceptar (OK). Así solo cuentan las ventas completadas."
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
                        "value": "Haz clic con el botón derecho en A4, la primera fecha. Quizá ya veas meses: muchas versiones de Excel agrupan solas las fechas. Haz clic ahí igual. En el menú, elige Agrupar."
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
                        "value": "En la lista Por (By), deja elegidos solo Meses (Months) y Años (Years). Un clic elige una parte y otro clic la quita; si ya hay otra elegida, como Días, quítala. No toques las dos fechas de arriba. Pulsa Aceptar."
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
                "id": "excel-agrupar",
                "nombre": "Excel · Agrupar",
                "plantilla": "\"titulo\" \"comienzo\" \"final\" \"por\" \"botones\""
              },
              "descripcion": "El cuadro Agrupar. Arriba, Comenzar en y Terminar en, dos fechas que rellena Excel. En la lista Por, resaltada, están elegidos Meses y Años, señalados aquí con ✓. Abajo está elegido Aceptar.",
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
                  "valor": "Agrupar"
                },
                {
                  "activa": null,
                  "area": "comienzo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Starting at",
                  "es": "Comenzar en",
                  "id": "comienzo",
                  "prefijo": "☑ Comenzar en:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "(lo rellena Excel)"
                },
                {
                  "activa": null,
                  "area": "final",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Comenzar en",
                  "elegido": null,
                  "en": "Ending at",
                  "es": "Terminar en",
                  "id": "final",
                  "prefijo": "☑ Terminar en:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "(lo rellena Excel)"
                },
                {
                  "activa": null,
                  "area": "por",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro, una lista",
                  "elegido": null,
                  "en": "By",
                  "es": "Por",
                  "id": "por",
                  "prefijo": "Por",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Segundos",
                    "Minutos",
                    "Horas",
                    "Días",
                    "✓ Meses",
                    "Trimestres",
                    "✓ Años"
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
                "value": "La figura señala con ✓ lo que está elegido; en Excel lo verás con el fondo azul."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/tablas-dinamicas/agrupar-fechas/1",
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
              "descripcion": "La tabla dinámica con el filtro completed en B1. El año 2026 está en A4 y, dentro de él, ene con 500 y feb con 700. El total general es 1200.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": "B1",
                "pestana": "Resumen",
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
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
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
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "grupo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": true,
                        "tabla": null,
                        "value": "⊟ 2026"
                      },
                      {
                        "dinamica": "grupo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "    ene"
                      },
                      {
                        "dinamica": "valor",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "    feb"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "700"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "1200"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "A4",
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
                  "valor": "A4"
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
                  "valor": "2026"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                        "value": "ene (enero) suma 200 + 300 = 500 y feb (febrero), 300 + 100 + 200 + 100 = 700."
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
                        "value": "Los meses están dentro de su año. El botón ⊟ que hay delante de 2026 los esconde, y entonces muestra ⊞, que los vuelve a abrir."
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
                        "value": "En la lista de campos aparecen campos nuevos para los años o los meses. Los ha creado Excel al agrupar."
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
                        "value": "Junto a 2026 no hay número. En otras versiones o configuraciones de Excel puede aparecer ahí la suma del año."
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
        "titulo": "Ventas mensuales"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En B1 cambias completed por cancelled (cancelados). El único pedido cancelado es el 103, del 20 de enero, con 600. ¿Qué filas salen? ¿Aparece feb con un cero?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, deja Resumen como estaba. Abre la lista de B1, elige la primera opción, (Todas) (All), y pulsa Aceptar. En la lista de campos, quita las marcas de order_date y de los campos nuevos que creó Excel. Por último, arrastra status desde Filtros hasta Filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "agrupar-fechas-en-tabla-dinamica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tener una fecha escrita como texto. Si una sola celda de la columna dice, por ejemplo, «5 enero», Excel no puede agrupar las fechas: avisa con un mensaje o deja apagada la opción. Lo mismo puede pasar con una celda vacía. Corrige esa celda en la tabla original, actualiza el resumen con clic derecho y Actualizar (Refresh), y vuelve a agrupar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/agrupar-fechas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Guardas los recibos en carpetas, una por mes. Para saber en qué carpeta va cada uno, solo miras el mes de su fecha."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres recibos, del 3 y el 21 de marzo y del 2 de abril. En la carpeta de marzo hay 35 y en la de abril 40.",
          "operacion": "guardar cada recibo en la carpeta de su mes",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fecha",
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
                    "valor": "3 de marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "21 de marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2 de abril"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ]
              ],
              "nombre": "recibos"
            },
            {
              "columnas": [
                {
                  "nombre": "mes",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "abril"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ]
              ],
              "nombre": "carpetas"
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
            "value": "A juntar fechas por mes y por año en una tabla dinámica."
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
            "value": "Quieres saber cuánto se vendió cada mes. En la tabla tSales cada pedido tiene su día, y casi todos los días son distintos. Si agrupas por la fecha tal cual, sale casi una fila por pedido."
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
            "value": "Para separar lo agrupado, haz clic derecho en una de sus fechas y elige Desagrupar (Ungroup)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un mes a medias parece un mes malo. Comprueba hasta qué día llegan los datos antes de comparar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/group-or-ungroup-data-in-a-pivottable",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion",
      "analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "180: junta los dos eneros, porque ambos son el mes 1. Hay que elegir Meses y también Años. Entonces salen 80 dentro de 2025 y 100 dentro de 2026."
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
          "descripcion": "La tabla dinámica con el filtro cancelled en B1. Dentro de 2026 solo está ene, con 600. El total general es 600.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "dinamica": "A3:B6",
            "inmovilizadas": 0,
            "lista": "B1",
            "pestana": "Resumen",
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
                    "value": "status"
                  },
                  {
                    "filtrada": false,
                    "lista": true,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": true,
                    "tabla": null,
                    "value": "cancelled"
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
              },
              {
                "cells": [
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": true,
                    "propuesta": false,
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "Etiquetas de fila"
                  },
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Suma de amount"
                  }
                ],
                "fija": false,
                "number": 3
              },
              {
                "cells": [
                  {
                    "dinamica": "grupo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A4",
                    "selected": false,
                    "tabla": null,
                    "value": "⊟ 2026"
                  },
                  {
                    "dinamica": "grupo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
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
                    "dinamica": "rotulo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A5",
                    "selected": false,
                    "tabla": null,
                    "value": "    ene"
                  },
                  {
                    "dinamica": "valor",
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
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A6",
                    "selected": false,
                    "tabla": null,
                    "value": "Total general"
                  },
                  {
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "600"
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
              "valor": "cancelled"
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
              "activa": "Resumen",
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
                "Resumen",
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
            "value": "Salen 2026, ene con 600 y el total. feb no aparece: una tabla dinámica solo muestra los grupos que tienen algún pedido. Si comparas meses, recuerda que un mes que falta no es un error, es un mes sin pedidos de ese estado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "agrupar fechas",
      "Agrupar",
      "Desagrupar"
    ],
    "titulo": "Agrupar fechas"
  },
  "analisis-de-datos/excel/tablas-dinamicas/campos-y-elementos-calculados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambias la fórmula por "
          },
          {
            "type": "inlineCode",
            "value": "=amount*0.10+5"
          },
          {
            "type": "text",
            "value": ". En completed hay seis pedidos que suman 1200. ¿El resultado es 120 + 5 o 120 + 30?"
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
                "value": "campo calculado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (calculated field) es un campo nuevo de la tabla dinámica que defines con una fórmula. En la fórmula escribes nombres de otros campos, no celdas. Excel suma primero cada campo en su grupo y aplica la fórmula a esas sumas."
          }
        ],
        "tipo": "texto"
      },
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
                "value": "elemento calculado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (calculated item) es otra cosa: añade una fila a un campo a partir de otras filas suyas. Por ejemplo, dentro de status, una fila que junte completed y pending. Esta ficha practica el primero."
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
                        "value": "Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha."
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
                        "value": "Abre la pestaña Analizar tabla dinámica (PivotTable Analyze), que está en la cinta mientras tengas elegida una celda del resumen. Pulsa Campos, elementos y conjuntos (Fields, Items, & Sets) y elige Campo calculado:"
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
              "descripcion": "La pestaña Analizar tabla dinámica elegida. Debajo, el botón Campos, elementos y conjuntos con su lista abierta y resaltada. Campo calculado está elegido; debajo está Elemento calculado.",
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
                  "elegido": "Analizar tabla dinámica",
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
                    "Analizar tabla dinámica"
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
                  "valor": "Campos, elementos y conjuntos ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Campo calculado…",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Campo calculado…",
                    "Elemento calculado…"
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
                        "value": "En Nombre (Name) escribe Commission (comisión). En Fórmula (Formula), borra lo que haya y escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=amount*0.10"
                      },
                      {
                        "type": "text",
                        "value": ". Si tu Excel usa la coma para los decimales, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=amount*0,10"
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
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-campo-calculado",
                "nombre": "Excel · Insertar campo calculado",
                "plantilla": "\"titulo\" \"nombre\" \"formula\" \"campos\" \"botones\""
              },
              "descripcion": "El cuadro Insertar campo calculado. Nombre, resaltado, dice Commission. Fórmula, resaltada, dice =amount*0.10. Debajo está la lista de campos de tSales y, abajo, los botones Aceptar y Cerrar.",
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
                  "valor": "Insertar campo calculado"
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
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Commission"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre",
                  "elegido": null,
                  "en": "Formula",
                  "es": "Fórmula",
                  "id": "formula",
                  "prefijo": "Fórmula:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=amount*0.10"
                },
                {
                  "activa": null,
                  "area": "campos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Fórmula, una lista",
                  "elegido": null,
                  "en": "Fields",
                  "es": "Campos",
                  "id": "campos",
                  "prefijo": "Campos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "order_id",
                    "order_date",
                    "customer_id",
                    "product_id",
                    "quantity",
                    "unit_price",
                    "status",
                    "channel",
                    "amount"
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
                        "value": "Pulsa Aceptar (OK)."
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
        "id": "analisis-de-datos/excel/tablas-dinamicas/campos-y-elementos-calculados/1",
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
              "descripcion": "La tabla dinámica con una columna nueva, Suma de Commission. Cancelled tiene 60, completed 120 y pending 30. El total general es 210.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "dinamica": "A3:C7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de Commission"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "60"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1200"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "120"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "pending"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "210"
                      }
                    ],
                    "fija": false,
                    "number": 7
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
                  "valor": "C4"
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
                  "valor": "60"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                "value": "completed (completados) suma 1200, y 1200 × 0.10 = 120. El total sale igual: 2100 × 0.10 = 210. En Sales no hay ninguna columna nueva; Commission solo existe en la tabla dinámica."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comisión fija"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Añade un campo calculado llamado Tax (impuesto) que sea el 16 % de amount. ¿Qué fórmula escribes? ¿Qué sale en cada estado y en el total?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra los dos campos. Abre otra vez el cuadro del paso 2, elige Commission en la lista que se abre con el botón ▾ de Nombre y pulsa el botón de eliminar (Delete). Haz lo mismo con Tax y pulsa Aceptar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "campo-calculado",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Multiplicar dos campos que cambian en cada pedido, como la cantidad por el precio: "
          },
          {
            "type": "inlineCode",
            "value": "=quantity*unit_price"
          },
          {
            "type": "text",
            "value": ". En completed, las cantidades suman 14 y los precios, 650. El campo calculado multiplica esas sumas y da 14 × 650 = 9100, cuando lo vendido son 1200. Haz esa multiplicación en la tabla de datos, pedido a pedido, y resume después el resultado. En tSales ya está hecha: es amount."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/campos-y-elementos-calculados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes la hoja con el total de cada tienda. Quieres el 10 %, que es 10 de cada 100: 10 ÷ 100 = 0.10. Tomas la calculadora, multiplicas cada total por 0.10 y apuntas el resultado al lado. No vuelves a los tickets: trabajas con los totales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Norte suma 40 y sur 25. Al multiplicar cada total por 0.10 sale la comisión, resaltada, 4 en norte y 2.5 en sur.",
          "operacion": "multiplicar cada total por 0.10",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tienda",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ]
              ],
              "nombre": "totales"
            },
            {
              "columnas": [
                {
                  "nombre": "tienda",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                },
                {
                  "nombre": "comisión",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": true,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  },
                  {
                    "resaltada": true,
                    "valor": "2.5"
                  }
                ]
              ],
              "nombre": "totales con comisión"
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
            "value": "Más adelante harás tablas dinámicas con varias tablas a la vez. En ellas no hay campos calculados: esas cuentas se hacen de otra forma, que tiene sus propias fichas."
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
            "value": "A añadir a una tabla dinámica una cuenta tuya, hecha con sus totales."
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
            "value": "La tienda paga una comisión del 10 % sobre lo que vende. La tabla tSales tiene el importe de cada pedido, pero no la comisión. Quieres verla en el resumen, al lado de cada suma, sin añadir columnas a los datos."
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
            "value": "Antes de fiarte de un campo calculado, haz la cuenta a mano en un grupo que tenga más de un pedido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sirve bien para multiplicar un total por un número fijo, como un impuesto o una comisión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/calculate-values-in-a-pivottable",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "120 + 5 = 125. La fórmula se aplica una sola vez, a la suma del grupo. No recorre los pedidos, así que no añade 5 por cada uno."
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
            "id": "excel-campo-calculado",
            "nombre": "Excel · Insertar campo calculado",
            "plantilla": "\"titulo\" \"nombre\" \"formula\" \"campos\" \"botones\""
          },
          "descripcion": "El cuadro Insertar campo calculado. Nombre, resaltado, dice Tax. Fórmula, resaltada, dice =amount*0.16.",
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
              "valor": "Insertar campo calculado"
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
              "prefijo": "Nombre:",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "Tax"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Nombre",
              "elegido": null,
              "en": "Formula",
              "es": "Fórmula",
              "id": "formula",
              "prefijo": "Fórmula:",
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": "=amount*0.16"
            },
            {
              "activa": null,
              "area": "campos",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Fórmula, una lista",
              "elegido": null,
              "en": "Fields",
              "es": "Campos",
              "id": "campos",
              "prefijo": "Campos:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "order_id",
                "order_date",
                "customer_id",
                "product_id",
                "quantity",
                "unit_price",
                "status",
                "channel",
                "amount"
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
                    "value": "cancelled: 600 × 0.16 = 96."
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
                    "value": "completed: 1200 × 0.16 = 192."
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
                    "value": "pending: 300 × 0.16 = 48."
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
                    "value": "Total general: 2100 × 0.16 = 336, lo mismo que 96 + 192 + 48."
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
      "campo calculado",
      "campos calculados",
      "elemento calculado",
      "elementos calculados",
      "Campo calculado"
    ],
    "titulo": "Campos y elementos calculados"
  },
  "analisis-de-datos/excel/tablas-dinamicas/definicion": {
    "anticipa": [
      "actualizar-tabla-dinamica"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Esta tabla tiene cinco gastos. Haces una tabla dinámica con tipo en Filas e importe en Valores. ¿Cuántas filas tendrá sin contar los encabezados ni el total? ¿Qué número lleva cada una?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco gastos. Luz 40, agua 15, luz 35, internet 30 y agua 10.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tipo",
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
                    "valor": "luz"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "agua"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "luz"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "internet"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "agua"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ]
              ],
              "nombre": "gastos"
            }
          ]
        },
        "tipo": "datos"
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
                "value": "tabla dinámica"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (PivotTable) es un resumen que Excel calcula a partir de una tabla: junta las filas que tienen el mismo valor en una columna y hace una cuenta con cada grupo. No cambia los datos de los que sale."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "A cada columna de la tabla original la llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "campo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (field). Para empezar bastan dos decisiones:"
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
                    "value": "Qué campo forma los grupos. Va al área Filas (Rows)."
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
                    "value": "Qué campo se calcula. Va al área Valores (Values). Si son números, Excel los suma."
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
                        "value": "Haz clic en la pestaña Sales (ventas) y después en A2, una celda de la tabla tSales. Sus datos no van a cambiar, así que no hace falta una copia."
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
                        "value": "En la pestaña Insertar (Insert) de la cinta, pulsa Tabla dinámica, el primer botón. Si se abre una lista, elige De una tabla o rango:"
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
              "descripcion": "La pestaña Insertar elegida en la cinta. Debajo, resaltados, el botón Tabla dinámica y la opción De una tabla o rango de su lista. La lista puede tener más opciones.",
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
                  "elegido": "Insertar",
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
                  "valor": "Tabla dinámica ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "De una tabla o rango",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "De una tabla o rango"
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
                        "value": "Aparece este cuadro. Comprueba que pone tSales y que está elegida Nueva hoja de cálculo (New Worksheet):"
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
                "id": "excel-crear-tabla-dinamica",
                "nombre": "Excel · Crear tabla dinámica",
                "plantilla": "\"titulo\" \"rango\" \"destino\" \"celda\" \"botones\""
              },
              "descripcion": "El cuadro para crear la tabla dinámica. El campo Tabla o rango dice tSales. Está elegida la opción Nueva hoja de cálculo. Abajo están los botones Aceptar y Cancelar.",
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "◉ Nueva hoja de cálculo",
                    "○ Hoja de cálculo existente"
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
                        "value": "Pulsa Aceptar (OK). Excel añade una hoja vacía. Haz doble clic en su pestaña, abajo, escribe Resumen y pulsa Entrar."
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
                        "value": "A la derecha está el panel Campos de tabla dinámica (PivotTable Fields). Si no lo ves, haz clic en A3. En la lista de campos, marca el cuadrito de status (estado) y luego el de amount (importe). El panel queda así:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica. Arriba, los nueve campos de tSales, con status y amount marcados. Abajo, las cuatro áreas. Filtros y Columnas están vacías. Filas, resaltada, tiene status, y Valores, resaltada, tiene Suma de amount.",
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
                  "valor": "Campos de tabla dinámica"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "campos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título, con un cuadrito por campo",
                  "elegido": null,
                  "en": "Field List",
                  "es": "Lista de campos",
                  "id": "campos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "☐ order_id",
                    "☐ order_date",
                    "☐ customer_id",
                    "☐ product_id",
                    "☐ quantity",
                    "☐ unit_price",
                    "☑ status",
                    "☐ channel",
                    "☑ amount"
                  ]
                },
                {
                  "activa": null,
                  "area": "filtros",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del panel, arriba a la izquierda",
                  "elegido": null,
                  "en": "Filters",
                  "es": "Filtros",
                  "id": "filtros",
                  "prefijo": "Filtros",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "columnas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Filtros",
                  "elegido": null,
                  "en": "Columns",
                  "es": "Columnas",
                  "id": "columnas",
                  "prefijo": "Columnas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "filas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Filtros",
                  "elegido": null,
                  "en": "Rows",
                  "es": "Filas",
                  "id": "filas",
                  "prefijo": "Filas",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "status"
                },
                {
                  "activa": null,
                  "area": "valores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Columnas",
                  "elegido": null,
                  "en": "Values",
                  "es": "Valores",
                  "id": "valores",
                  "prefijo": "Valores",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Suma de amount"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "No has elegido el área: Excel lleva los campos de texto a Filas y los de números a Valores."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/tablas-dinamicas/definicion/1",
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
              "descripcion": "La hoja Resumen, que está antes de Sales. La tabla dinámica ocupa A3:B7. Tiene una fila por estado. Cancelled suma 600, completed 1200 y pending 300. La última fila, Total general, suma 2100.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": true,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1200"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "pending"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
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
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "A3",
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
                  "valor": "Etiquetas de fila"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                        "value": "cancelled (cancelados) suma 600, completed (completados) 1200 y pending (pendientes) 300."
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
                        "value": "Excel ha encontrado los tres estados y los ha puesto en orden alfabético."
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
                        "value": "Total general (Grand Total) suma todos los pedidos: 2100."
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
                "value": "Mientras tengas elegida una celda del resumen, la cinta muestra una pestaña más: Analizar tabla dinámica (PivotTable Analyze). Ahí están las opciones que solo sirven para tablas dinámicas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda la hoja Resumen. Las demás fichas de este grupo empiezan con ella, tal como está en la figura."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ventas por estado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Resumen quieres las ventas de cada canal en lugar de cada estado. Haz clic en A4, quita la marca de status en el panel y marca channel (canal). ¿Qué filas salen y cuánto suma cada una? ¿Cambia el total?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los ocho pedidos con su canal y su importe. Online tiene 200, 600, 300, 200 y 100. Store tiene 300, 100 y 300.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "channel",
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
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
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
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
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
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "pedidos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, quita la marca de channel y vuelve a marcar status. Resumen queda como en el ejemplo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "tabla-dinamica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Querer corregir un dato en el resumen. Si un importe está mal, no puedes escribir encima de su suma: Excel no deja cambiar los números que calcula una tabla dinámica. Corrige el pedido en Sales y pide después a la tabla dinámica que lea los datos otra vez, como enseña la ficha «Actualizar y cambiar origen»."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes tickets de compra mezclados. Los separas en montones, uno por tienda, y apuntas cuánto suma cada montón. Los tickets siguen iguales; lo nuevo es la hoja con las sumas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro tickets, dos de la tienda norte, de 10 y 30, y dos de la tienda sur, de 20 y 5. En la hoja con las sumas, norte tiene 40 y sur tiene 25.",
          "operacion": "separar los tickets por tienda y sumar cada montón",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tienda",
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
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "tickets"
            },
            {
              "columnas": [
                {
                  "nombre": "tienda",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "norte"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sur"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ]
              ],
              "nombre": "hoja con las sumas"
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
            "value": "A resumir una tabla por grupos sin escribir ninguna fórmula."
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
            "value": "Quieres saber cuánto suman los pedidos de cada estado: completados, cancelados y pendientes. Con fórmulas necesitas una por estado, y antes tienes que averiguar qué estados hay. Si después te piden lo mismo por canal de venta, empiezas de nuevo."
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
            "value": "Di la pregunta en voz alta: «cuánto importe hay por cada estado». Lo que va detrás de «por cada» es lo que pones en Filas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Puedes borrar un resumen sin perder ni un pedido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/create-a-pivottable-to-analyze-worksheet-data",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres, una por tipo: agua 25, internet 30 y luz 75. El total general es 130."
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
          "descripcion": "La tabla dinámica de la hoja Resumen, ahora con dos grupos. Online suma 1400 y Store 700. El total general sigue siendo 2100.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "dinamica": "A3:B6",
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Resumen",
            "propuesta": null,
            "relleno": null,
            "rows": [
              {
                "cells": [
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": true,
                    "propuesta": false,
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "Etiquetas de fila"
                  },
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Suma de amount"
                  }
                ],
                "fija": false,
                "number": 3
              },
              {
                "cells": [
                  {
                    "dinamica": "rotulo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A4",
                    "selected": true,
                    "tabla": null,
                    "value": "Online"
                  },
                  {
                    "dinamica": "valor",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": null,
                    "value": "1400"
                  }
                ],
                "fija": false,
                "number": 4
              },
              {
                "cells": [
                  {
                    "dinamica": "rotulo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A5",
                    "selected": false,
                    "tabla": null,
                    "value": "Store"
                  },
                  {
                    "dinamica": "valor",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
                    "tabla": null,
                    "value": "700"
                  }
                ],
                "fija": false,
                "number": 5
              },
              {
                "cells": [
                  {
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A6",
                    "selected": false,
                    "tabla": null,
                    "value": "Total general"
                  },
                  {
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "2100"
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "A4",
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
              "valor": "A4"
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
              "valor": "Online"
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
              "activa": "Resumen",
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
                "Resumen",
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
            "value": "Salen dos filas. Online (por internet) suma 200 + 600 + 300 + 200 + 100 = 1400. Store (en tienda) suma 300 + 100 + 300 = 700. El total sigue en 2100: son los mismos ocho pedidos, repartidos de otra forma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "tabla dinámica",
      "tablas dinámicas",
      "Campos de tabla dinámica",
      "Etiquetas de fila",
      "Total general",
      "Analizar tabla dinámica"
    ],
    "titulo": "Tablas dinámicas"
  },
  "analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pones los campos al revés: channel en Filas y status en Columnas. ¿Cambia el 800? ¿Dónde lo encuentras?"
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
            "value": "El panel Campos de tabla dinámica (PivotTable Fields) tiene cuatro áreas. Cada una coloca el campo en un sitio del resumen:"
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
                    "value": "Filas (Rows): un grupo por fila, en el lado izquierdo."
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
                    "value": "Columnas (Columns): un grupo por columna, arriba."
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
                    "value": "Valores (Values): la cuenta de cada cruce."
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
                    "value": "Filtros (Filters): una lista encima del resumen. Solo entran en las cuentas los datos que elijas en ella."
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
            "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
            "id": "excel-campos-de-tabla-dinamica",
            "nombre": "Excel · panel Campos de tabla dinámica",
            "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
          },
          "descripcion": "Las cuatro áreas del panel, vacías y resaltadas. Arriba, Filtros a la izquierda y Columnas a la derecha. Abajo, Filas a la izquierda y Valores a la derecha.",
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
              "valor": "Campos de tabla dinámica"
            },
            {
              "activa": null,
              "area": "pestanas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Pane tabs",
              "es": "Pestañas del panel",
              "id": "pestanas-del-panel",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "campos",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título, con un cuadrito por campo",
              "elegido": null,
              "en": "Field List",
              "es": "Lista de campos",
              "id": "campos",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "filtros",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del panel, arriba a la izquierda",
              "elegido": null,
              "en": "Filters",
              "es": "Filtros",
              "id": "filtros",
              "prefijo": "Filtros",
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "columnas",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha de Filtros",
              "elegido": null,
              "en": "Columns",
              "es": "Columnas",
              "id": "columnas",
              "prefijo": "Columnas",
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "filas",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Filtros",
              "elegido": null,
              "en": "Rows",
              "es": "Filas",
              "id": "filas",
              "prefijo": "Filas",
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "valores",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Columnas",
              "elegido": null,
              "en": "Values",
              "es": "Valores",
              "id": "valores",
              "prefijo": "Valores",
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": ""
            }
          ]
        },
        "tipo": "interfaz"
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
                        "value": "Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha."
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
                        "value": "En la lista de campos del panel, pon el ratón sobre channel (canal). Mantén pulsado el botón, arrástralo hasta el área Columnas y suéltalo:"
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
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel con tres campos marcados, status, channel y amount. En las áreas, Filtros está vacía; Columnas, resaltada, tiene channel; Filas tiene status, y Valores tiene Suma de amount.",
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
                  "valor": "Campos de tabla dinámica"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "campos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título, con un cuadrito por campo",
                  "elegido": null,
                  "en": "Field List",
                  "es": "Lista de campos",
                  "id": "campos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "☐ order_id",
                    "☐ order_date",
                    "☐ customer_id",
                    "☐ product_id",
                    "☐ quantity",
                    "☐ unit_price",
                    "☑ status",
                    "☑ channel",
                    "☑ amount"
                  ]
                },
                {
                  "activa": null,
                  "area": "filtros",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del panel, arriba a la izquierda",
                  "elegido": null,
                  "en": "Filters",
                  "es": "Filtros",
                  "id": "filtros",
                  "prefijo": "Filtros",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "columnas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Filtros",
                  "elegido": null,
                  "en": "Columns",
                  "es": "Columnas",
                  "id": "columnas",
                  "prefijo": "Columnas",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "channel"
                },
                {
                  "activa": null,
                  "area": "filas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Filtros",
                  "elegido": null,
                  "en": "Rows",
                  "es": "Filas",
                  "id": "filas",
                  "prefijo": "Filas",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "status"
                },
                {
                  "activa": null,
                  "area": "valores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Columnas",
                  "elegido": null,
                  "en": "Values",
                  "es": "Valores",
                  "id": "valores",
                  "prefijo": "Valores",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Suma de amount"
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros/1",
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
              "descripcion": "La tabla dinámica ocupa ahora A3:D8. Hay una columna para Online, otra para Store y otra para el total. Cancelled tiene 600 en Online y nada en Store. Completed tiene 800 y 400. Pending no tiene nada en Online y tiene 300 en Store. Los totales de abajo son 1400, 700 y 2100.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "dinamica": "A3:D8",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "ocupa": 3,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de columna"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": true,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "800"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "1200"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "pending"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": "700"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                  "valor": "A5"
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
                  "valor": "cancelled"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                "value": "Los 600 de cancelled (cancelados) están en la columna Online: todo lo cancelado era por internet. En completed (completados) hay 800 por internet y 400 en Store (tienda). C5 y B7 están vacías porque ningún pedido tiene esos dos valores a la vez."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Cruzar estado y canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora solo te interesan los pedidos de la tienda. Empieza con status en Filas y channel en Columnas, como en el ejemplo."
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
                    "value": "En el panel, arrastra channel desde Columnas hasta Filtros. Sobre el resumen, en A1, aparece channel, y en B1, una lista con el botón ▾."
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
                    "value": "Pulsa ese botón, elige Store y pulsa el botón de aceptar (OK)."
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
            "value": "¿Qué estados quedan y cuánto suman? ¿Por qué falta uno?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, quita el filtro: abre la lista de B1, elige la primera opción, (Todas) (All), y pulsa el botón de aceptar (OK). Después quita la marca de channel en la lista de campos. Resumen vuelve a tener los tres estados."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "areas-de-tabla-dinamica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner en Filas un campo que casi no se repite, como order_id, el número de pedido. Salen ocho filas, una por pedido, y no has resumido nada. Agrupa por campos con pocos valores que se repitan, como el estado, el canal o el producto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un horario de clases tiene las horas a un lado y los días arriba. Para saber qué toca, miras donde se cruzan. Con las ventas pasa igual: aquí las frutas están a un lado y los días arriba."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un cuadro con las frutas a un lado, pera y uva, y los días arriba, lunes y martes. Donde se cruzan uva y martes, resaltado, hay un 8.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fruta",
                  "resaltada": false
                },
                {
                  "nombre": "lunes",
                  "resaltada": false
                },
                {
                  "nombre": "martes",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "pera"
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
                    "valor": "uva"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  }
                ]
              ],
              "nombre": "ventas de fruta"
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
            "value": "A cruzar dos campos en una tabla dinámica y a elegir qué datos entran en ella."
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
            "value": "Ya sabes cuánto suma cada estado. Ahora te preguntan dónde se perdió más dinero en cancelaciones, por internet o en la tienda. La respuesta depende de dos campos a la vez, el estado y el canal."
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
            "value": "También puedes poner dos campos en Filas. Con status arriba y channel debajo, dentro de cada estado salen sus canales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el resumen queda demasiado ancho, pasa el campo de Columnas a Filas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/get-started/use-the-field-list-to-arrange-fields-in-a-pivottable",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No cambia: son los mismos pedidos. Está en la fila Online y la columna completed. Solo ha girado el resumen."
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
          "descripcion": "La hoja Resumen con el filtro encima. A1 dice channel y B1 dice Store, con el botón de su lista. Debajo, la tabla dinámica tiene dos estados. Completed suma 400 y pending 300. El total general es 700.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "dinamica": "A3:B6",
            "inmovilizadas": 0,
            "lista": "B1",
            "pestana": "Resumen",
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
                    "value": "channel"
                  },
                  {
                    "filtrada": false,
                    "lista": true,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": true,
                    "tabla": null,
                    "value": "Store"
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
              },
              {
                "cells": [
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": true,
                    "propuesta": false,
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "Etiquetas de fila"
                  },
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Suma de amount"
                  }
                ],
                "fija": false,
                "number": 3
              },
              {
                "cells": [
                  {
                    "dinamica": "rotulo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A4",
                    "selected": false,
                    "tabla": null,
                    "value": "completed"
                  },
                  {
                    "dinamica": "valor",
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
              },
              {
                "cells": [
                  {
                    "dinamica": "rotulo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A5",
                    "selected": false,
                    "tabla": null,
                    "value": "pending"
                  },
                  {
                    "dinamica": "valor",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
                    "selected": false,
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
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A6",
                    "selected": false,
                    "tabla": null,
                    "value": "Total general"
                  },
                  {
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "700"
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
              "valor": "Store"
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
              "activa": "Resumen",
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
                "Resumen",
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
            "value": "Quedan completed con 400 y pending con 300. En total, 700. Falta cancelled porque ningún pedido de la tienda se canceló: al filtrar, ese grupo se queda sin pedidos y Excel no lo dibuja."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Etiquetas de columna",
      "área de filtros"
    ],
    "titulo": "Filas, columnas y filtros"
  },
  "analisis-de-datos/excel/tablas-dinamicas/getpivotdata": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pones channel (canal) en el área Filtros y eliges Online (por internet) en B1. El resumen queda así. ¿Qué muestra D4?"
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
          "descripcion": "La tabla dinámica con el filtro Online en B1. Cancelled suma 600 y completed 800. El total general es 1400.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "dinamica": "A3:B6",
            "inmovilizadas": 0,
            "lista": "B1",
            "pestana": "Resumen",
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
                    "value": "channel"
                  },
                  {
                    "filtrada": false,
                    "lista": true,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": true,
                    "tabla": null,
                    "value": "Online"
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
              },
              {
                "cells": [
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": true,
                    "propuesta": false,
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "Etiquetas de fila"
                  },
                  {
                    "dinamica": "encabezado",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "Suma de amount"
                  }
                ],
                "fija": false,
                "number": 3
              },
              {
                "cells": [
                  {
                    "dinamica": "rotulo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A4",
                    "selected": false,
                    "tabla": null,
                    "value": "cancelled"
                  },
                  {
                    "dinamica": "valor",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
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
                    "dinamica": "rotulo",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A5",
                    "selected": false,
                    "tabla": null,
                    "value": "completed"
                  },
                  {
                    "dinamica": "valor",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B5",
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
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "A6",
                    "selected": false,
                    "tabla": null,
                    "value": "Total general"
                  },
                  {
                    "dinamica": "total",
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B6",
                    "selected": false,
                    "tabla": null,
                    "value": "1400"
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
              "valor": "Online"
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
              "activa": "Resumen",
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
                "Resumen",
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
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "GETPIVOTDATA"
          },
          {
            "type": "text",
            "value": " (IMPORTARDATOSDINAMICOS) busca un número dentro de una tabla dinámica por los nombres de sus grupos, no por su celda. Solo encuentra lo que la tabla dinámica muestra en ese momento."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En "
          },
          {
            "type": "inlineCode",
            "value": "=GETPIVOTDATA(\"amount\",$A$3,\"status\",\"completed\")"
          },
          {
            "type": "text",
            "value": " hay cuatro partes:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las cuatro partes, en orden. \"amount\" dice qué se calcula. $A$3, dónde está el resumen. \"status\", en qué campo buscar. \"completed\", qué grupo quieres.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "parte",
                  "resaltada": false
                },
                {
                  "nombre": "qué dice",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "\"amount\""
                  },
                  {
                    "resaltada": false,
                    "valor": "qué se calcula"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "$A$3"
                  },
                  {
                    "resaltada": false,
                    "valor": "dónde está el resumen"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "\"status\""
                  },
                  {
                    "resaltada": false,
                    "valor": "en qué campo buscar"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "\"completed\""
                  },
                  {
                    "resaltada": false,
                    "valor": "qué grupo quieres"
                  }
                ]
              ],
              "nombre": "partes de la fórmula"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los textos van entre comillas. "
          },
          {
            "type": "inlineCode",
            "value": "$A$3"
          },
          {
            "type": "text",
            "value": " puede ser cualquier celda de la tabla dinámica; los signos $ la dejan fija si copias la fórmula."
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
                        "value": "Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas». Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha."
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
                        "value": "Haz clic en D4, una celda vacía fuera de la tabla dinámica."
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
                        "value": "=GETPIVOTDATA(\"amount\",$A$3,\"status\",\"completed\")"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. En un Excel en español, el nombre es IMPORTARDATOSDINAMICOS. Si tu Excel separa con punto y coma, cambia las tres comas."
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
        "id": "analisis-de-datos/excel/tablas-dinamicas/getpivotdata/1",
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
              "descripcion": "La hoja Resumen. La tabla dinámica está en A3:B7 y completed suma 1200 en B5. D4, seleccionada, muestra 1200. La barra de fórmulas, resaltada, muestra la fórmula con GETPIVOTDATA.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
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
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "600"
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
                        "selected": true,
                        "tabla": null,
                        "value": "1200"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "pending"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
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
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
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
                  "valor": "D4"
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
                  "valor": "=GETPIVOTDATA(\"amount\",$A$3,\"status\",\"completed\")"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                "value": "D4 muestra 1200, el total de completed (completados). Aunque ese grupo cambie de fila, la fórmula lo encontrará por su nombre."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "No hace falta escribirla de memoria. Si escribes = en una celda de fuera y haces clic en B5, Excel suele escribir esta función por ti."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Extraer total completado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si pusiste el filtro de la pregunta anterior, quítalo: elige (Todas) en B1 y quita la marca de channel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con solo las dos primeras partes, la función devuelve el total general. Escribe en D5 la fórmula del total general y en D6 qué parte del total es lo completado. ¿Qué resultados esperas?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra D4, D5 y D6 (selecciónalas y pulsa la tecla Supr)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "getpivotdata",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pedir un grupo que no está a la vista. Con el mismo filtro, pending (pendientes) no aparece, porque su único pedido es de la tienda. Una fórmula que pida "
          },
          {
            "type": "inlineCode",
            "value": "\"pending\""
          },
          {
            "type": "text",
            "value": " muestra el error #REF! (#¡REF!). También ocurre si escribes mal el nombre del campo o del grupo. Comprueba que lo que pides se ve en la tabla dinámica y que está escrito igual."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/getpivotdata",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la biblioteca puedes pedir «el tercer libro del estante» o pedirlo por su título. Si alguien añade un libro, el tercero pasa a ser otro; el título sigue llevando al mismo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Hoy el tercer libro del estante es Recetas. Mañana se añade Cocina en el puesto 2, el tercero pasa a ser Cuentos y Recetas, resaltado, queda en el 4.",
          "operacion": "añadir un libro",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
                  "resaltada": false
                },
                {
                  "nombre": "libro",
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
                    "valor": "Atlas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cuentos"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Recetas"
                  }
                ]
              ],
              "nombre": "estante de hoy"
            },
            {
              "columnas": [
                {
                  "nombre": "puesto",
                  "resaltada": false
                },
                {
                  "nombre": "libro",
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
                    "valor": "Atlas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cocina"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cuentos"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4"
                  },
                  {
                    "resaltada": true,
                    "valor": "Recetas"
                  }
                ]
              ],
              "nombre": "estante de mañana"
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
            "value": "A usar en una fórmula un número concreto de una tabla dinámica."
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
            "value": "Quieres poner en otra celda el total de lo completado, que en el resumen está en B5. Puedes escribir "
          },
          {
            "type": "inlineCode",
            "value": "=B5"
          },
          {
            "type": "text",
            "value": ". Pero si filtras el resumen o aparece un estado nuevo, las filas pueden moverse. Entonces B5 enseña otro grupo, sin avisar."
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
            "value": "Si vas a usar el número en otro cálculo, pídelo por su nombre y no por su celda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quien filtra el resumen cambia también tu fórmula. Avisa junto al número de qué filtro depende."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/functions/getpivotdata-function",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion",
      "analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 800. La fórmula pide el total de completed que se ve en la tabla dinámica, y ahora solo cuenta los pedidos de Online."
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
                    "value": "En D5, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=GETPIVOTDATA(\"amount\",$A$3)"
                  },
                  {
                    "type": "text",
                    "value": " da 2100."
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
                    "value": "En D6, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=D4/D5"
                  },
                  {
                    "type": "text",
                    "value": " da 0.571428571, es decir, algo más del 57 %."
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
            "value": "La segunda es 1200 ÷ 2100. Si después filtras el resumen, D4, D5 y D6 cambian juntas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "GETPIVOTDATA",
      "IMPORTARDATOSDINAMICOS"
    ],
    "titulo": "GETPIVOTDATA"
  },
  "analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como": {
    "anticipa": [
      "actualizar-tabla-dinamica"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En B1 cambias el filtro a pending (pendientes). Solo hay un pedido pendiente, de Store y con importe 300. ¿Qué filas y qué porcentajes verás?"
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
            "value": "Mostrar valores como (Show Values As) cambia la forma de enseñar los números de una tabla dinámica después de sumarlos, contarlos o promediarlos. La opción % del total general (% of Grand Total) divide cada número entre el total general y lo muestra en porcentaje."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La misma lista tiene otras formas de comparar. Por ejemplo, Total en (Running Total In) suma cada fila a las anteriores: 10, 20 y 5 se ven como 10, 30 y 35."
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
                        "value": "Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha."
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
                        "value": "En las áreas del panel, arrastra status desde Filas hasta Filtros (Filters). En B1, pulsa el botón ▾, elige completed (completados) y pulsa el botón de aceptar (OK)."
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
                        "value": "En la lista de campos, marca channel (canal). Salen Online (por internet) con 800 y Store (en tienda) con 400."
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
                        "value": "Haz clic con el botón derecho en B4, donde está el 800. Elige Mostrar valores como y después % del total general:"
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
                "id": "excel-menu-contextual",
                "nombre": "Excel · menú del botón derecho",
                "plantilla": "\"celda\" \"elemento\" \"menu\" \"submenu\""
              },
              "descripcion": "El menú que sale al hacer clic derecho en B4, con algunas de sus opciones. Está elegida Mostrar valores como. Su segundo menú, resaltado, empieza por Sin cálculo y tiene elegida la opción % del total general.",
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
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B4"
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
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al ratón",
                  "elegido": "Mostrar valores como ▸",
                  "en": "Context Menu",
                  "es": "Menú contextual",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Copiar",
                    "Actualizar",
                    "Resumir valores por ▸",
                    "Mostrar valores como ▸"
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
                  "elegido": "% del total general",
                  "en": "Submenu",
                  "es": "Segundo menú",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Sin cálculo",
                    "% del total general",
                    "% del total de columnas",
                    "% del total de filas",
                    "Total en…",
                    "Más opciones…"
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
                "value": "La figura muestra solo algunas opciones; en tu menú hay más."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como/1",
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
              "descripcion": "La tabla dinámica con el filtro completed. Online tiene 66.67%, Store 33.33% y el total general 100.00%. El encabezado sigue diciendo Suma de amount.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B6",
                "inmovilizadas": 0,
                "lista": "B1",
                "pestana": "Resumen",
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
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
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
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": true,
                        "tabla": null,
                        "value": "66.67%"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "33.33%"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "100.00%"
                      }
                    ],
                    "fija": false,
                    "number": 6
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
                  "valor": "B4"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                "value": "Las ventas completadas suman 1200. Online es 800 ÷ 1200 × 100 = 66.67 y Store, 400 ÷ 1200 × 100 = 33.33. Las dos partes juntas dan 100."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El encabezado no cambia: por debajo sigue estando la misma suma, solo que ahora ves su parte del total."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Participación por canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres saber qué parte del importe de todos los pedidos es cada estado: cancelled (cancelados) 600, completed 1200 y pending 300."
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
                    "value": "Quita el filtro: abre la lista de B1, elige la primera opción, (Todas) (All), y pulsa el botón de aceptar (OK)."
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
                    "value": "Quita la marca de channel."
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
                    "value": "Coloca el campo que hace falta en Filas."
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
            "value": "¿Qué campo es? ¿Qué porcentajes saldrán?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, vuelve a ver las sumas: haz clic derecho en B4 y elige Mostrar valores como y Sin cálculo (No Calculation)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "mostrar-valores-como",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Comparar porcentajes de dos totales distintos. Store es el 100 % de lo pendiente y solo el 33.33 % de lo completado. Pero lo primero son 300 y lo segundo, 400. Un porcentaje más grande no significa más dinero. Antes de comparar, mira de qué total sale cada uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una pizza tiene 8 porciones. Ana come 6 y Luis, 2. Puedes decir «6 porciones» o «el 75 % de la pizza». Es la misma cantidad contada de otra forma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un porcentaje dice cuánto sería si el total fuera 100. Para calcularlo, divide la parte entre el total y multiplica por 100: 6 ÷ 8 × 100 = 75."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ana come 6 de las 8 porciones, el 75 %. Luis come 2, el 25 %. El total son 8 porciones, el 100 %.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "porciones",
                  "resaltada": false
                },
                {
                  "nombre": "parte",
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
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "75 %"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "25 %"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "100 %"
                  }
                ]
              ],
              "nombre": "pizza de 8 porciones"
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
            "value": "A ver los números de una tabla dinámica como parte del total, en porcentaje."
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
            "value": "De las ventas completadas, 800 son por internet y 400 en la tienda. Quieres decir en una reunión qué parte del total es cada una. Con un porcentaje se entiende enseguida, y no quieres calcularlo a mano cada vez."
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
            "value": "Al contar un porcentaje, di siempre de qué: «el 67 % de las ventas completadas»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para ver a la vez el dinero y el porcentaje, arrastra amount otra vez a Valores y cambia solo una de las dos columnas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/show-different-calculations-in-pivottable-value-fields",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion",
      "analisis-de-datos/excel/tablas-dinamicas/filas-columnas-y-filtros"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una fila, Store, con 100.00%, y el total general, también con 100.00%. Ese pedido es todo lo pendiente. El porcentaje se calcula sobre lo que deja pasar el filtro, no sobre todos los pedidos."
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
            "value": "Es status: arrástralo desde Filtros hasta Filas. El total general es 600 + 1200 + 300 = 2100."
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
                    "value": "cancelled: 600 ÷ 2100 × 100 = 28.57 %."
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
                    "value": "completed: 1200 ÷ 2100 × 100 = 57.14 %."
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
                    "value": "pending: 300 ÷ 2100 × 100 = 14.29 %."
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
            "value": "Las tres partes juntas dan 100 %."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "% del total general",
      "Mostrar valores como",
      "Sin cálculo"
    ],
    "titulo": "Mostrar valores como"
  },
  "analisis-de-datos/excel/tablas-dinamicas/segmentadores-y-escala-de-tiempo": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsas Store (tienda). De la tienda hay tres pedidos: dos completados, de 300 y 100, y uno pendiente, de 300. ¿Qué filas y qué total verás?"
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
                "value": "segmentación de datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (slicer) es un cuadro colocado sobre la hoja, con un botón por cada valor de un campo. Al pulsar un botón, la tabla dinámica se calcula solo con los datos de ese valor. Algunos la llaman segmentador."
          }
        ],
        "tipo": "texto"
      },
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
                "value": "escala de tiempo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (timeline) hace lo mismo con las fechas: eliges años, trimestres, meses o días."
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
                        "value": "Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha."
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
                        "value": "En la pestaña Insertar (Insert) de la cinta, pulsa Segmentación de datos (Slicer):"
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
              "descripcion": "La pestaña Insertar elegida en la cinta. Debajo, resaltado, el botón Segmentación de datos.",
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
                  "elegido": "Insertar",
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
                  "valor": "Segmentación de datos"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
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
                        "value": "Marca el cuadrito de channel (canal) y pulsa Aceptar (OK):"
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
                "id": "excel-insertar-segmentacion",
                "nombre": "Excel · Insertar segmentación de datos",
                "plantilla": "\"titulo\" \"campos\" \"botones\""
              },
              "descripcion": "El cuadro para insertar una segmentación, con un cuadrito por cada campo de tSales. Solo channel está marcado. Abajo, Aceptar y Cancelar.",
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
                  "valor": "Insertar segmentación de datos"
                },
                {
                  "activa": null,
                  "area": "campos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro, con un cuadrito por campo",
                  "elegido": null,
                  "en": "Fields",
                  "es": "Campos",
                  "id": "campos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☐ order_id",
                    "☐ order_date",
                    "☐ customer_id",
                    "☐ product_id",
                    "☐ quantity",
                    "☐ unit_price",
                    "☐ status",
                    "☑ channel",
                    "☐ amount"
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
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Sobre la hoja aparece un cuadro titulado channel. Pulsa Online (por internet):"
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
                "columnas": "minmax(0, 1fr) auto",
                "id": "excel-segmentacion",
                "nombre": "Excel · segmentación de datos",
                "plantilla": "\"campo borrar\" \"botones botones\""
              },
              "descripcion": "La segmentación de channel con sus dos botones, Online y Store. Está pulsado Online.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "campo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, como título",
                  "elegido": null,
                  "en": "Field",
                  "es": "Campo",
                  "id": "campo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "channel"
                },
                {
                  "activa": null,
                  "area": "borrar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba a la derecha",
                  "elegido": null,
                  "en": "Clear Filter",
                  "es": "Borrar filtro",
                  "id": "borrar",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Borrar filtro ✕"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del campo, uno por valor",
                  "elegido": "Online",
                  "en": "Slicer Buttons",
                  "es": "Botones de los valores",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Online",
                    "Store"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/tablas-dinamicas/segmentadores-y-escala-de-tiempo/1",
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
              "descripcion": "La tabla dinámica filtrada por Online. Cancelled suma 600 y completed 800. El total general es 1400. No aparece pending.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B6",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": true,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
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
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "A4",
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
                  "valor": "A4"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                "value": "Quedan los pedidos por internet: cancelled (cancelados) con 600 y completed (completados) con 800. En total, 1400. pending (pendientes) desaparece porque su único pedido es de la tienda."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El campo channel no está en ninguna área del panel. Una segmentación puede filtrar por un campo que el resumen no muestra."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Filtrar canal"
      }
    ],
    "ejercicio": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Quita el filtro del canal con el botón Borrar filtro (Clear Filter), arriba a la derecha de la segmentación."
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
                    "value": "Haz clic en A4 y pulsa Insertar escala de tiempo en Analizar tabla dinámica. Marca order_date (fecha del pedido) y pulsa Aceptar."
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
                    "value": "En la escala de tiempo, haz clic en FEB (febrero)."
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
            "value": "Estos son los pedidos de febrero. ¿Qué filas y qué total salen?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco pedidos de febrero. Cuatro están completados, con 300, 100, 200 y 100, y uno está pendiente, con 300.",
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
                    "resaltada": false,
                    "valor": "104"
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
                    "valor": "105"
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
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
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
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "pedidos de febrero"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, pulsa Borrar filtro en la escala de tiempo. Después haz clic en su borde y bórrala (tecla Supr). Haz lo mismo con la segmentación. Resumen vuelve a mostrar los tres estados."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "segmentacion-de-datos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que los botones filtran todo el libro. Una segmentación solo actúa sobre las tablas dinámicas a las que está conectada; al crearla, es solo la que tenías elegida. Si haces otra tabla dinámica con los mismos datos, seguirá mostrando todo. Para conectarla, haz clic en la segmentación, abre la pestaña Segmentación (Slicer) de la cinta, pulsa Conexiones de informe (Report Connections) y marca la otra tabla dinámica."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/segmentadores-y-escala-de-tiempo",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un ascensor pulsas el botón de un piso y queda encendido: cualquiera ve adónde vas. Aquí los botones son los valores de un campo, y solo se cuentan los datos del botón encendido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) auto",
            "id": "excel-segmentacion",
            "nombre": "Excel · segmentación de datos",
            "plantilla": "\"campo borrar\" \"botones botones\""
          },
          "descripcion": "Un cuadro con el título tienda y dos botones, norte y sur. Está pulsado sur. Arriba a la derecha hay un botón para borrar el filtro.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "campo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba, como título",
              "elegido": null,
              "en": "Field",
              "es": "Campo",
              "id": "campo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "tienda"
            },
            {
              "activa": null,
              "area": "borrar",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba a la derecha",
              "elegido": null,
              "en": "Clear Filter",
              "es": "Borrar filtro",
              "id": "borrar",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Borrar filtro ✕"
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del campo, uno por valor",
              "elegido": "sur",
              "en": "Slicer Buttons",
              "es": "Botones de los valores",
              "id": "botones",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "norte",
                "sur"
              ]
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
            "value": "La escala de tiempo se crea desde otra pestaña. Con una celda de la tabla dinámica elegida, abre Analizar tabla dinámica (PivotTable Analyze) y pulsa Insertar escala de tiempo (Insert Timeline). Solo te ofrece los campos con fechas; marca uno y acepta:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr) auto",
            "id": "excel-escala-de-tiempo",
            "nombre": "Excel · escala de tiempo",
            "plantilla": "\"campo borrar\" \"nivel nivel\" \"periodos periodos\""
          },
          "descripcion": "Una escala de tiempo del campo order_date. El nivel es MESES. Debajo, los meses en fila, con ENE elegido. Arriba a la derecha está el botón para borrar el filtro.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "campo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba, como título",
              "elegido": null,
              "en": "Date Field",
              "es": "Campo de fecha",
              "id": "campo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "order_date"
            },
            {
              "activa": null,
              "area": "borrar",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba a la derecha",
              "elegido": null,
              "en": "Clear Filter",
              "es": "Borrar filtro",
              "id": "borrar",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Borrar filtro ✕"
            },
            {
              "activa": null,
              "area": "nivel",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del campo",
              "elegido": null,
              "en": "Time Level",
              "es": "Nivel de tiempo",
              "id": "nivel",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "MESES ▾"
            },
            {
              "activa": null,
              "area": "periodos",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo, uno al lado de otro",
              "elegido": "ENE",
              "en": "Periods",
              "es": "Periodos",
              "id": "periodos",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "ENE",
                "FEB",
                "MAR",
                "ABR"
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
            "value": "Con el botón ▾ cambias entre años, trimestres, meses y días. Haz clic en un tramo para elegirlo, o arrastra para elegir varios seguidos."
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
            "value": "A filtrar una tabla dinámica con botones que quedan a la vista."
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
            "value": "Enseñas el resumen de ventas a otras personas. Te piden ver solo lo vendido por internet, después solo lo de la tienda y después todo. Abrir una lista cada vez es lento, y quien mira no sabe qué filtro está puesto."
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
            "value": "Si faltan pedidos en un resumen, mira primero si hay un botón pulsado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para elegir varios botones a la vez, mantén pulsada la tecla Ctrl."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/get-started/use-slicers-to-filter-data",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "completed con 400, pending con 300 y un total general de 700. cancelled no aparece: en la tienda no se canceló nada."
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
            "value": "completed suma 300 + 100 + 200 + 100 = 700 y pending, 300. El total general es 1000. cancelled no aparece, porque el pedido cancelado es de enero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "segmentación de datos",
      "segmentaciones de datos",
      "Segmentación de datos",
      "segmentadores",
      "Segmentadores",
      "escala de tiempo"
    ],
    "titulo": "Segmentadores y escala de tiempo"
  },
  "analisis-de-datos/excel/tablas-dinamicas/suma-recuento-y-promedio": {
    "anticipa": [
      "actualizar-tabla-dinamica",
      "mostrar-valores-como"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Repites los pasos y eliges Recuento. ¿Qué números verás en las tres filas y en el total general?"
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
            "value": "Cada campo del área Valores (Values) lleva una cuenta, que se elige en Resumir valores por (Summarize Values By). Las tres más usadas son:"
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
                    "value": "Suma (Sum): el total de los números del grupo."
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
                    "value": "Recuento (Count): cuántas filas del grupo tienen algo escrito en ese campo."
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
                    "value": "Promedio (Average): la suma dividida entre cuántos números hay."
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
            "value": "Si el campo tiene números, Excel empieza con la suma. Si encuentra texto, empieza con el recuento."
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
                        "value": "Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas». Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha."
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
                        "value": "Haz clic con el botón derecho en B4, un número de la tabla dinámica. En el menú, elige Resumir valores por y después Promedio:"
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
                "id": "excel-menu-contextual",
                "nombre": "Excel · menú del botón derecho",
                "plantilla": "\"celda\" \"elemento\" \"menu\" \"submenu\""
              },
              "descripcion": "El menú que sale al hacer clic derecho en B4, con algunas de sus opciones. Está elegida Resumir valores por. Su segundo menú, resaltado, ofrece Suma, Recuento, Promedio y Más opciones, con Promedio elegido.",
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
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B4"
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
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al ratón",
                  "elegido": "Resumir valores por ▸",
                  "en": "Context Menu",
                  "es": "Menú contextual",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Copiar",
                    "Actualizar",
                    "Resumir valores por ▸",
                    "Mostrar valores como ▸"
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
                  "elegido": "Promedio",
                  "en": "Submenu",
                  "es": "Segundo menú",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Suma",
                    "Recuento",
                    "Promedio",
                    "Más opciones…"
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
                "value": "La figura muestra solo algunas opciones; en tu menú hay más."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/tablas-dinamicas/suma-recuento-y-promedio/1",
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
              "descripcion": "La tabla dinámica con el encabezado Promedio de amount. Cancelled tiene 600, completed 200 y pending 300. El total general es 262.5.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Resumen",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Promedio de amount"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "cancelled"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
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
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "completed"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "pending"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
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
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "262.5"
                      }
                    ],
                    "fija": false,
                    "number": 7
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
                  "valor": "B4"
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
                  "valor": "600"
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
                  "activa": "Resumen",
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
                    "Resumen",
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
                        "value": "El encabezado dice ahora Promedio de amount, para que sepas qué cuenta ves."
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
                        "value": "Los seis pedidos completed (completados) suman 1200, y 1200 ÷ 6 = 200."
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
                        "value": "cancelled (cancelados) y pending (pendientes) tienen un pedido cada uno, así que su promedio es el importe de ese pedido."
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
                        "value": "El total general no suma los promedios. Es el promedio de los ocho pedidos: 2100 ÷ 8 = 262.5."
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
        "titulo": "Promedio por estado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿En qué canal vale más un pedido de promedio? En el panel, quita la marca de status y marca channel (canal). La cuenta debe estar en Promedio; si la cambiaste, vuelve a elegirlo. Calcula antes los dos números con estos datos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Online tiene 5 pedidos que suman 1400. Store, la tienda, tiene 3 pedidos que suman 700.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "channel",
                  "resaltada": false
                },
                {
                  "nombre": "pedidos",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Online"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "1400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "700"
                  }
                ]
              ],
              "nombre": "pedidos por canal"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, vuelve a poner la suma y a agrupar por estado. Haz clic derecho en B4 y elige Resumir valores por y Suma. Después quita la marca de channel y marca status."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "resumir-valores-por",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que ves una suma cuando es un recuento. Marcas un campo de importes, aparecen números pequeños y el encabezado dice «Recuento de…». Excel ha encontrado texto en esa columna, por ejemplo un importe escrito como «300 pesos». Corrígelo en la tabla original. Después actualiza el resumen, con clic derecho y Actualizar (Refresh), y elige Suma en Resumir valores por."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/tablas-dinamicas/suma-recuento-y-promedio",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con las mismas tres compras puedes contestar tres preguntas distintas. Cambia la cuenta, no las compras."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres compras de 10, 20 y 60. En total son 90, hay 3 compras y cada una vale 30 de promedio.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "compra",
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
                    "valor": "pan"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "fruta"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "zapatos"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ]
              ],
              "nombre": "compras"
            },
            {
              "columnas": [
                {
                  "nombre": "pregunta",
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
                    "valor": "¿cuánto en total?"
                  },
                  {
                    "resaltada": false,
                    "valor": "90"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "¿cuántas compras?"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "¿cuánto cada una?"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ]
              ],
              "nombre": "tres cuentas"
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
            "value": "A cambiar la cuenta que hace una tabla dinámica: sumar, contar o sacar el promedio."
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
            "value": "Los pedidos completados suman 1200, pero son muchos. Quieres saber cuánto vale un pedido normal de cada estado. Una suma no lo dice: cuantos más pedidos hay, más grande es."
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
            "value": "Lee el encabezado antes que los números: dice qué cuenta estás mirando."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un promedio alto con un solo pedido detrás dice poco. Mira también el recuento."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/calculate-values-in-a-pivottable",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "cancelled 1, completed 6 y pending 1. El total general es 8: todos los pedidos. Aquí ya no se lee dinero, sino cuántos pedidos hay."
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
            "value": "Online: 1400 ÷ 5 = 280. Store: 700 ÷ 3 = 233.33, con más decimales en la hoja. Vale más un pedido de Online. El total general sigue en 262.5, porque los ocho pedidos son los mismos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Resumir valores por",
      "Promedio de amount",
      "Recuento de amount"
    ],
    "titulo": "Suma, recuento y promedio"
  }
};
