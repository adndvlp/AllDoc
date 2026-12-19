// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/libro-hojas-y-celdas/celda": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué celda está justo debajo de B3? ¿Y justo a su derecha?"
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
            "value": "Una celda es la casilla que se forma donde se cruzan una fila y una columna de una hoja. Su dirección, que la documentación oficial de Excel llama referencia de celda, se escribe con la letra de la columna seguida del número de la fila. Por ejemplo, la celda donde se cruzan la columna B y la fila 3 es B3. La letra va siempre primero."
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
                "value": "En la hoja Sales quieres llegar a la celda A2, la del primer número de pedido. Haz clic en el cuadro de nombres (Name Box), arriba a la izquierda, encima de la columna A. Borra lo que tenga, escribe A2 y pulsa la tecla Entrar (Enter), la que confirma lo que acabas de escribir. Recuerda que basta con seguir la maqueta si no tienes Excel."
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
              "descripcion": "Excel muestra la hoja Sales con A1 seleccionada. En el cuadro de nombres, resaltado, está escrito A2, antes de pulsar Entrar.",
              "hoja": {
                "columns": [
                  "A"
                ],
                "pestana": "Sales",
                "rows": [
                  {
                    "cells": [
                      {
                        "ref": "A1",
                        "selected": true,
                        "value": "order_id"
                      }
                    ],
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "ref": "A2",
                        "selected": false,
                        "value": "101"
                      }
                    ],
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "ref": "A3",
                        "selected": false,
                        "value": "102"
                      }
                    ],
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "ref": "A4",
                        "selected": false,
                        "value": "103"
                      }
                    ],
                    "number": 4
                  }
                ],
                "selection": "A1"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": true,
                  "valor": "A2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": false,
                  "resaltada": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Sales",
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
                  "cuadricula": false,
                  "donde": "abajo del todo",
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/libro-hojas-y-celdas/celda/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Excel selecciona la celda A2, que contiene 101. La celda seleccionada se marca con un borde y su dirección queda en el cuadro de nombres."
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
              "descripcion": "Ahora está seleccionada la celda A2, que contiene 101, y el cuadro de nombres muestra A2.",
              "hoja": {
                "columns": [
                  "A"
                ],
                "pestana": "Sales",
                "rows": [
                  {
                    "cells": [
                      {
                        "ref": "A1",
                        "selected": false,
                        "value": "order_id"
                      }
                    ],
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "ref": "A2",
                        "selected": true,
                        "value": "101"
                      }
                    ],
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "ref": "A3",
                        "selected": false,
                        "value": "102"
                      }
                    ],
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "ref": "A4",
                        "selected": false,
                        "value": "103"
                      }
                    ],
                    "number": 4
                  }
                ],
                "selection": "A2"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": true,
                  "valor": "A2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": false,
                  "resaltada": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Sales",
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
                  "cuadricula": false,
                  "donde": "abajo del todo",
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                "value": "Llegas a A2 porque Excel lee la letra como columna y el número como fila, igual que tú. El cuadro se llama «de nombres» porque también puede mostrar nombres que pongas a las celdas; por ahora te enseña su dirección."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ir a una celda con el cuadro de nombres"
      },
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Ahora haces el camino inverso. En la hoja Products, price significa precio. Haz clic en el precio del Cable, que es 50, y mira el cuadro de nombres."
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
              "descripcion": "Excel muestra la hoja Products con la celda del precio del Cable seleccionada. Contiene 50, y el cuadro de nombres, resaltado, muestra D4.",
              "hoja": {
                "columns": [
                  "B",
                  "C",
                  "D"
                ],
                "pestana": "Products",
                "rows": [
                  {
                    "cells": [
                      {
                        "ref": "B1",
                        "selected": false,
                        "value": "product_name"
                      },
                      {
                        "ref": "C1",
                        "selected": false,
                        "value": "category"
                      },
                      {
                        "ref": "D1",
                        "selected": false,
                        "value": "price"
                      }
                    ],
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "ref": "B2",
                        "selected": false,
                        "value": "Mouse"
                      },
                      {
                        "ref": "C2",
                        "selected": false,
                        "value": "Electronics"
                      },
                      {
                        "ref": "D2",
                        "selected": false,
                        "value": "100"
                      }
                    ],
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "ref": "B3",
                        "selected": false,
                        "value": "Monitor"
                      },
                      {
                        "ref": "C3",
                        "selected": false,
                        "value": "Electronics"
                      },
                      {
                        "ref": "D3",
                        "selected": false,
                        "value": "300"
                      }
                    ],
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "ref": "B4",
                        "selected": false,
                        "value": "Cable"
                      },
                      {
                        "ref": "C4",
                        "selected": false,
                        "value": "Accessories"
                      },
                      {
                        "ref": "D4",
                        "selected": true,
                        "value": "50"
                      }
                    ],
                    "number": 4
                  }
                ],
                "selection": "D4"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": true,
                  "valor": "D4"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": false,
                  "resaltada": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Sales",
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
                  "cuadricula": false,
                  "donde": "abajo del todo",
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/libro-hojas-y-celdas/celda/2",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "El cuadro de nombres muestra D4. El precio está en la columna D, porque su título price está en D1, y el Cable ocupa la fila 4. El cuadro de nombres siempre enseña la dirección de la celda seleccionada, así que te ahorra contar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer la dirección en el cuadro de nombres"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Customers escribes C5 en el cuadro de nombres y pulsas Entrar. ¿Qué contiene la celda que queda seleccionada? ¿Qué escribirías para seleccionar el nombre de Marta? La maqueta empieza en la columna B."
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
          "descripcion": "Excel muestra la hoja Customers. En las columnas B y C están los títulos name y country, y en las filas 2 a 6 los clientes Ana, Luis, Marta, Leo y Eva con su país.",
          "hoja": {
            "columns": [
              "B",
              "C"
            ],
            "pestana": "Customers",
            "rows": [
              {
                "cells": [
                  {
                    "ref": "B1",
                    "selected": true,
                    "value": "name"
                  },
                  {
                    "ref": "C1",
                    "selected": false,
                    "value": "country"
                  }
                ],
                "number": 1
              },
              {
                "cells": [
                  {
                    "ref": "B2",
                    "selected": false,
                    "value": "Ana"
                  },
                  {
                    "ref": "C2",
                    "selected": false,
                    "value": "Mexico"
                  }
                ],
                "number": 2
              },
              {
                "cells": [
                  {
                    "ref": "B3",
                    "selected": false,
                    "value": "Luis"
                  },
                  {
                    "ref": "C3",
                    "selected": false,
                    "value": "Mexico"
                  }
                ],
                "number": 3
              },
              {
                "cells": [
                  {
                    "ref": "B4",
                    "selected": false,
                    "value": "Marta"
                  },
                  {
                    "ref": "C4",
                    "selected": false,
                    "value": "Spain"
                  }
                ],
                "number": 4
              },
              {
                "cells": [
                  {
                    "ref": "B5",
                    "selected": false,
                    "value": "Leo"
                  },
                  {
                    "ref": "C5",
                    "selected": false,
                    "value": ""
                  }
                ],
                "number": 5
              },
              {
                "cells": [
                  {
                    "ref": "B6",
                    "selected": false,
                    "value": "Eva"
                  },
                  {
                    "ref": "C6",
                    "selected": false,
                    "value": "Mexico"
                  }
                ],
                "number": 6
              }
            ],
            "selection": "B1"
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "cuadricula": false,
              "donde": "arriba del todo",
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "propio": true,
              "resaltada": false,
              "valor": "ventas.xlsx - Excel"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "cuadricula": false,
              "donde": "debajo de la barra de título",
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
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
              "cuadricula": false,
              "donde": "a la izquierda de la barra de fórmulas",
              "en": "Name Box",
              "es": "Cuadro de nombres",
              "id": "cuadro-de-nombres",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": "B1"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "cuadricula": false,
              "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "propio": false,
              "resaltada": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "cuadricula",
              "boton": null,
              "cuadricula": true,
              "donde": "en el centro",
              "en": "Grid",
              "es": "Cuadrícula",
              "id": "cuadricula",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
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
              "cuadricula": false,
              "donde": "debajo de la cuadrícula, a la izquierda",
              "en": "Sheet Tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "propio": true,
              "resaltada": false,
              "valor": [
                "Sales",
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
              "cuadricula": false,
              "donde": "abajo del todo",
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "barra-de-estado",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": "Listo"
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "celda",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Contar las filas desde el primer dato en lugar de leer su número. En la hoja Pedidos, quien busca la cantidad del primer pedido piensa «primera fila» y escribe B1. Pero B1 contiene el título Cantidad, no un dato, porque la fila 1 está ocupada por los títulos. El primer pedido está en la fila 2, así que su cantidad es B2. La corrección es leer el número que aparece a la izquierda de la fila, sin contar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/celda",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada casilla de una hoja se llama celda. Su dirección es la letra de su columna seguida del número de su fila. Funciona como una esquina, que queda señalada por las dos calles que se cruzan en ella, pero con un orden fijo: primero la letra y después el número. B3 es la casilla donde se cruzan la columna B y la fila 3."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "A",
            "B",
            "C"
          ],
          "count": 1,
          "description": "La celda marcada está donde se cruzan la columna B y la fila 3. Su dirección es B3 y contiene 1.",
          "rows": [
            {
              "cells": [
                {
                  "ref": "A1",
                  "selected": false,
                  "value": "Pedido"
                },
                {
                  "ref": "B1",
                  "selected": false,
                  "value": "Cantidad"
                },
                {
                  "ref": "C1",
                  "selected": false,
                  "value": "Precio"
                }
              ],
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "A2",
                  "selected": false,
                  "value": "101"
                },
                {
                  "ref": "B2",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "C2",
                  "selected": false,
                  "value": "100"
                }
              ],
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "A3",
                  "selected": false,
                  "value": "102"
                },
                {
                  "ref": "B3",
                  "selected": true,
                  "value": "1"
                },
                {
                  "ref": "C3",
                  "selected": false,
                  "value": "300"
                }
              ],
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "A4",
                  "selected": false,
                  "value": "103"
                },
                {
                  "ref": "B4",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "C4",
                  "selected": false,
                  "value": "300"
                }
              ],
              "number": 4
            }
          ],
          "selection": "B3",
          "sheet": "Pedidos"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dentro de una hoja no hay dos celdas con la misma dirección, porque cada columna y cada fila se cruzan en un solo punto. En otra hoja, B3 es otra celda, con su propio contenido."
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
            "value": "A encontrar una celda a partir de su dirección, por ejemplo B3, y a escribir la dirección de una celda que estás viendo."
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
            "value": "Si alguien te dice «el total está en la tercera casilla de la segunda columna», tienes que contar y es fácil equivocarse. Si te dice «está en B3», vas directo a ese lugar. Para hablar de un dato sin dudas, cada casilla de una hoja necesita un nombre corto que no se repita dentro de esa hoja."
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
            "value": "Columna primero, fila después: B3 y nunca 3B."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada dirección señala una única casilla de su hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El número de fila se lee en el borde izquierdo; no se cuenta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/glosario-de-excel-53b6ce43-1a9f-4ac2-a33c-d6f64ea2d1fc",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Debajo está B4: sigues en la misma columna, así que la letra no cambia, y bajas una fila, así que el número sube de 3 a 4. A la derecha está C3: sigues en la misma fila, así que el número no cambia, y pasas a la columna siguiente, de B a C."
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
            "value": "C5 está vacía: es la celda del país de Leo, porque la columna C guarda los países y Leo ocupa la fila 5, y ese dato no se escribió. Para seleccionar el nombre de Marta escribes B4, porque los nombres están en la columna B y Marta ocupa la fila 4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "celda",
      "celdas",
      "referencia de celda"
    ],
    "titulo": "Celda"
  },
  "analisis-de-datos/excel/libro-hojas-y-celdas/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creas un libro nuevo y le añades dos hojas con el botón del signo más que está junto a las pestañas. ¿Cuántos archivos tienes? ¿Cuántas hojas?"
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
            "value": "En Excel, cada archivo se llama libro. Cada libro tiene hojas, también llamadas hojas de cálculo, y se le pueden agregar tantas hojas como se quiera, o crear libros nuevos para separar los datos. Un libro nuevo empieza con una sola hoja. Al guardarlo, Excel pide un nombre y le añade la extensión xlsx, la de los libros de Excel."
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
                "value": "Abres el libro ventas.xlsx, el de la tienda de las fichas anteriores. La hoja que ves es Sales, que significa ventas, con los números de pedido en la columna A. Excel lo muestra en una ventana, el recuadro que ocupa la pantalla mientras trabajas. Mira dos zonas. Arriba del todo, la barra de título (Title Bar) muestra el nombre del archivo. Debajo de la cuadrícula, las pestañas de hoja (Sheet Tabs) muestran una pestaña por cada hoja del libro, seguidas del botón del signo más. Cuenta las pestañas, sin contar el signo más."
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
              "descripcion": "Excel con el libro ventas.xlsx abierto. La barra de título, resaltada, muestra ventas.xlsx. Las pestañas de hoja, resaltadas, son Sales, Customers, Products, Targets, Leads y Scratch; Sales es la hoja visible.",
              "hoja": {
                "columns": [
                  "A"
                ],
                "pestana": "Sales",
                "rows": [
                  {
                    "cells": [
                      {
                        "ref": "A1",
                        "selected": true,
                        "value": "order_id"
                      }
                    ],
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "ref": "A2",
                        "selected": false,
                        "value": "101"
                      }
                    ],
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "ref": "A3",
                        "selected": false,
                        "value": "102"
                      }
                    ],
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "ref": "A4",
                        "selected": false,
                        "value": "103"
                      }
                    ],
                    "number": 4
                  }
                ],
                "selection": "A1"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": true,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "A1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": false,
                  "resaltada": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Sales",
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
                  "cuadricula": false,
                  "donde": "abajo del todo",
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/libro-hojas-y-celdas/definicion/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "El libro ventas.xlsx tiene seis hojas: Sales, Customers, Products, Targets, Leads y Scratch. Son seis porque hay seis pestañas y cada pestaña corresponde a una hoja; el signo más no es una hoja, es el botón para añadir otra. Las seis están dentro de un único archivo, ventas.xlsx, así que al guardarlo se guardan todas a la vez."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar las hojas de un libro"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Abres un libro llamado tienda.xlsx y ves estas pestañas. ¿Cuántas hojas tiene? ¿Cuántos archivos son? Si añades una hoja para abril, ¿cuántas tendrá?"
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
          "descripcion": "Excel con el libro tienda.xlsx abierto en la hoja Enero, que anota las ventas de cada día. Las pestañas de hoja, resaltadas, son Enero, Febrero, Marzo y Resumen, seguidas del botón del signo más.",
          "hoja": {
            "columns": [
              "A",
              "B"
            ],
            "pestana": "Enero",
            "rows": [
              {
                "cells": [
                  {
                    "ref": "A1",
                    "selected": true,
                    "value": "Día"
                  },
                  {
                    "ref": "B1",
                    "selected": false,
                    "value": "Ventas"
                  }
                ],
                "number": 1
              },
              {
                "cells": [
                  {
                    "ref": "A2",
                    "selected": false,
                    "value": "1"
                  },
                  {
                    "ref": "B2",
                    "selected": false,
                    "value": "200"
                  }
                ],
                "number": 2
              },
              {
                "cells": [
                  {
                    "ref": "A3",
                    "selected": false,
                    "value": "2"
                  },
                  {
                    "ref": "B3",
                    "selected": false,
                    "value": "150"
                  }
                ],
                "number": 3
              }
            ],
            "selection": "A1"
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "cuadricula": false,
              "donde": "arriba del todo",
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "propio": true,
              "resaltada": false,
              "valor": "tienda.xlsx - Excel"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "cuadricula": false,
              "donde": "debajo de la barra de título",
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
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
              "cuadricula": false,
              "donde": "a la izquierda de la barra de fórmulas",
              "en": "Name Box",
              "es": "Cuadro de nombres",
              "id": "cuadro-de-nombres",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": "A1"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "cuadricula": false,
              "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "propio": false,
              "resaltada": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "cuadricula",
              "boton": null,
              "cuadricula": true,
              "donde": "en el centro",
              "en": "Grid",
              "es": "Cuadrícula",
              "id": "cuadricula",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": null
            },
            {
              "activa": "Enero",
              "area": "pestanas",
              "boton": {
                "en": "New Sheet",
                "es": "Nueva hoja",
                "texto": "+"
              },
              "cuadricula": false,
              "donde": "debajo de la cuadrícula, a la izquierda",
              "en": "Sheet Tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "propio": true,
              "resaltada": true,
              "valor": [
                "Enero",
                "Febrero",
                "Marzo",
                "Resumen"
              ]
            },
            {
              "activa": null,
              "area": "estado",
              "boton": null,
              "cuadricula": false,
              "donde": "abajo del todo",
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "barra-de-estado",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": "Listo"
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "libro",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Crear un libro nuevo cuando lo que querías era una hoja nueva. Quien quiere separar los clientes de los pedidos hace clic en Archivo (File), la primera palabra de la cinta de opciones, que es la franja de botones bajo la barra de título. Después elige Nuevo (New) y Libro en blanco (Blank workbook). Así Excel crea otro libro, vacío y separado del primero: sus pestañas ya no muestran Sales ni las demás hojas. Al guardar, los clientes acaban en otro archivo. Para añadir una hoja al mismo libro se usa el botón del signo más, al final de las pestañas de hoja."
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
          "descripcion": "Excel con el libro ventas.xlsx y dos zonas resaltadas. En la cinta de opciones, la palabra Archivo es el comienzo del camino que crea otro libro. Al final de las pestañas de hoja, el botón del signo más añade una hoja a este mismo libro.",
          "hoja": {
            "columns": [
              "A"
            ],
            "pestana": "Sales",
            "rows": [
              {
                "cells": [
                  {
                    "ref": "A1",
                    "selected": true,
                    "value": "order_id"
                  }
                ],
                "number": 1
              },
              {
                "cells": [
                  {
                    "ref": "A2",
                    "selected": false,
                    "value": "101"
                  }
                ],
                "number": 2
              },
              {
                "cells": [
                  {
                    "ref": "A3",
                    "selected": false,
                    "value": "102"
                  }
                ],
                "number": 3
              },
              {
                "cells": [
                  {
                    "ref": "A4",
                    "selected": false,
                    "value": "103"
                  }
                ],
                "number": 4
              }
            ],
            "selection": "A1"
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "cuadricula": false,
              "donde": "arriba del todo",
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "propio": true,
              "resaltada": false,
              "valor": "ventas.xlsx - Excel"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "cuadricula": false,
              "donde": "debajo de la barra de título",
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "propio": false,
              "resaltada": true,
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
              "cuadricula": false,
              "donde": "a la izquierda de la barra de fórmulas",
              "en": "Name Box",
              "es": "Cuadro de nombres",
              "id": "cuadro-de-nombres",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": "A1"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "cuadricula": false,
              "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "propio": false,
              "resaltada": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "cuadricula",
              "boton": null,
              "cuadricula": true,
              "donde": "en el centro",
              "en": "Grid",
              "es": "Cuadrícula",
              "id": "cuadricula",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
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
              "cuadricula": false,
              "donde": "debajo de la cuadrícula, a la izquierda",
              "en": "Sheet Tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "propio": true,
              "resaltada": true,
              "valor": [
                "Sales",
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
              "cuadricula": false,
              "donde": "abajo del todo",
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "barra-de-estado",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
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
            "value": "En la maqueta, la cinta resaltada es donde empieza el camino equivocado, el de Archivo, y las pestañas resaltadas son donde está el correcto, el signo más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un libro es el archivo de Excel, y funciona como un cuaderno: el cuaderno es uno solo, tiene varias hojas y en cada hoja se escribe en casillas. Al guardar el libro se guardan juntas todas sus hojas. Y como un cuaderno recién comprado, un libro recién creado trae una sola hoja: las demás se añaden cuando hacen falta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El libro ventas.xlsx contiene las hojas Sales, Customers y Products, entre otras. Cada hoja contiene sus propias celdas, como A2 con 101 en Sales o B2 con Ana en Customers.",
          "pasos": [],
          "raices": [
            {
              "hijos": [
                {
                  "hijos": [
                    {
                      "hijos": [],
                      "rotulo": "Celda A1 · order_id"
                    },
                    {
                      "hijos": [],
                      "rotulo": "Celda A2 · 101"
                    }
                  ],
                  "rotulo": "Hoja Sales"
                },
                {
                  "hijos": [
                    {
                      "hijos": [],
                      "rotulo": "Celda B2 · Ana"
                    }
                  ],
                  "rotulo": "Hoja Customers"
                },
                {
                  "hijos": [
                    {
                      "hijos": [],
                      "rotulo": "Celda D2 · 100"
                    }
                  ],
                  "rotulo": "Hoja Products"
                }
              ],
              "rotulo": "Libro ventas.xlsx"
            }
          ],
          "relaciones": [
            "Libro ventas.xlsx contiene Hoja Sales",
            "Hoja Sales contiene Celda A1 · order_id",
            "Hoja Sales contiene Celda A2 · 101",
            "Libro ventas.xlsx contiene Hoja Customers",
            "Hoja Customers contiene Celda B2 · Ana",
            "Libro ventas.xlsx contiene Hoja Products",
            "Hoja Products contiene Celda D2 · 100"
          ],
          "tipo": "contenedor"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El libro es la caja exterior: lo que guardas, abres y compartes como un solo archivo. Las hojas viven dentro de él, y las celdas, dentro de cada hoja. El diagrama dibuja solo tres hojas para no llenarse; en el ejemplo verás que ventas.xlsx tiene seis."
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
            "value": "A reconocer un libro, el archivo de Excel que reúne una o varias hojas, y a decir cuántas hojas tiene uno y cómo se llaman."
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
            "value": "Una tienda anota sus pedidos, sus clientes y sus productos. Si lo mezcla todo en una sola cuadrícula, cada consulta se vuelve un desorden. Si lo guarda en tres archivos separados, tiene que abrir y buscar cada uno por su lado. Excel resuelve las dos cosas: guarda todo en un único archivo y pone cada tipo de dato en su propia hoja."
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
            "value": "Un libro es un solo archivo con todas sus hojas dentro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El signo más junto a las pestañas añade una hoja; Libro en blanco crea otro archivo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay tantas hojas como pestañas abajo de la cuadrícula."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/tareas-b%C3%A1sicas-en-excel-dc775dd1-fa52-430f-9c3c-d998d1735fca",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un archivo y tres hojas. Como dice la definición, el libro nuevo empieza con una sola hoja, y cada clic en el signo más añade una hoja dentro de ese mismo libro. Añadir hojas nunca crea archivos nuevos."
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
            "value": "Tiene cuatro hojas, una por pestaña: Enero, Febrero, Marzo y Resumen. Es un solo archivo, tienda.xlsx, porque todas las pestañas pertenecen al mismo libro. Con la hoja de abril tendrá cinco hojas y seguirá siendo un solo archivo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "libro",
      "libros"
    ],
    "titulo": "Libro, hojas y celdas"
  },
  "analisis-de-datos/excel/libro-hojas-y-celdas/hoja": {
    "anticipa": [
      "celda"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Pedidos, ¿qué precio aparece en la columna C y en la fila 2? ¿Y a qué pedido corresponde?"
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
            "value": "En Excel, cada hoja se llama hoja de cálculo. Excel nombra las columnas con letras (de A a XFD, 16.384 columnas) y las filas con números (del 1 al 1.048.576). Después de la columna Z, los nombres pasan a tener dos letras (AA, AB, AC…) y más adelante tres. Un archivo de Excel puede tener varias hojas. Sus nombres aparecen en las pestañas de hoja, debajo de la cuadrícula, y el botón del signo más (+) que está junto a ellas añade una hoja nueva."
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
                "value": "Desde aquí, las maquetas dibujan la ventana de Excel. Si tienes Excel, puedes repetir cada paso en él; si no, basta con seguir la maqueta, que muestra lo que verías. Cada zona resaltada lleva su nombre en español y, entre paréntesis, en inglés, por si tu Excel está en inglés. Por ahora fíjate solo en la cuadrícula: las demás zonas se explican cuando hacen falta. Además, cada maqueta dibuja solo la parte de la hoja que el ejemplo necesita, así que no siempre empieza en la columna A. Las letras de arriba y los números de la izquierda te dicen qué parte estás viendo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El archivo ventas.xlsx guarda los datos de una tienda. Sus hojas y sus títulos están en inglés, y la ficha los traduce. En la hoja Products, que significa productos, la fila 1 tiene los títulos product_name (nombre del producto), category (categoría) y price (precio). Esta maqueta empieza en la columna B, porque la columna A guarda un código de cada producto que aquí no hace falta. Quieres saber el precio del Monitor. Busca el título price en la fila 1: está en la columna D. Después busca Monitor en la columna B: está en la fila 3."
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
              "descripcion": "Excel con el archivo ventas.xlsx y la hoja Products. Se ven las columnas B, C y D, con los títulos product_name, category y price, y las filas 1 a 4. Está marcada la casilla de la columna D y la fila 3, que contiene 300.",
              "hoja": {
                "columns": [
                  "B",
                  "C",
                  "D"
                ],
                "pestana": "Products",
                "rows": [
                  {
                    "cells": [
                      {
                        "ref": "B1",
                        "selected": false,
                        "value": "product_name"
                      },
                      {
                        "ref": "C1",
                        "selected": false,
                        "value": "category"
                      },
                      {
                        "ref": "D1",
                        "selected": false,
                        "value": "price"
                      }
                    ],
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "ref": "B2",
                        "selected": false,
                        "value": "Mouse"
                      },
                      {
                        "ref": "C2",
                        "selected": false,
                        "value": "Electronics"
                      },
                      {
                        "ref": "D2",
                        "selected": false,
                        "value": "100"
                      }
                    ],
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "ref": "B3",
                        "selected": false,
                        "value": "Monitor"
                      },
                      {
                        "ref": "C3",
                        "selected": false,
                        "value": "Electronics"
                      },
                      {
                        "ref": "D3",
                        "selected": true,
                        "value": "300"
                      }
                    ],
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "ref": "B4",
                        "selected": false,
                        "value": "Cable"
                      },
                      {
                        "ref": "C4",
                        "selected": false,
                        "value": "Accessories"
                      },
                      {
                        "ref": "D4",
                        "selected": false,
                        "value": "50"
                      }
                    ],
                    "number": 4
                  }
                ],
                "selection": "D3"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "D3"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": false,
                  "resaltada": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": true,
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
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Sales",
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
                  "cuadricula": false,
                  "donde": "abajo del todo",
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/libro-hojas-y-celdas/hoja/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "El Monitor cuesta 300. La columna D guarda los precios porque su título, en la fila 1, es price. La fila 3 es la del Monitor porque ese nombre aparece en su columna B. El dato está en el cruce de las dos. En la columna C, Electronics significa electrónica y Accessories, accesorios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar un dato por su columna y su fila"
      },
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "El mismo archivo tiene seis hojas. Sus nombres aparecen en las pestañas de hoja (Sheet Tabs), debajo de la cuadrícula: Sales (ventas), Customers (clientes), Products (productos), Targets (objetivos), Leads (contactos) y Scratch (borrador). La pestaña subrayada es la de la hoja que ves: Sales, con sus números de pedido en la columna A. Haz clic en la pestaña Customers."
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
              "descripcion": "Excel muestra la hoja Sales, con el título order_id y los números de pedido 101, 102 y 103 en la columna A. Debajo están las seis pestañas y el botón del signo más. Sales está marcada como la hoja visible.",
              "hoja": {
                "columns": [
                  "A"
                ],
                "pestana": "Sales",
                "rows": [
                  {
                    "cells": [
                      {
                        "ref": "A1",
                        "selected": true,
                        "value": "order_id"
                      }
                    ],
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "ref": "A2",
                        "selected": false,
                        "value": "101"
                      }
                    ],
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "ref": "A3",
                        "selected": false,
                        "value": "102"
                      }
                    ],
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "ref": "A4",
                        "selected": false,
                        "value": "103"
                      }
                    ],
                    "number": 4
                  }
                ],
                "selection": "A1"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "A1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": false,
                  "resaltada": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Sales",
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
                  "cuadricula": false,
                  "donde": "abajo del todo",
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/libro-hojas-y-celdas/hoja/2",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "La cuadrícula cambia y muestra la hoja Customers. Ahora la pestaña subrayada es Customers."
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
              "descripcion": "Excel muestra la hoja Customers, con los títulos name y country en las columnas B y C, y los clientes Ana, Luis y Marta. Debajo están las mismas seis pestañas, y Customers está marcada como la hoja visible.",
              "hoja": {
                "columns": [
                  "B",
                  "C"
                ],
                "pestana": "Customers",
                "rows": [
                  {
                    "cells": [
                      {
                        "ref": "B1",
                        "selected": true,
                        "value": "name"
                      },
                      {
                        "ref": "C1",
                        "selected": false,
                        "value": "country"
                      }
                    ],
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "ref": "B2",
                        "selected": false,
                        "value": "Ana"
                      },
                      {
                        "ref": "C2",
                        "selected": false,
                        "value": "Mexico"
                      }
                    ],
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "ref": "B3",
                        "selected": false,
                        "value": "Luis"
                      },
                      {
                        "ref": "C3",
                        "selected": false,
                        "value": "Mexico"
                      }
                    ],
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "ref": "B4",
                        "selected": false,
                        "value": "Marta"
                      },
                      {
                        "ref": "C4",
                        "selected": false,
                        "value": "Spain"
                      }
                    ],
                    "number": 4
                  }
                ],
                "selection": "B1"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
                  "valor": "B1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "propio": false,
                  "resaltada": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Sales",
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
                  "cuadricula": false,
                  "donde": "abajo del todo",
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "propio": false,
                  "resaltada": false,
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
                "value": "Customers tiene su propia cuadrícula con otros datos: name es el nombre del cliente y country, su país (Mexico es México y Spain, España). Como todas, empieza en la columna A y en la fila 1. La maqueta la muestra desde la columna B porque la columna A guarda un código de cada cliente que aquí no hace falta. Los datos de Sales siguen guardados en su hoja; solo cambiaste la que ves. Cada pestaña abre una hoja distinta del mismo archivo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Pasar de una hoja a otra"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la hoja Customers, ¿en qué columna y en qué fila está el país de Eva? Recuerda que la maqueta empieza en la columna B."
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
          "descripcion": "Excel muestra la hoja Customers. En las columnas B y C están los títulos name y country, y en las filas 2 a 6 los clientes Ana, Luis, Marta, Leo y Eva con su país. La casilla del país de Leo está vacía.",
          "hoja": {
            "columns": [
              "B",
              "C"
            ],
            "pestana": "Customers",
            "rows": [
              {
                "cells": [
                  {
                    "ref": "B1",
                    "selected": true,
                    "value": "name"
                  },
                  {
                    "ref": "C1",
                    "selected": false,
                    "value": "country"
                  }
                ],
                "number": 1
              },
              {
                "cells": [
                  {
                    "ref": "B2",
                    "selected": false,
                    "value": "Ana"
                  },
                  {
                    "ref": "C2",
                    "selected": false,
                    "value": "Mexico"
                  }
                ],
                "number": 2
              },
              {
                "cells": [
                  {
                    "ref": "B3",
                    "selected": false,
                    "value": "Luis"
                  },
                  {
                    "ref": "C3",
                    "selected": false,
                    "value": "Mexico"
                  }
                ],
                "number": 3
              },
              {
                "cells": [
                  {
                    "ref": "B4",
                    "selected": false,
                    "value": "Marta"
                  },
                  {
                    "ref": "C4",
                    "selected": false,
                    "value": "Spain"
                  }
                ],
                "number": 4
              },
              {
                "cells": [
                  {
                    "ref": "B5",
                    "selected": false,
                    "value": "Leo"
                  },
                  {
                    "ref": "C5",
                    "selected": false,
                    "value": ""
                  }
                ],
                "number": 5
              },
              {
                "cells": [
                  {
                    "ref": "B6",
                    "selected": false,
                    "value": "Eva"
                  },
                  {
                    "ref": "C6",
                    "selected": false,
                    "value": "Mexico"
                  }
                ],
                "number": 6
              }
            ],
            "selection": "B1"
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "cuadricula": false,
              "donde": "arriba del todo",
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "propio": true,
              "resaltada": false,
              "valor": "ventas.xlsx - Excel"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "cuadricula": false,
              "donde": "debajo de la barra de título",
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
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
              "cuadricula": false,
              "donde": "a la izquierda de la barra de fórmulas",
              "en": "Name Box",
              "es": "Cuadro de nombres",
              "id": "cuadro-de-nombres",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": "B1"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "cuadricula": false,
              "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "propio": false,
              "resaltada": false,
              "valor": ""
            },
            {
              "activa": null,
              "area": "cuadricula",
              "boton": null,
              "cuadricula": true,
              "donde": "en el centro",
              "en": "Grid",
              "es": "Cuadrícula",
              "id": "cuadricula",
              "prefijo": null,
              "propio": false,
              "resaltada": true,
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
              "cuadricula": false,
              "donde": "debajo de la cuadrícula, a la izquierda",
              "en": "Sheet Tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "propio": true,
              "resaltada": false,
              "valor": [
                "Sales",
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
              "cuadricula": false,
              "donde": "abajo del todo",
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "barra-de-estado",
              "prefijo": null,
              "propio": false,
              "resaltada": false,
              "valor": "Listo"
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "hoja",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Intercambiar columnas y filas: buscar «la fila C» o «la columna 3». En la hoja, las letras solo nombran columnas y los números solo nombran filas, así que esas posiciones no existen. Quien busca «la columna 3» suele acabar en la fila 3 y lee un dato equivocado. La corrección es usar siempre la letra para la columna, que va de arriba abajo, y el número para la fila, que va de izquierda a derecha."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/hoja",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una hoja es como un papel cuadriculado. Las columnas, que van de arriba abajo, se marcan con letras. Los renglones, que en una hoja se llaman filas y van de izquierda a derecha, se marcan con números. Cada dato ocupa una casilla, y cualquier casilla se encuentra diciendo su columna y su fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "A",
            "B",
            "C"
          ],
          "count": 1,
          "description": "Una hoja llamada Pedidos. Las columnas se llaman A, B y C, y las filas van de la 1 a la 4. La casilla marcada está en la columna C y en la fila 4, y contiene el precio del pedido 103, que es 300.",
          "rows": [
            {
              "cells": [
                {
                  "ref": "A1",
                  "selected": false,
                  "value": "Pedido"
                },
                {
                  "ref": "B1",
                  "selected": false,
                  "value": "Cantidad"
                },
                {
                  "ref": "C1",
                  "selected": false,
                  "value": "Precio"
                }
              ],
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "A2",
                  "selected": false,
                  "value": "101"
                },
                {
                  "ref": "B2",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "C2",
                  "selected": false,
                  "value": "100"
                }
              ],
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "A3",
                  "selected": false,
                  "value": "102"
                },
                {
                  "ref": "B3",
                  "selected": false,
                  "value": "1"
                },
                {
                  "ref": "C3",
                  "selected": false,
                  "value": "300"
                }
              ],
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "A4",
                  "selected": false,
                  "value": "103"
                },
                {
                  "ref": "B4",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "C4",
                  "selected": true,
                  "value": "300"
                }
              ],
              "number": 4
            }
          ],
          "selection": "C4",
          "sheet": "Pedidos"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las letras de arriba nombran las columnas y los números de la izquierda nombran las filas. Para encontrar el precio del pedido 103 no hace falta leer todo: bajas por la columna C hasta la fila 4. Encima de la cuadrícula, el cuadro de nombres escribe juntas la letra y el número de la casilla marcada, C4. Debajo aparece el nombre de la hoja, Pedidos. A cada casilla se la llama celda, y en la ficha siguiente aprenderás a usar esos nombres."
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
            "value": "A reconocer una hoja: una cuadrícula con las columnas marcadas con letras y las filas con números. Podrás encontrar un dato diciendo en qué columna y en qué fila está."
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
            "value": "Anotas los pedidos de una tienda: número de pedido, cantidad y precio. Si lo escribes todo seguido en un párrafo, para saber el precio del tercer pedido tienes que leerlo entero. Si cada pedido ocupa su propio renglón y cada dato tiene un lugar fijo, lo encuentras de un vistazo. Una hoja te da ese orden ya preparado."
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
            "value": "Las letras señalan columnas; los números, filas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada pestaña abre una cuadrícula distinta que vuelve a empezar en A y en 1."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un dato queda ubicado con dos señas: una letra y un número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/overview-of-formulas-in-excel",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "100, del pedido 101. La columna C guarda los precios, porque su título en la fila 1 es Precio. En la fila 2, la columna A dice 101, así que ese precio es del pedido 101."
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
            "value": "En la columna C y en la fila 6, y dice Mexico, es decir, México. Los países están en la columna C, porque ahí está el título country. Eva está en la fila 6, porque su nombre aparece en la columna B de esa fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "hoja",
      "hojas"
    ],
    "titulo": "Hoja"
  }
};
