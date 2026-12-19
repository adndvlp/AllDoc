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
            "value": "Una celda es el cruce de una fila y una columna de una hoja. Su dirección, que la ayuda de Excel llama referencia de celda, es la letra de la columna seguida del número de la fila."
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
                "value": "En la hoja Sales, ve a la celda A2:"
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
                        "value": "Haz clic en el cuadro de nombres (Name Box), arriba a la izquierda."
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
                        "value": "Borra lo que tenga y escribe A2."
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
                        "value": "Pulsa Entrar (Enter)."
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
                "value": "Así se ve antes de pulsar Entrar:"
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
                "value": "Excel marca A2, que contiene 101. Se llama cuadro «de nombres» porque también muestra los nombres que pongas a las celdas."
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
                "value": "En la hoja Products, haz clic en el precio del Cable, 50, y mira el cuadro de nombres."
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
                "value": "D4: columna D, la de price (precio), y fila 4, la del Cable. El cuadro siempre muestra la dirección de la celda marcada, así que no tienes que contar."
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
            "value": "En Customers escribes C5 en el cuadro de nombres y pulsas Entrar. ¿Qué contiene esa celda? ¿Qué escribirías para ir al nombre de Marta? La maqueta omite la columna A."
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
            "value": "Contar las filas desde el primer dato. La cantidad del primer pedido no está en B1, porque la fila 1 tiene los títulos: está en B2. Lee el número del borde izquierdo en vez de contar."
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
            "value": "Cada casilla de una hoja es una celda. Su dirección es la letra de su columna y el número de su fila, en ese orden: B3 es el cruce de la columna B y la fila 3."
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
            "value": "En una hoja no hay dos celdas con la misma dirección. Otra hoja tiene su propia B3."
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
            "value": "A leer y escribir la dirección de una celda, como B3."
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
            "value": "«La tercera casilla de la segunda columna» obliga a contar. «B3» te lleva directo."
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
            "value": "Debajo, B4: misma columna y una fila más. A la derecha, C3: misma fila y la columna siguiente."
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
            "value": "C5 está vacía: es el país de Leo, que no se anotó. Para el nombre de Marta escribes B4: columna de nombres, fila de Marta."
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
            "value": "Creas un libro nuevo y le añades dos hojas con el signo más. ¿Cuántos archivos tienes? ¿Cuántas hojas?"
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
            "value": "En Excel, cada archivo es un libro. Tiene hojas, también llamadas hojas de cálculo, y se le pueden agregar tantas como se quiera. Al guardarlo, Excel le añade la extensión xlsx."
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
                "value": "Abre ventas.xlsx y mira dos zonas:"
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
                        "value": "arriba, la barra de título (Title Bar), con el nombre del archivo;"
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
                        "value": "abajo, las pestañas de hoja (Sheet Tabs): una por hoja y, al final, el signo más."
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
                "value": "Cuenta las pestañas, sin el signo más."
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
                "value": "Seis hojas en un solo archivo, ventas.xlsx. El signo más no es una hoja: sirve para añadir otra."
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
            "value": "Abres tienda.xlsx y ves estas pestañas. ¿Cuántas hojas tiene? ¿Cuántos archivos son? Si añades una para abril, ¿cuántas tendrá?"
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
            "value": "Crear un libro cuando querías una hoja. Hacer clic en Archivo (File), la primera palabra de la cinta de opciones (la franja de botones bajo el título), y elegir Nuevo (New) y Libro en blanco (Blank workbook) crea otro archivo, sin tus hojas. Para añadir una hoja al mismo libro, usa el signo más."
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
      }
    ],
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un libro es un archivo de Excel. Es como un cuaderno: uno solo, con varias hojas. Uno recién creado trae una sola hoja."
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
            "value": "El libro contiene hojas, y cada hoja, celdas con datos: en Sales, A2 guarda 101. Al guardar el libro se guardan todas sus hojas. El dibujo muestra tres de ellas."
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
            "value": "A reconocer un libro de Excel y a contar sus hojas."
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
            "value": "Una tienda anota pedidos, clientes y productos. En una sola cuadrícula se mezclan; en tres archivos, se dispersan. Un libro los junta en un archivo, cada uno en su hoja."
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
            "value": "Un archivo y tres hojas: el libro nuevo trae una y añades dos. Añadir hojas nunca crea archivos."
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
            "value": "Cuatro hojas, una por pestaña, en un solo archivo, tienda.xlsx. Con la de abril tendrá cinco y seguirá siendo un archivo."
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
            "value": "En Pedidos, ¿qué hay en la columna C, fila 2?"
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
            "value": "En Excel, la hoja se llama hoja de cálculo. Tras la Z, las columnas siguen con dos letras (AA, AB…) y después con tres; las filas llegan a 1.048.576. Las pestañas de hoja, bajo la cuadrícula, muestran sus nombres, y el signo más (+) añade otra."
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
                "value": "Desde aquí las maquetas dibujan Excel: si no lo tienes, basta con mirarlas. Cada zona lleva también su nombre en inglés, por si tu Excel está en inglés. Fíjate solo en la cuadrícula."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la hoja Products (productos) de ventas.xlsx, ¿cuánto cuesta el Monitor?"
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
                        "value": "En la fila 1, busca price (precio): columna D."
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
                        "value": "En la columna B, product_name (nombre del producto), busca Monitor: fila 3."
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
                "value": "300, en el cruce de la columna D y la fila 3. La maqueta omite la columna A, que guarda un código de producto."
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
                "value": "ventas.xlsx tiene seis hojas, una por pestaña. La subrayada es la que ves: Sales (ventas), con order_id (número de pedido) en la columna A. Haz clic en Customers (clientes)."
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
                "value": "Ahora ves Customers, con name (nombre) y country (país); Mexico es México y Spain, España. Su columna A, con un código de cliente, queda fuera de la maqueta. Sales sigue igual: solo cambiaste de hoja."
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
            "value": "En Customers, ¿en qué columna y en qué fila está el país de Eva? La maqueta omite la columna A."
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
            "value": "Decir «la fila C» o «la columna 3». Las letras siempre nombran columnas y los números, filas. Quien busca «la columna 3» acaba en la fila 3 y lee otro dato."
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
            "value": "Una hoja es un papel cuadriculado. Las "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "columnas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " van de arriba abajo y se nombran con letras. Las "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "filas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " van de izquierda a derecha y se nombran con números."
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
            "value": "El precio del pedido 103 está en la columna C, fila 4. Cada casilla se llama celda y, arriba, el cuadro de nombres la nombra C4; los verás en la ficha siguiente. Abajo, la pestaña dice el nombre de la hoja: Pedidos."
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
            "value": "A encontrar un dato en una hoja por su columna y su fila."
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
            "value": "Si anotas los pedidos de una tienda en un párrafo, para saber un precio tienes que leerlo entero. En una cuadrícula cada dato tiene su lugar y lo encuentras de un vistazo."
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
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/overview-of-formulas-in-excel",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "100, el precio del pedido 101: la columna C es la de Precio y la fila 2, la del pedido 101."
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
            "value": "Columna C, fila 6: Mexico, es decir, México. Los países están bajo country y Eva ocupa la fila 6. La casilla del país de Leo está vacía: no se anotó."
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
