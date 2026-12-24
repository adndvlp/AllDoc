// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/power-query/append": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Llega marzo con 4 pedidos. Tiene todas las columnas menos channel, por donde llegó el pedido. Lo anexas a meses. ¿Cuántas filas y columnas hay? ¿Qué sale en channel en los pedidos de marzo?"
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
                "value": "Anexar consultas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Append Queries) crea una lista con las filas de la primera consulta y, debajo, las de la segunda."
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
                    "value": "Junta las columnas por su nombre. El orden no importa."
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
                    "value": "Si una columna solo está en una de las dos, en las filas de la otra sale null."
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
            "value": "No es lo mismo que Combinar consultas. Combinar añade columnas al lado, y anexar añade filas debajo."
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
                "value": "Ya tienes enero. Primero vas a crear febrero y después las vas a juntar."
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
                        "value": "En consultas.xlsx, haz doble clic en pedidos. En la lista de la izquierda, haz clic derecho en pedidos y elige Referencia."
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
                        "value": "En Nombre escribe febrero y pulsa Entrar. En la flecha ▾ de order_date elige Filtros de fecha > Después (After), escribe 31/01/2026, el 31 de enero, y acepta. Quedan 5 pedidos:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta febrero elegida en la lista de la izquierda. Se ven cinco pedidos, del 104 al 108, con fechas del 02/02/2026 al 15/02/2026. Tiene dos pasos, Origen y Filas filtradas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": true,
                    "nombre": "order_date",
                    "tipo": "fecha"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "02/02/2026"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "05/02/2026"
                    },
                    {
                      "valor": "100"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "05/02/2026"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "10/02/2026"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "15/02/2026"
                    },
                    {
                      "valor": "100"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": "febrero",
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
                    "entregas",
                    "enero",
                    "febrero"
                  ]
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Después…",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Filtros de fecha ▸",
                    "Antes…",
                    "Después…"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "febrero"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Filas filtradas",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Filas filtradas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "9 columnas, 5 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Hoy basta con Después porque no hay pedidos de marzo. Si los hubiera, usarías la condición de dos fechas (Entre, Between), con el primer y el último día de febrero."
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
                        "value": "En Inicio, pulsa Cerrar y cargar. Excel crea la hoja febrero."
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
                        "value": "Haz doble clic en enero, en el panel de consultas. En Inicio, abre Anexar consultas ▾ y elige Anexar consultas para crear una nueva (Append Queries as New)."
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
                        "value": "En el cuadro deja Dos tablas (Two tables). La primera es enero. En la segunda elige febrero y pulsa Aceptar:"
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
                "id": "excel-anexar",
                "nombre": "Excel · Anexar",
                "plantilla": "\"titulo\" \"cantidad\" \"primera\" \"segunda\" \"botones\""
              },
              "descripcion": "El cuadro Anexar con Dos tablas elegido. La primera tabla es enero y la segunda, febrero.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Anexar"
                },
                {
                  "activa": null,
                  "area": "cantidad",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Number of tables",
                  "es": "Cantidad de tablas",
                  "id": "cantidad",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "◉ Dos tablas",
                    "○ Tres o más tablas"
                  ]
                },
                {
                  "activa": null,
                  "area": "primera",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cantidad",
                  "elegido": null,
                  "en": "First table",
                  "es": "Primera tabla",
                  "id": "primera-tabla",
                  "prefijo": "Primera tabla:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "enero"
                },
                {
                  "activa": null,
                  "area": "segunda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la primera tabla",
                  "elegido": null,
                  "en": "Second table",
                  "es": "Segunda tabla",
                  "id": "segunda-tabla",
                  "prefijo": "Segunda tabla:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "febrero"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "En Nombre escribe meses y pulsa Entrar."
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
        "id": "analisis-de-datos/excel/power-query/append/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta meses y sus ocho pedidos, del 101 al 108. Los tres primeros son de enero y los cinco siguientes de febrero.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "order_date",
                    "tipo": "fecha"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "05/01/2026"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "10/01/2026"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "20/01/2026"
                    },
                    {
                      "valor": "600"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "02/02/2026"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "05/02/2026"
                    },
                    {
                      "valor": "100"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "05/02/2026"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "10/02/2026"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "15/02/2026"
                    },
                    {
                      "valor": "100"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "meses"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "9 columnas, 8 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "3 + 5 = 8 filas, y siguen siendo 9 columnas. Los importes suman 1100 + 1000 = 2100."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Son los mismos ocho pedidos del principio, y por eso es fácil comprobar que no falta ninguno. En tu trabajo, cada mes vendría de una tabla distinta."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En Inicio, pulsa Cerrar y cargar. Excel crea la hoja meses:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel con siete consultas. pedidos 8 filas cargadas, completados 6, clientes 5, entregas 8, enero 3, febrero 5 y meses 8.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas.",
                    "completados · 6 filas cargadas.",
                    "clientes · 5 filas cargadas.",
                    "entregas · 8 filas cargadas.",
                    "enero · 3 filas cargadas.",
                    "febrero · 5 filas cargadas.",
                    "meses · 8 filas cargadas."
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "titulo": "Unir meses"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos tiendas te mandan lo que vendieron:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Norte vendió 10 panes y 6 leches. Sur vendió 4 panes, con la nota oferta, y 2 quesos, con la nota nuevo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "cantidad",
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
                    "valor": "leche"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ]
              ],
              "nombre": "norte"
            },
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "cantidad",
                  "resaltada": false
                },
                {
                  "nombre": "nota",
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
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "oferta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "queso"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "nuevo"
                  }
                ]
              ],
              "nombre": "sur"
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
                    "value": "Anexas norte y sur. ¿Cuántas filas y columnas salen?"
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
                    "value": "¿En qué filas es null la columna nota?"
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
                    "value": "Agrupas el resultado por producto y sumas cantidad. ¿Qué sale?"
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
    "ensena": "anexar-consultas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Que el mismo dato tenga otro nombre en una de las tablas. Basta una mayúscula:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El pedido 101 tiene 200 en amount y null en Amount. El 109, de otro mes, tiene null en amount y 80 en Amount.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": true
                },
                {
                  "nombre": "Amount",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": true,
                    "valor": "200"
                  },
                  {
                    "resaltada": true,
                    "valor": "null"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "109"
                  },
                  {
                    "resaltada": true,
                    "valor": "null"
                  },
                  {
                    "resaltada": true,
                    "valor": "80"
                  }
                ]
              ],
              "nombre": "un mes con Amount"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Salen dos columnas medio vacías, y al sumar amount faltan los pedidos del otro mes. Si el resultado tiene más columnas que cada tabla, busca un nombre distinto. Cámbialo con doble clic en el encabezado, en la consulta de ese mes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/append",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos hojas de firmas de la misma reunión, una por puerta. Grapas la segunda debajo de la primera y tienes una lista más larga. No hay que emparejar a nadie: son personas distintas, y las dos hojas tienen las mismas columnas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La hoja de la puerta 1 tiene a Ana y Luis. La de la puerta 2, a Marta. Juntas son una lista con las tres personas y las mismas dos columnas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "firma",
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
                ]
              ],
              "nombre": "puerta 1"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "firma",
                  "resaltada": false
                }
              ],
              "filas": [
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
              "nombre": "puerta 2"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "firma",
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
                    "resaltada": true,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "juntas"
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
            "value": "A poner las filas de una consulta debajo de las de otra."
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
            "value": "Cada mes tienes una tabla de pedidos. Para sumar el año entero necesitas una sola lista. Copiar y pegar un mes debajo de otro funciona hasta que alguien corrige un pedido viejo."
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
            "value": "Cuenta filas: el resultado tiene que ser la suma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con doce meses, elige Tres o más tablas y pásalos todos de una vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/append-queries-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/referencia-de-una-consulta",
      "analisis-de-datos/excel/power-query/valor-null",
      "analisis-de-datos/excel/power-query/merge"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "8 + 4 = 12 filas y 9 columnas. En las 4 filas de marzo, channel es null, porque esa tabla no lo tenía."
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
                    "value": "Cuatro filas y tres columnas: producto, cantidad y nota."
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
                    "value": "En las dos de norte, pan 10 y leche 6, porque esa tienda no manda notas."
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
                    "value": "pan 14, leche 6 y queso 2. En total 22, lo mismo que 10 + 6 + 4 + 2."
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
      "Anexar consultas"
    ],
    "titulo": "Anexar consultas"
  },
  "analisis-de-datos/excel/power-query/carga-y-actualizacion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que el pedido 101, de enero, pasa de 200 a 250 en tSales, y pulsas Datos > Actualizar todo. ¿Se verá el cambio en la hoja meses, si enero ya no está en ninguna hoja?"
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
            "value": "Una consulta puede dar su resultado en una hoja o quedarse solo con la conexión y los pasos. Lo eliges en el cuadro Importar datos:"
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
                    "value": "Tabla (Table) lleva las filas a una hoja. Es lo que ha hecho Cerrar y cargar hasta ahora."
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
                        "value": "Crear solo conexión"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Only Create Connection) no lleva nada a ninguna hoja. La consulta sigue en el panel, y otras pueden usarla."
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
            "value": "Las otras dos opciones del cuadro hacen una tabla dinámica o un gráfico dinámico con el resultado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "A ese cuadro se llega por dos caminos:"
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
                    "value": "La primera vez que cargas: en el editor, la flecha de Cerrar y cargar ▾ > Cerrar y cargar en… (Close & Load To)."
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
                    "value": "Si ya está cargada: en el panel, clic derecho en la consulta > "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Cargar en"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": "… (Load To)."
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
            "columnas": "minmax(0, 1fr)",
            "id": "excel-editor-de-power-query",
            "nombre": "Excel · Editor de Power Query",
            "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
          },
          "descripcion": "El editor con el botón Cerrar y cargar abierto por su flecha. Tiene dos opciones, y está elegida la segunda, Cerrar y cargar en, la que pregunta dónde.",
          "hoja": null,
          "vista": {
            "columnas": [
              {
                "elegida": false,
                "nombre": "order_id",
                "tipo": "entero"
              },
              {
                "elegida": false,
                "nombre": "amount",
                "tipo": "entero"
              }
            ],
            "filas": [
              [
                {
                  "valor": "101"
                },
                {
                  "valor": "200"
                }
              ],
              [
                {
                  "valor": "102"
                },
                {
                  "valor": "300"
                }
              ]
            ]
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": "Editor de Power Query"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "debajo de la barra de título",
              "elegido": "Inicio",
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "valor": [
                "Archivo",
                "Inicio",
                "Transformar",
                "Agregar columna",
                "Vista"
              ]
            },
            {
              "activa": null,
              "area": "boton",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "en la cinta, debajo de la pestaña elegida",
              "elegido": null,
              "en": "Ribbon button",
              "es": "Botón de la cinta",
              "id": "boton",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "valor": "Cerrar y cargar ▾"
            },
            {
              "activa": null,
              "area": "lista",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "donde": "debajo del botón, al pulsarlo",
              "elegido": "Cerrar y cargar en…",
              "en": "Button list",
              "es": "Lista del botón",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "valor": [
                "Cerrar y cargar",
                "Cerrar y cargar en…"
              ]
            },
            {
              "activa": null,
              "area": "consultas",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "donde": "a la izquierda de la ventana",
              "elegido": null,
              "en": "Queries pane",
              "es": "Panel de consultas",
              "id": "consultas",
              "prefijo": "Consultas",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "encima de los datos",
              "elegido": null,
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "formula",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "vista",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "en el centro de la ventana",
              "elegido": null,
              "en": "Data preview",
              "es": "Vista previa de los datos",
              "id": "vista-previa",
              "prefijo": null,
              "previa": true,
              "propio": false,
              "resaltada": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "menu",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
              "elegido": null,
              "en": "Column menu",
              "es": "Menú de la columna",
              "id": "menu",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "nombre",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "a la derecha de la ventana, en Configuración de la consulta",
              "elegido": null,
              "en": "Query name",
              "es": "Nombre de la consulta",
              "id": "nombre",
              "prefijo": "Nombre:",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "pasos",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "donde": "a la derecha de la ventana, debajo del nombre",
              "elegido": null,
              "en": "Applied Steps",
              "es": "Pasos aplicados",
              "id": "pasos",
              "prefijo": "Pasos aplicados",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "estado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "abajo de la ventana",
              "elegido": null,
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "estado",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": null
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
                        "value": "En consultas.xlsx, en el panel de consultas, haz clic derecho en enero y elige Cargar en…:"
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
              "descripcion": "El menú que se abre con clic derecho en enero. Está elegido Cargar en, entre Actualizar y Duplicar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "celda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cuadrícula, donde se hizo clic",
                  "elegido": null,
                  "en": "Cell",
                  "es": "Celda",
                  "id": "celda",
                  "prefijo": "Clic derecho en",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "elemento",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "donde se hizo clic",
                  "elegido": null,
                  "en": "Item",
                  "es": "Elemento",
                  "id": "elemento",
                  "prefijo": "Clic derecho en",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "enero, en el panel de consultas"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto al ratón",
                  "elegido": "Cargar en…",
                  "en": "Context Menu",
                  "es": "Menú contextual",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Editar",
                    "Eliminar",
                    "Actualizar",
                    "Cargar en…",
                    "Duplicar",
                    "Referencia"
                  ]
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha del primero, al elegir una opción con ▸",
                  "elegido": null,
                  "en": "Submenu",
                  "es": "Segundo menú",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "Elige Crear solo conexión y pulsa Aceptar:"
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
                "id": "excel-importar-datos",
                "nombre": "Excel · Importar datos",
                "plantilla": "\"titulo\" \"como\" \"donde\" \"modelo\" \"botones\""
              },
              "descripcion": "El cuadro Importar datos. De las cuatro opciones para ver los datos está elegida la última, Crear solo conexión.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Importar datos"
                },
                {
                  "activa": null,
                  "area": "como",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Select how you want to view this data in your workbook",
                  "es": "Cómo ver los datos",
                  "id": "como",
                  "prefijo": "Seleccione cómo desea ver estos datos en el libro.",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "○ Tabla",
                    "○ Informe de tabla dinámica",
                    "○ Gráfico dinámico",
                    "◉ Crear solo conexión"
                  ]
                },
                {
                  "activa": null,
                  "area": "donde",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las opciones para verlos",
                  "elegido": null,
                  "en": "Where do you want to put the data?",
                  "es": "Dónde situar los datos",
                  "id": "donde",
                  "prefijo": "¿Dónde desea situar los datos?",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "modelo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del lugar",
                  "elegido": null,
                  "en": "Add this data to the Data Model",
                  "es": "Agregar al Modelo de datos",
                  "id": "modelo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "Excel puede avisar de que se van a quitar los datos de la hoja. Es lo que quieres: acepta."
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
                        "value": "Haz lo mismo con febrero."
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
                        "value": "Las hojas enero y febrero se quedan vacías. Bórralas: clic derecho en la pestaña de cada una > Eliminar."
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
        "id": "analisis-de-datos/excel/power-query/carga-y-actualizacion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel con las ocho consultas. enero y febrero dicen Solo conexión. pedidos sigue con 8 filas cargadas, completados con 6, clientes con 5, entregas con 8, meses con 8 y metas con 4.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas.",
                    "completados · 6 filas cargadas.",
                    "clientes · 5 filas cargadas.",
                    "entregas · 8 filas cargadas.",
                    "enero · Solo conexión.",
                    "febrero · Solo conexión.",
                    "meses · 8 filas cargadas.",
                    "metas · 4 filas cargadas."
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
                "value": "meses sigue con sus 8 filas. Lee la consulta enero, no la hoja enero, y la consulta no se ha ido."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Quitar dos hojas que nadie mira"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una escuela tiene cinco consultas, todas cargadas en hojas. todos anexa los tres cursos y resumen cuenta los alumnos de cada curso."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Primero tiene 30 filas, segundo 28 y tercero 25, y nadie las mira. todos tiene 83 filas y la mira secretaría. resumen tiene 3 y la mira dirección.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "consulta",
                  "resaltada": false
                },
                {
                  "nombre": "filas",
                  "resaltada": false
                },
                {
                  "nombre": "quién la mira",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "primero"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  },
                  {
                    "resaltada": false,
                    "valor": "nadie"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "segundo"
                  },
                  {
                    "resaltada": false,
                    "valor": "28"
                  },
                  {
                    "resaltada": false,
                    "valor": "nadie"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tercero"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  },
                  {
                    "resaltada": false,
                    "valor": "nadie"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "todos"
                  },
                  {
                    "resaltada": false,
                    "valor": "83"
                  },
                  {
                    "resaltada": false,
                    "valor": "secretaría"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "resumen"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "dirección"
                  }
                ]
              ],
              "nombre": "consultas"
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
                    "value": "¿Cuáles dejas en «Crear solo conexión»?"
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
                    "value": "¿Cuántas filas hay en las hojas antes y después?"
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
                    "value": "Entra un alumno nuevo en segundo y actualizas todo. ¿Qué cambia en las hojas que quedan?"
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
    "ensena": "elegir-donde-se-carga",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir Eliminar en lugar de Cargar en…, porque están en el mismo menú. Eliminar quita la consulta con todos sus pasos. Con enero, Excel puede negarse, porque meses la usa. Una que nadie usa se borra, y tendrías que hacerla de nuevo. Si solo te sobra la hoja, usa Cargar en… y Crear solo conexión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/carga-y-actualizacion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para la sopa haces antes un caldo. El caldo hace falta, pero no lo llevas a la mesa. A la mesa va la sopa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Preparas tres cosas. El caldo, resaltado, no va a la mesa, porque es para la sopa. La sopa y el postre sí van.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "preparas",
                  "resaltada": false
                },
                {
                  "nombre": "¿va a la mesa?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "caldo"
                  },
                  {
                    "resaltada": true,
                    "valor": "no, es para la sopa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sopa"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "postre"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "la comida"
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
            "value": "Si cambias de idea, repite los pasos y elige Tabla. Te preguntará si la quieres en una hoja nueva o en una que ya existe."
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
            "value": "A decidir qué consultas llegan a una hoja y cuáles trabajan sin que se vean."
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
            "value": "Tu libro ya tiene una hoja por consulta. Enero y febrero solo sirven para formar meses, y nadie las abre. Quien reciba el libro puede sumar las tres sin darse cuenta de que son los mismos pedidos."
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
            "value": "Una hoja para cada resultado que alguien vaya a leer. El resto, a la cocina."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de mandar el libro, abre el panel y pregunta por cada consulta: ¿quién mira esta hoja?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/create-load-or-edit-a-query-in-excel-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/append",
      "analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sí. meses pide sus filas a enero, enero a pedidos y pedidos a tSales. Que enero no tenga hoja no corta el camino. El total de meses pasa de 2100 a 2150."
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
                    "value": "primero, segundo y tercero. Nadie abre esas hojas, y todos puede leer las consultas igual."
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
                    "value": "Antes, 30 + 28 + 25 + 83 + 3 = 169. Después, 83 + 3 = 86."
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
                    "value": "todos pasa a 84 filas. resumen sigue con 3, pero segundo dice 29."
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
      "Crear solo conexión",
      "Cargar en"
    ],
    "titulo": "Elegir dónde se carga una consulta"
  },
  "analisis-de-datos/excel/power-query/columna-condicional": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pones las cláusulas al revés: primero 200 y mediano, después 300 y grande. ¿Qué tamaño le toca al pedido 103, de 600? ¿Cuántos grandes hay?"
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
                "value": "columna condicional"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (conditional column) se rellena con condiciones que Excel prueba en orden, fila por fila. Cada condición con su resultado es una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "cláusula"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (clause):"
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
                    "value": "Una cláusula tiene una columna, una comparación, un valor y lo que se escribe si se cumple."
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
                    "value": "Se queda con la primera cláusula que se cumple. Las siguientes ya no se miran."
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
                    "value": "Si no se cumple ninguna, escribe lo que pongas en De lo contrario (Else)."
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
            "value": "Es lo mismo que hace IFS en la hoja, pero en una consulta."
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
                        "value": "En consultas.xlsx, haz doble clic en pedidos. En el editor, pulsa Agregar columna > Columna condicional (Conditional Column)."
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
                        "value": "Arriba, en el nombre de la columna nueva (New column name), escribe tamaño."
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
                        "value": "En la primera línea elige amount y la comparación «es mayor o igual que». En el valor (Value) escribe 300, y en la salida (Output), grande."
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
                        "value": "Pulsa Agregar cláusula (Add Clause). En la segunda línea pon lo mismo con 200 y mediano."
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
                        "value": "En De lo contrario, escribe pequeño y pulsa Aceptar:"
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
                "id": "excel-columna-condicional",
                "nombre": "Excel · Agregar columna condicional",
                "plantilla": "\"titulo\" \"nombre\" \"primera\" \"segunda\" \"agregar\" \"resto\" \"botones\""
              },
              "descripcion": "El cuadro Agregar columna condicional, con el nombre tamaño. La primera cláusula dice que si amount es mayor o igual que 300, entonces grande. La segunda, que si es mayor o igual que 200, entonces mediano. De lo contrario, pequeño.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Agregar columna condicional"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "New column name",
                  "es": "Nuevo nombre de columna",
                  "id": "nombre",
                  "prefijo": "Nuevo nombre de columna:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "tamaño"
                },
                {
                  "activa": null,
                  "area": "primera",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la primera línea de condiciones",
                  "elegido": null,
                  "en": "First clause",
                  "es": "Primera cláusula",
                  "id": "clausula-1",
                  "prefijo": "Si",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "amount",
                    "es mayor o igual que",
                    "300",
                    "entonces grande"
                  ]
                },
                {
                  "activa": null,
                  "area": "segunda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la primera, tras pulsar Agregar cláusula",
                  "elegido": null,
                  "en": "Second clause",
                  "es": "Segunda cláusula",
                  "id": "clausula-2",
                  "prefijo": "O si",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "amount",
                    "es mayor o igual que",
                    "200",
                    "entonces mediano"
                  ]
                },
                {
                  "activa": null,
                  "area": "agregar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de las cláusulas",
                  "elegido": null,
                  "en": "Add Clause",
                  "es": "Agregar cláusula",
                  "id": "agregar-clausula",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Agregar cláusula"
                },
                {
                  "activa": null,
                  "area": "resto",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de todas las cláusulas",
                  "elegido": null,
                  "en": "Else",
                  "es": "De lo contrario",
                  "id": "de-lo-contrario",
                  "prefijo": "De lo contrario:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "pequeño"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
        "id": "analisis-de-datos/excel/power-query/columna-condicional/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con order_id, amount y la columna nueva tamaño. 101 con 200 es mediano, 102 con 300 grande, 103 con 600 grande, 104 con 300 grande, 105 con 100 pequeño, 106 con 200 mediano, 107 con 300 grande y 108 con 100 pequeño.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  },
                  {
                    "elegida": true,
                    "nombre": "tamaño",
                    "tipo": "cualquiera"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "200"
                    },
                    {
                      "valor": "mediano"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "grande"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "600"
                    },
                    {
                      "valor": "grande"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "grande"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "pequeño"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "200"
                    },
                    {
                      "valor": "mediano"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "grande"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "pequeño"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Agregar columna",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Columna condicional agregada",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Columna condicional agregada"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "10 columnas, 8 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Hay 4 grandes, 2 medianos y 2 pequeños. El 103, de 600, cumple las dos condiciones y quedó en grande, porque esa cláusula va primero."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si fueras a cargarla, antes cambiarías su tipo a Texto. Esta vez, cierra el editor con la X y descarta los cambios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Poner tamaño a los pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un museo cobra según la edad. De 65 años o más, reducida. De 18 a 64, general. Los menores de 18, gratis. Hoy llegan personas de 70, 18, 17, 65 y 40 años."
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
                    "value": "Escribe las dos cláusulas en orden y lo que va en De lo contrario."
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
                    "value": "¿Qué tarifa le toca a cada persona?"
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
    "ensena": "columna-condicional",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir «es mayor que» cuando querías incluir el número. Con «es mayor que 300», los pedidos 102, 104 y 107, que son justo de 300, pasan a mediano y solo queda un grande. Prueba siempre con un valor que caiga justo en el límite."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/columna-condicional",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un almacén hay tres cajas en fila: grande, mediano y pequeño. Tomas un pedido y preguntas en orden: ¿es de 300 o más? A la primera caja. Si no, ¿es de 200 o más? A la segunda. Si tampoco, a la tercera. En cuanto un pedido entra en una caja, dejas de preguntar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un pedido de 200 llega a la primera pregunta, si es de 300 o más. Como no lo es, pasa a la segunda, si es de 200 o más. Como sí lo es, queda como mediano.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Un pedido de 200"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Un pedido de 200",
                  "hasta": "¿300 o más?",
                  "rotulo": "llega"
                }
              ],
              "nodos": [
                {
                  "rotulo": "¿300 o más?"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "¿300 o más?",
                  "hasta": "¿200 o más?",
                  "rotulo": "no"
                }
              ],
              "nodos": [
                {
                  "rotulo": "¿200 o más?"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "¿200 o más?",
                  "hasta": "mediano",
                  "rotulo": "sí"
                }
              ],
              "nodos": [
                {
                  "rotulo": "mediano"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Un pedido de 200 → ¿300 o más?: llega",
            "¿300 o más? → ¿200 o más?: no",
            "¿200 o más? → mediano: sí"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A clasificar cada fila con condiciones que eliges en un cuadro, sin escribir una fórmula."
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
            "value": "Los pedidos grandes se revisan a mano, los medianos salen el mismo día y los pequeños se juntan. Quieres que la consulta le ponga el tamaño a cada uno, también a los que lleguen mañana."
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
            "value": "De la condición más exigente a la menos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando un resultado te extrañe, recorre las cláusulas con el dedo y párate en la primera que se cumpla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/add-a-conditional-column-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/columna-personalizada-y-condicional",
      "analisis-de-datos/excel/funciones-logicas/if-anidado-e-ifs"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mediano. 600 es mayor que 200, así que se queda en la primera cláusula. No hay ningún grande: todo lo que llega a 300 ya había entrado antes como mediano."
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
                    "value": "Si edad es mayor o igual que 65, reducida. Si edad es mayor o igual que 18, general. De lo contrario, gratis."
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
                    "value": "70, reducida. 18, general. 17, gratis. 65, reducida. 40, general. En la segunda cláusula no hace falta decir «hasta 64»: quien tiene 65 o más ya se quedó en la primera."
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
      "columna condicional",
      "cláusula",
      "cláusulas"
    ],
    "titulo": "Columna condicional"
  },
  "analisis-de-datos/excel/power-query/columna-personalizada-y-condicional": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la misma consulta escribes otra columna con la fórmula "
          },
          {
            "type": "inlineCode",
            "value": "=[amount]*0.875"
          },
          {
            "type": "text",
            "value": ", para ver el importe con un descuento del 12.5 %. ¿Qué valor sale en el pedido 102, de 300? ¿Qué tipo le pones a la columna?"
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
                "value": "columna personalizada"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (custom column) se calcula con una fórmula, fila por fila, y se añade al final."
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
                    "value": "Los nombres de columna van entre corchetes, como en una tabla, pero sin arroba: "
                  },
                  {
                    "type": "inlineCode",
                    "value": "[quantity]"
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
                    "type": "inlineCode",
                    "value": "+"
                  },
                  {
                    "type": "text",
                    "value": ", "
                  },
                  {
                    "type": "inlineCode",
                    "value": "-"
                  },
                  {
                    "type": "text",
                    "value": ", "
                  },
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
                    "value": " sirven para sumar, restar, multiplicar y dividir, como en la hoja."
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
                    "value": "No es una fórmula de Excel. IF o SUMIFS no existen ahí con esos nombres."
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
            "value": "A la hoja llegan los resultados, no la fórmula. Se calculan de nuevo cada vez que actualizas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna nueva llega con el icono ABC 123, sin tipo. El tipo se lo pones tú."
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
                        "value": "En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas."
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
                        "value": "En la pestaña Agregar columna (Add Column) del editor, pulsa Columna personalizada (Custom Column)."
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
                        "value": "En Nuevo nombre de columna (New column name), escribe calc_amount (importe calculado)."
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
                        "value": "En el campo de la fórmula ya hay un signo igual; no escribas otro. Haz doble clic en quantity en la lista de la derecha, escribe * y haz doble clic en unit_price. Pulsa Aceptar:"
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
                "id": "excel-columna-personalizada",
                "nombre": "Excel · Columna personalizada",
                "plantilla": "\"titulo\" \"nombre\" \"formula\" \"columnas\" \"insertar\" \"comprobacion\" \"botones\""
              },
              "descripcion": "El cuadro Columna personalizada. El nuevo nombre es calc_amount y la fórmula, resaltada, es =[quantity]*[unit_price]. A la derecha se ven cuatro de las columnas disponibles. Abajo dice que no se han detectado errores de sintaxis.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Columna personalizada"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "New column name",
                  "es": "Nuevo nombre de columna",
                  "id": "nombre",
                  "prefijo": "Nuevo nombre de columna:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "calc_amount"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del nombre",
                  "elegido": null,
                  "en": "Custom column formula",
                  "es": "Fórmula de columna personalizada",
                  "id": "formula",
                  "prefijo": "Fórmula de columna personalizada:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "=[quantity]*[unit_price]"
                },
                {
                  "activa": null,
                  "area": "columnas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la fórmula",
                  "elegido": null,
                  "en": "Available columns",
                  "es": "Columnas disponibles",
                  "id": "columnas-disponibles",
                  "prefijo": "Columnas disponibles:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "quantity",
                    "unit_price",
                    "status",
                    "channel"
                  ]
                },
                {
                  "activa": null,
                  "area": "insertar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la lista de columnas",
                  "elegido": null,
                  "en": "Insert",
                  "es": "Insertar",
                  "id": "insertar",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "<< Insertar"
                },
                {
                  "activa": null,
                  "area": "comprobacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo, a la izquierda",
                  "elegido": null,
                  "en": "Syntax check",
                  "es": "Comprobación",
                  "id": "comprobacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "✓ No se han detectado errores de sintaxis."
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "La columna aparece al final, con ABC 123. Haz clic en ese icono y elige Número entero:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la columna nueva calc_amount, sin tipo elegido. Está abierto su menú de tipos, resaltado, con Número entero elegido. Se ven los tres primeros pedidos, con 200, 300 y 600.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "quantity",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "unit_price",
                    "tipo": "entero"
                  },
                  {
                    "elegida": true,
                    "nombre": "calc_amount",
                    "tipo": "cualquiera"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "1"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "600"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Agregar columna",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "123 Número entero",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "1.2 Número decimal",
                    "123 Número entero",
                    "Fecha",
                    "ABC Texto"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Personalizada agregada"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/power-query/columna-personalizada-y-condicional/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con quantity, unit_price y la columna nueva calc_amount, elegida, con el icono de número entero. Sus valores son 200, 300, 600, 300, 100, 200, 300 y 100. Hay dos pasos nuevos, Personalizada agregada y Tipo cambiado1.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "quantity",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "unit_price",
                    "tipo": "entero"
                  },
                  {
                    "elegida": true,
                    "nombre": "calc_amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "1"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "600"
                    }
                  ],
                  [
                    {
                      "valor": "3"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "50"
                    },
                    {
                      "valor": "100"
                    }
                  ],
                  [
                    {
                      "valor": "4"
                    },
                    {
                      "valor": "50"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "1"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "50"
                    },
                    {
                      "valor": "100"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Agregar columna",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Tipo cambiado1",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Personalizada agregada",
                    "Tipo cambiado1"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "10 columnas, 8 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En el primer pedido, 2 × 100 = 200. Los ocho valores son iguales a los de amount y suman 2100, así que los importes de la tabla están bien."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Ya lo has comprobado y no necesitas la columna. Cierra el editor con la X y descarta los cambios. La consulta pedidos se queda como estaba."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Calcular importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una consulta tiene estas columnas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un envío. Café, 4 piezas de 250 gramos. Té, 10 piezas de 75 gramos. Azúcar, 6 piezas de 500 gramos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "piezas",
                  "resaltada": false
                },
                {
                  "nombre": "gramos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "café"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "250"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "té"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "75"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "azúcar"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ]
              ],
              "nombre": "envío"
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
                    "value": "Escribe la fórmula de una columna kilos. Un kilo son 1000 gramos."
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
                    "value": "¿Qué valor sale en cada fila y cuánto suman?"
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
                    "value": "¿Qué tipo le pones?"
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
    "ensena": "columna-personalizada",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el nombre de una columna con otra mayúscula:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con [quantity], en minúsculas, el primer pedido da 200. Con [Quantity], con mayúscula inicial, da Error.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fórmula",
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
                    "valor": "[quantity]*[unit_price]"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "[Quantity]*[unit_price]"
                  },
                  {
                    "resaltada": true,
                    "valor": "Error"
                  }
                ]
              ],
              "nombre": "primer pedido"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El cuadro dice que no hay errores, porque la fórmula está bien escrita. Al aceptar, todas las filas dicen Error: ninguna columna se llama así. Usa la lista del cuadro y no tendrás que escribir los nombres."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/columna-personalizada-y-condicional",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La cajera pasa un producto, mira cuántos llevas, mira el precio y escribe el total de esa línea. Después hace lo mismo con la siguiente. Cada línea se calcula con sus propios datos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres líneas. 2 unidades a 100 son 200. 1 a 300 son 300. 2 a 300 son 600. La columna total está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "unidades",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "total",
                  "resaltada": true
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
                    "resaltada": true,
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
                    "resaltada": true,
                    "valor": "300"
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
                    "resaltada": true,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "la cuenta de cada línea"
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
            "value": "En estas fórmulas los decimales van siempre con punto, aunque tu Excel use la coma."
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
            "value": "A añadir a una consulta una columna que se calcula con las demás."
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
            "value": "El importe de cada pedido debería ser unidades por precio. Quieres comprobarlo sin escribir nada en la tabla de ventas, que usan otras personas."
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
            "value": "Si todas las filas dan Error, sospecha del nombre de una columna."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un cálculo que solo sirve para comprobar no tiene por qué cargarse."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/add-a-custom-column-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/tipos-y-encabezados",
      "analisis-de-datos/excel/tablas-de-excel/columna-calculada-y"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "300 × 0.875 = 262.5. Le pones Número decimal. Con Número entero perderías el medio."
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
                    "value": "=[piezas]*[gramos]/1000"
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
                    "value": "Café: 4 × 250 / 1000 = 1. Té: 10 × 75 / 1000 = 0.75. Azúcar: 6 × 500 / 1000 = 3. En total, 4.75 kilos."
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
                    "value": "Número decimal. Con Número entero, el té quedaría en 1."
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
      "columna personalizada"
    ],
    "titulo": "Columna personalizada"
  },
  "analisis-de-datos/excel/power-query/configuracion-regional": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La tienda te manda otras tres fechas: 01/02/2026, 05/06/2026 y 07/08/2026. Tu computadora pone primero el día. Eliges Fecha en el icono, sin decir el país. ¿Cuántas dan Error? ¿Cuántas quedan bien?"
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
                "value": "configuración regional"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (locale) dice con las costumbres de qué país está escrito un dato: si va primero el día o el mes, y si los decimales llevan coma o punto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel usa la de tu computadora. En el editor puedes elegir otra para una sola columna, al cambiar su tipo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Importa sobre todo cuando la columna es texto y pasa a ser fecha o número. Una vez leída, la fecha es un día concreto, y en tu hoja se verá con tu orden de siempre."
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
                        "value": "En consultas.xlsx, en la hoja Scratch, selecciona A2450:A2452 y ponles el formato Texto (en Inicio, en la lista de formatos de número). Así Excel no toca lo que escribas."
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
                        "value": "Escribe esta lista:"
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
              "descripcion": "En A2450 escribe entrega, en A2451 03/04/2026 y en A2452 12/25/2026.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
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
                        "valor": "A2450"
                      },
                      {
                        "resaltada": false,
                        "valor": "entrega"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A2451"
                      },
                      {
                        "resaltada": false,
                        "valor": "03/04/2026"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A2452"
                      },
                      {
                        "resaltada": false,
                        "valor": "12/25/2026"
                      }
                    ]
                  ],
                  "nombre": "lista para Scratch"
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
                        "value": "Haz clic en A2450 y pulsa Datos > De una tabla o rango. Mira que La tabla tiene encabezados esté marcada; si no, márcala. Pulsa Aceptar."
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
                        "value": "Mira el icono de entrega. Tiene que ser el de texto. Si es otro, Excel ya ha leído las fechas a su manera: pasa el ratón por el paso Tipo cambiado y pulsa su X. Verás ABC 123. También sirve: el dato vuelve a ser el texto que escribiste."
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
                        "value": "Haz clic derecho en el encabezado entrega. Elige Cambiar tipo y después Usar configuración regional (Using Locale):"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la columna entrega, de texto, con 03/04/2026 y 12/25/2026. Está abierto el menú de la columna, resaltado, con Cambiar tipo y, dentro, Usar configuración regional, elegido.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "entrega",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "03/04/2026"
                    }
                  ],
                  [
                    {
                      "valor": "12/25/2026"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Usar configuración regional…",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Quitar",
                    "Cambiar tipo ▸",
                    "ABC Texto",
                    "Usar configuración regional…"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "Elige el tipo Fecha y la configuración Inglés (Estados Unidos). Pulsa Aceptar:"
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
                "id": "excel-tipo-con-configuracion-regional",
                "nombre": "Excel · Cambiar tipo con configuración regional",
                "plantilla": "\"titulo\" \"tipo\" \"region\" \"botones\""
              },
              "descripcion": "El cuadro Cambiar tipo con configuración regional. El tipo de datos es Fecha y la configuración regional es Inglés (Estados Unidos), los dos resaltados.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Cambiar tipo con configuración regional"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Data Type",
                  "es": "Tipo de datos",
                  "id": "tipo-de-datos",
                  "prefijo": "Tipo de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Fecha"
                },
                {
                  "activa": null,
                  "area": "region",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del tipo de datos",
                  "elegido": null,
                  "en": "Locale",
                  "es": "Configuración regional",
                  "id": "configuracion-regional",
                  "prefijo": "Configuración regional:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Inglés (Estados Unidos)"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
        "id": "analisis-de-datos/excel/power-query/configuracion-regional/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la columna entrega, que ahora lleva el icono de fecha. Las dos filas dicen 04/03/2026 y 25/12/2026.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "entrega",
                    "tipo": "fecha"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "04/03/2026"
                    }
                  ],
                  [
                    {
                      "valor": "25/12/2026"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Tipo cambiado con configuración regional"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "1 columna, 2 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Son el 4 de marzo y el 25 de diciembre, las fechas que quiso decir la tienda. Se ven con el día primero porque la figura es de una computadora que las escribe así. En una de Estados Unidos dirían 3/4/2026 y 12/25/2026."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Compara con lo que habría pasado al elegir Fecha en el icono, sin decir el país, en esa misma computadora:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Sin decir el país, 03/04/2026 queda como 3 de abril y 12/25/2026 da Error. Con Estados Unidos, quedan como 4 de marzo y 25 de diciembre.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "escrito",
                      "resaltada": false
                    },
                    {
                      "nombre": "sin país",
                      "resaltada": true
                    },
                    {
                      "nombre": "EE. UU.",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "03/04/2026"
                      },
                      {
                        "resaltada": true,
                        "valor": "3 abr"
                      },
                      {
                        "resaltada": false,
                        "valor": "4 mar"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "12/25/2026"
                      },
                      {
                        "resaltada": true,
                        "valor": "Error"
                      },
                      {
                        "resaltada": false,
                        "valor": "25 dic"
                      }
                    ]
                  ],
                  "nombre": "entrega como Fecha"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el editor con la X y descarta los cambios. La lista de Scratch puede quedarse."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer fechas de Estados Unidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un proveedor de España te manda dos precios como texto: 1,50 y 2,25. En España la coma separa los decimales. Tu Excel usa el punto para los decimales y la coma para los miles."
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
                    "value": "¿Qué tipo y qué configuración regional eliges en el cuadro?"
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
                    "value": "¿Cuánto deben sumar los dos precios?"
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
                    "value": "Sin decir el país, Excel puede pasar por alto la coma y leer 150 y 225. ¿Cuánto sumarían?"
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
    "ensena": "configuracion-regional",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir tu país en el cuadro. Es lo que Excel ya hacía sin preguntarte. Hay que elegir el de quien escribió los datos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/configuracion-regional",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La misma nota, leída por dos personas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "03/04/2026 es 3 de abril en México y 4 de marzo en Estados Unidos. 12/25/2026 no existe en México, porque no hay mes 25, y en Estados Unidos es 25 de diciembre.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escrito",
                  "resaltada": false
                },
                {
                  "nombre": "en México",
                  "resaltada": false
                },
                {
                  "nombre": "en EE. UU.",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "03/04/2026"
                  },
                  {
                    "resaltada": false,
                    "valor": "3 abr"
                  },
                  {
                    "resaltada": true,
                    "valor": "4 mar"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "12/25/2026"
                  },
                  {
                    "resaltada": false,
                    "valor": "no existe"
                  },
                  {
                    "resaltada": true,
                    "valor": "25 dic"
                  }
                ]
              ],
              "nombre": "la misma nota"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Ninguna lee mal. Falta saber de dónde es quien la escribió."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si todos los datos de una consulta vienen del mismo país, puedes fijarlo para todo el libro: Datos > Obtener datos > Opciones de consulta (Query Options) > Configuración regional, en la parte del libro actual. Lo que elijas en una columna manda sobre eso."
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
                    "value": "Un número escrito 1,250 puede ser mil doscientos cincuenta o uno y cuarto. Es el mismo problema, y se arregla en el mismo cuadro con el tipo Número decimal."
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
            "value": "A leer bien las fechas y los números que alguien escribió en otro país."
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
            "value": "Una tienda de Estados Unidos te manda sus entregas. Una dice 03/04/2026. Allí es el 4 de marzo. Tu Excel puede entender 3 de abril, y no te avisa."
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
            "value": "Que no haya errores no significa que las fechas estén bien."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pregunta de qué país viene el archivo antes de tocar el tipo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca un día mayor que 12: es el que delata el orden."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/set-a-locale-or-region-for-data-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/tipos-y-encabezados"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ninguna da Error y ninguna queda bien. Las tres existen con el día primero: 1 de febrero, 5 de junio y 7 de agosto. La tienda quería decir 2 de enero, 6 de mayo y 8 de julio."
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
                    "value": "Número decimal y español de España."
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
                    "value": "1.50 + 2.25 = 3.75."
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
                    "value": "150 + 225 = 375, cien veces más. Los precios parecen números normales, así que conviene comparar uno con el original."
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
      "configuración regional"
    ],
    "titulo": "Configuración regional"
  },
  "analisis-de-datos/excel/power-query/definicion": {
    "anticipa": [
      "pasos-aplicados"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que añades el pedido 109 al final de tSales y pulsas Datos > Actualizar todo. ¿Cuántas filas y columnas tendrá la tabla de la hoja pedidos?"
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
                "value": "Power Query"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es la parte de Excel que trae datos, los prepara y deja el resultado en una tabla nueva. Trabaja en tres partes:"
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
                    "children": [
                      {
                        "type": "text",
                        "value": "Extraer"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (extract): lee los datos de su origen. Puede ser un archivo o una tabla de tu libro."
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
                        "value": "Transformar"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (transform): les hace cambios, como quitar una columna. Los eliges en una ventana aparte, el Editor de Power Query."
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
                        "value": "Cargar"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (load): deja el resultado en una hoja."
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
            "value": "A ese camino se lo llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "ETL"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ", por las iniciales en inglés. Los pasos se guardan en una consulta, como las que ya creaste al importar. Power Query nunca modifica el origen."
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
                "value": "La hoja Sales (ventas) tiene la tabla tSales, con 8 pedidos y 9 columnas. Quieres una copia sin el precio por unidad."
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
                        "value": "Abre ventas.xlsx y pulsa Archivo > Guardar como (Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige Documentos. Escribe el nombre consultas y pulsa Guardar:"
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
                "id": "excel-guardar-como",
                "nombre": "Excel · Guardar como",
                "plantilla": "\"titulo\" \"carpeta\" \"nueva\" \"nombre\" \"tipo\" \"botones\""
              },
              "descripcion": "El cuadro Guardar como. La carpeta es Documentos y el nombre de archivo, resaltado, es consultas. El tipo es Libro de Excel (*.xlsx).",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Guardar como"
                },
                {
                  "activa": null,
                  "area": "carpeta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Folder",
                  "es": "Carpeta",
                  "id": "carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Documentos"
                },
                {
                  "activa": null,
                  "area": "nueva",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la carpeta",
                  "elegido": null,
                  "en": "New folder",
                  "es": "Nueva carpeta",
                  "id": "nueva-carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la parte baja del cuadro",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre de archivo",
                  "id": "nombre-de-archivo",
                  "prefijo": "Nombre de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "consultas"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del nombre de archivo",
                  "elegido": null,
                  "en": "Save as type",
                  "es": "Tipo",
                  "id": "tipo",
                  "prefijo": "Tipo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Libro de Excel (*.xlsx)"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                "value": "En este grupo trabajarás siempre en consultas.xlsx, que es una copia. ventas.xlsx se queda como está."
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
                        "value": "En la hoja Sales, haz clic en A2 o en cualquier otra celda de la tabla."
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
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa De una tabla o rango (From Table…). Se abre el Editor de Power Query:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El Editor de Power Query recién abierto. En el centro, resaltada, la vista previa muestra tres columnas, order_id, unit_price y channel, con los ocho pedidos. A la derecha están el nombre de la consulta, tSales, y dos pasos: Origen y Tipo cambiado. Abajo dice 9 columnas, 8 filas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "unit_price",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "channel",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "Online"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "Store"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "Online"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "Online"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "50"
                    },
                    {
                      "valor": "Store"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "50"
                    },
                    {
                      "valor": "Online"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "Store"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "50"
                    },
                    {
                      "valor": "Online"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "9 columnas, 8 filas"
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
                        "value": "En el centro están tus datos. La figura muestra 3 de las 9 columnas. El icono de cada encabezado dice su tipo, como viste al importar códigos."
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
                        "value": "A la derecha, en Configuración de la consulta (Query Settings), están el nombre de la consulta y sus pasos. Excel ya ha dado dos: Origen (Source) lee la tabla, y Tipo cambiado (Changed Type) elige los tipos."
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
                        "value": "Abajo a la izquierda se cuentan las columnas y las filas."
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
                        "value": "En Nombre (Name), borra tSales, escribe pedidos y pulsa Entrar."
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
                        "value": "Haz clic derecho en el encabezado unit_price (precio por unidad) y elige Quitar (Remove). La columna desaparece y a la derecha hay un paso más:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El Editor de Power Query después de quitar unit_price. La vista previa muestra order_id, status y channel. El nombre es pedidos. Los pasos son Origen, Tipo cambiado y Columnas quitadas. Abajo dice 8 columnas, 8 filas. Arriba, en la pestaña Inicio, está el botón Cerrar y cargar.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "channel",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Online"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Store"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "cancelled"
                    },
                    {
                      "valor": "Online"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Columnas quitadas",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Columnas quitadas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "8 columnas, 8 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra solo los tres primeros pedidos."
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
                        "value": "En la pestaña Inicio (Home) del editor, pulsa Cerrar y cargar (Close & Load)."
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
        "id": "analisis-de-datos/excel/power-query/definicion/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Aparece una hoja nueva, pedidos, con una tabla de 8 filas y 8 columnas. Aquí se ven las tres últimas:"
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
              "descripcion": "El libro consultas.xlsx con la hoja nueva pedidos. En las columnas F, G y H están status, channel y amount de los ocho pedidos.",
              "hoja": {
                "columns": [
                  "F",
                  "G",
                  "H"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "pedidos",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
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
                        "ref": "F2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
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
                        "ref": "F3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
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
                        "ref": "F4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "cancelled"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H4",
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
                        "ref": "F5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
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
                        "ref": "F6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H6",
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
                        "ref": "F7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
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
                        "ref": "F8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "pending"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H8",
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
                        "ref": "F9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "F2",
                "tabla": "A1:H9"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "F2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "completed"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "pedidos",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "A la derecha, el panel Consultas y conexiones tiene la consulta nueva:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel Consultas y conexiones con la pestaña Consultas elegida. En la lista está pedidos, con 8 filas cargadas.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas."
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
                "value": "Vuelve a Sales: tSales sigue con sus 9 columnas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Lo que hiciste tiene las tres partes. Extraer fue leer tSales. Transformar fue quitar unit_price. Cargar fue dejar el resultado en la hoja pedidos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro (Archivo > Guardar). Hazlo cada vez que cargues algo en este grupo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear consulta"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un club te manda cada lunes la lista de socios, siempre con las mismas 6 columnas. Tú quitas dos, teléfono y notas, y dejas el resultado en una hoja. Lo haces con una consulta."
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
                    "value": "Di qué es aquí extraer, qué es transformar y qué es cargar."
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
                    "value": "El primer lunes la lista tiene 40 socios. El segundo te mandan otra con 45. La guardas en el mismo sitio y con el mismo nombre que la anterior, y actualizas. ¿Cuántas filas y columnas tiene ahora tu tabla?"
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
    "ensena": "power-query",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hacer clic en la hoja con el editor abierto y creer que Excel se ha bloqueado. No responde porque espera a que termines en la otra ventana. Pulsa Cerrar y cargar, o cierra el editor, y la hoja vuelve a funcionar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera vez que usas una cafetera le dices qué hacer: moler, calentar y servir. Desde entonces solo cambias los granos y pulsas un botón. Los granos son nuevos y los pasos son los mismos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tu tabla de hoy pasa por los pasos guardados y sale una tabla preparada. El mes que viene entran otros datos, y los pasos hacen los mismos cambios.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Tu tabla, hoy"
                },
                {
                  "rotulo": "Tu tabla, el mes que viene"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Tu tabla, hoy",
                  "hasta": "Los pasos guardados",
                  "rotulo": ""
                },
                {
                  "desde": "Tu tabla, el mes que viene",
                  "hasta": "Los pasos guardados",
                  "rotulo": "otros datos"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Los pasos guardados"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Los pasos guardados",
                  "hasta": "Una tabla preparada",
                  "rotulo": "mismos cambios"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Una tabla preparada"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Tu tabla, hoy → Los pasos guardados",
            "Tu tabla, el mes que viene → Los pasos guardados: otros datos",
            "Los pasos guardados → Una tabla preparada: mismos cambios"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      }
    ],
    "nota": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Los nombres cambian un poco con la versión: Desde una tabla o rango, De tabla o rango. También los de los pasos."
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
                    "value": "En Mac, el editor se abre en Datos > Obtener datos (Power Query) (Get Data). En Excel para la web, parte de Power Query solo está en algunos planes. Si no encuentras un botón, puedes seguir el grupo con las figuras."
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
            "value": "A preparar una tabla con pasos que Excel guarda y puede repetir por ti."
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
            "value": "Cada mes te llega la misma lista de pedidos. Cada mes borras la misma columna, corriges las mismas fechas y copias el resultado a otra hoja. Si un día olvidas un cambio, nadie lo nota hasta que el informe sale mal."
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
            "value": "Un trabajo que repites cada mes merece una consulta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Un dato está mal? Corrígelo en el origen, no en la tabla cargada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/about-power-query-in-excel",
    "requiere": [
      "analisis-de-datos/excel/tablas-de-excel/definicion",
      "analisis-de-datos/excel/importacion-y-conexiones/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "9 filas y 8 columnas. Excel vuelve a leer tSales, encuentra un pedido más y repite los pasos. También quita otra vez unit_price, sin que tú hagas nada."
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
                    "value": "Extraer es leer la lista del club. Transformar es quitar teléfono y notas. Cargar es dejar la tabla en tu hoja."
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
                    "value": "45 filas y 4 columnas. Las filas son las de la lista nueva, y los pasos quitan otra vez las dos columnas: 6 − 2 = 4."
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
      "ETL"
    ],
    "titulo": "Power Query"
  },
  "analisis-de-datos/excel/power-query/elegir-columnas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que tSales gana una columna notes (notas) y pulsas Actualizar todo. ¿Aparece en la hoja completados? ¿Y en la hoja pedidos, cuya consulta no quita ninguna columna?"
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
            "value": "El editor tiene dos órdenes parecidas. Primero eliges columnas y después una de ellas:"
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
                    "value": "Quitar columnas (Remove Columns) quita las elegidas. El paso guarda los nombres de las que quitas."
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
                        "value": "Quitar otras columnas"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Remove Other Columns) quita todas menos las elegidas. El paso guarda los nombres de las que se quedan."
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
            "value": "Hoy el resultado puede ser el mismo. La diferencia aparece cuando el origen gana una columna: con la primera entra y con la segunda no."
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
                        "value": "En consultas.xlsx, haz doble clic en completados, en el panel de consultas."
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
                        "value": "Haz clic en el encabezado order_id (número de pedido). Mantén pulsada la tecla Ctrl (Comando en Mac) y haz clic en customer_id (código de cliente) y en amount (importe). Las tres quedan elegidas."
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
                        "value": "Suelta la tecla. Haz clic derecho en amount y elige Quitar otras columnas:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con completados. Se ven order_id, customer_id y amount, las tres elegidas, y el menú de la columna, resaltado, con Quitar otras columnas elegido.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": true,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": true,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "C3"
                    },
                    {
                      "valor": "300"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Quitar otras columnas",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Copiar",
                    "Quitar",
                    "Quitar otras columnas",
                    "Duplicar columna"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "completados"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Filas filtradas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                "value": "La figura muestra solo esas tres columnas y los tres primeros pedidos."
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
                        "value": "En Inicio, pulsa Cerrar y cargar."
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
        "id": "analisis-de-datos/excel/power-query/elegir-columnas/1",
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
              "descripcion": "La hoja completados con tres columnas, order_id, customer_id y amount, y seis pedidos. 101 C1 200, 102 C2 300, 104 C3 300, 105 C2 100, 106 C1 200 y 108 C3 100.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "completados",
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
                        "value": "customer_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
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
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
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
                        "ref": "A3",
                        "selected": false,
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
                        "value": "C2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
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
                        "ref": "A4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "104"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "C3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "A5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "105"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "C2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": "fila",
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
                        "tabla": "banda",
                        "value": "106"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "200"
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
                        "value": "108"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "C3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "C2",
                "tabla": "A1:C7"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "C2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "200"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "completados",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "Quedan 6 filas y 3 columnas. El filtro por status sigue funcionando aunque status ya no se vea. Los pasos van en orden: primero se filtra y después se quitan columnas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Ya tienes la lista de pedidos completados para enviarla. No envíes consultas.xlsx, porque su hoja Sales lleva los ocho pedidos. Selecciona A1:C7 en la hoja completados, copia, abre un libro nuevo y usa Pegado especial > Valores. Ese libro solo lleva la lista."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Dejar tres columnas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una lista de alumnos tiene cinco columnas: nombre, teléfono, correo, ciudad y edad. Para mandar un aviso necesitas nombre y correo."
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
                    "value": "¿Cuántas columnas tienes que elegir si usas Quitar columnas? ¿Y si usas Quitar otras columnas?"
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
                    "value": "En enero la lista gana la columna alergias. ¿Cuántas columnas carga cada una de las dos consultas después de actualizar?"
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
                    "value": "¿Cuál de las dos prefieres para el aviso?"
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
    "ensena": "quitar-otras-columnas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quitar status antes de filtrar por status. Al llegar al filtro, esa columna ya no existe y no hay flecha que pulsar. Filtra primero y quita columnas al final. Si ya lo hiciste al revés, borra el paso que las quita y vuelve a empezar desde ahí."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/elegir-columnas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vas de viaje y le dejas a alguien una nota para hacer tu maleta. Puedes escribir lo que no debe meter o lo que sí. Si en el armario aparece un abrigo nuevo, con la primera nota acaba en la maleta. Con la segunda, no."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con la nota que dice no metas botas, el abrigo nuevo va en la maleta. Con la nota que dice mete solo camisa, el abrigo nuevo se queda. Las dos filas del abrigo están resaltadas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "en el armario",
                  "resaltada": false
                },
                {
                  "nombre": "¿va?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "camisa"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "botas"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "abrigo nuevo"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "nota: no metas botas"
            },
            {
              "columnas": [
                {
                  "nombre": "en el armario",
                  "resaltada": false
                },
                {
                  "nombre": "¿va?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "camisa"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "botas"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "abrigo nuevo"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "nota: mete solo camisa"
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
            "value": "Elegir columnas (Choose Columns), en la pestaña Inicio, es más cómodo cuando hay muchas. Muestra la lista con una casilla por columna, y también guarda los nombres que se quedan."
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
            "value": "A quedarte con unas pocas columnas y con ninguna más, tampoco las que lleguen mañana."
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
            "value": "La lista de completados tiene nueve columnas y solo necesitas tres. Quitar las otras seis una por una es lento. Y si mañana alguien añade una columna con notas internas, saldrá en tu lista."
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
            "value": "Di lo que quieres, no lo que sobra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Menos columnas, menos cosas que revisar y menos que se escape."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/remove-columns-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En completados no: su último paso solo deja pasar tres nombres. En pedidos sí, y la hoja pasa a tener 10 columnas."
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
                    "value": "Tres con la primera: teléfono, ciudad y edad. Dos con la segunda: nombre y correo."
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
                    "value": "La primera carga 3: nombre, correo y alergias. La segunda sigue en 2."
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
                    "value": "Quitar otras columnas. Un dato privado como las alergias no debe salir en un aviso solo porque alguien lo añadió a la lista."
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
      "Quitar otras columnas"
    ],
    "titulo": "Quitar otras columnas"
  },
  "analisis-de-datos/excel/power-query/encabezados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un archivo tiene 31 líneas y la primera lleva los nombres. En el editor sale con Columna1, Columna2 y Columna3. ¿Cuántas filas cuenta el editor antes de pulsar el botón? ¿Y después?"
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
                "value": "Promover los encabezados"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (promote headers) es subir la primera fila de datos al sitio de los nombres de columna. Esa fila deja de contar como dato, así que queda una fila menos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el editor lo hace el botón Usar la primera fila como encabezado (Use First Row as Headers), en la pestaña Inicio. Después Excel vuelve a mirar los tipos. Mientras el nombre estaba entre los números, la columna mezclaba texto y números. Sin él, solo quedan números."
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
                        "value": "En consultas.xlsx, en la hoja Scratch (borrador), escribe esta lista:"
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
              "descripcion": "En A2440 escribe producto y en B2440 kilos. En A2441 arroz y en B2441 12. En A2442 café y en B2442 8.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
                      "resaltada": false
                    },
                    {
                      "nombre": "escribe",
                      "resaltada": false
                    },
                    {
                      "nombre": "celda ",
                      "resaltada": false
                    },
                    {
                      "nombre": "escribe ",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "A2440"
                      },
                      {
                        "resaltada": false,
                        "valor": "producto"
                      },
                      {
                        "resaltada": false,
                        "valor": "B2440"
                      },
                      {
                        "resaltada": false,
                        "valor": "kilos"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A2441"
                      },
                      {
                        "resaltada": false,
                        "valor": "arroz"
                      },
                      {
                        "resaltada": false,
                        "valor": "B2441"
                      },
                      {
                        "resaltada": false,
                        "valor": "12"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A2442"
                      },
                      {
                        "resaltada": false,
                        "valor": "café"
                      },
                      {
                        "resaltada": false,
                        "valor": "B2442"
                      },
                      {
                        "resaltada": false,
                        "valor": "8"
                      }
                    ]
                  ],
                  "nombre": "lista para Scratch"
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
                        "value": "Haz clic en A2440 y pulsa Datos > De una tabla o rango. Como la lista aún no es una tabla, Excel abre el cuadro Crear tabla."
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
                        "value": "Desmarca La tabla tiene encabezados (My table has headers) y pulsa Aceptar. Lo haces a propósito, para ver los nombres como una fila más, igual que llegan de muchos archivos:"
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
                "id": "excel-crear-tabla",
                "nombre": "Excel · Crear tabla",
                "plantilla": "\"titulo\" \"rango\" \"casilla\" \"botones\""
              },
              "descripcion": "El cuadro Crear tabla con el rango $A$2440:$B$2442. La casilla La tabla tiene encabezados, resaltada, está sin marcar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Crear tabla"
                },
                {
                  "activa": null,
                  "area": "rango",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Table data",
                  "es": "Datos de la tabla",
                  "id": "rango",
                  "prefijo": "¿Dónde están los datos de la tabla?",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "=$A$2440:$B$2442"
                },
                {
                  "activa": null,
                  "area": "casilla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del rango",
                  "elegido": null,
                  "en": "My table has headers",
                  "es": "La tabla tiene encabezados",
                  "id": "encabezados",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "☐ La tabla tiene encabezados"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la lista. Las columnas se llaman Columna1 y Columna2, y la primera fila, producto y kilos, está entre los datos. Columna2 lleva el icono ABC 123. Abajo dice 2 columnas, 3 filas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "Columna1",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "Columna2",
                    "tipo": "cualquiera"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "producto"
                    },
                    {
                      "valor": "kilos"
                    }
                  ],
                  [
                    {
                      "valor": "arroz"
                    },
                    {
                      "valor": "12"
                    }
                  ],
                  [
                    {
                      "valor": "café"
                    },
                    {
                      "valor": "8"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "2 columnas, 3 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Columna2 lleva ABC 123, sin tipo elegido, porque kilos es texto y 12 y 8 son números."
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
                        "value": "En la pestaña Inicio del editor, pulsa Usar la primera fila como encabezado."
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
        "id": "analisis-de-datos/excel/power-query/encabezados/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor después de promover los encabezados. Las columnas se llaman producto, con icono de texto, y kilos, con icono de número entero. Quedan dos filas: arroz con 12 y café con 8. Los pasos son Origen, Tipo cambiado, Encabezados promovidos y Tipo cambiado1.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "producto",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "kilos",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "arroz"
                    },
                    {
                      "valor": "12"
                    }
                  ],
                  [
                    {
                      "valor": "café"
                    },
                    {
                      "valor": "8"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Usar la primera fila como encabezado ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Tipo cambiado1",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Encabezados promovidos",
                    "Tipo cambiado1"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "2 columnas, 2 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Quedan 2 filas, arroz y café. Excel ha añadido dos pasos: subir los nombres y volver a elegir los tipos. Ahora kilos lleva 123, de número entero."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Era una práctica, así que no la cargues. Cierra el editor con la X de la esquina de la ventana. Cuando pregunte si quieres conservar los cambios, pulsa el botón de descartar (Discard). La consulta no se guarda. En Scratch, tu lista es ahora una tabla con los encabezados Columna1 y Columna2. Descartar la consulta no la cambia, y puede quedarse así."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Subir los nombres a su sitio"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribiste una lista en una hoja y el editor la muestra así:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Columna1 y Columna2 con cuatro filas: ciudad y visitas, Lima y 12, Quito y 9, Cusco y 20.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "Columna1",
                  "resaltada": false
                },
                {
                  "nombre": "Columna2",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ciudad"
                  },
                  {
                    "resaltada": false,
                    "valor": "visitas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Lima"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Quito"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cusco"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ]
              ],
              "nombre": "en el editor"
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
                    "value": "¿Cómo se llamarán las columnas después de promover los encabezados? ¿Cuántas filas quedarán?"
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
                    "value": "¿Qué icono esperas en la segunda columna antes y después?"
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
                    "value": "¿Cuánto suman las visitas?"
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
    "ensena": "promover-encabezados",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsar el botón cuando los nombres ya están en su sitio. En la lista de antes, arroz y 12 pasarían a ser los nombres de las columnas y solo quedaría café. No hay que corregirlo a mano: borra los pasos que se acaban de añadir."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/encabezados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una lista de asistencia alguien escribió «Nombre» en el primer renglón, y al pasar lista llamaron a un alumno llamado Nombre. Esa palabra no es un alumno. Tenía que ir arriba, como título."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La lista llegó con el título Columna1 y tres filas: Nombre, resaltada, Ana y Luis. Con Nombre subido a título quedan dos filas: Ana y Luis.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "Columna1",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Nombre"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ]
              ],
              "nombre": "como llegó"
            },
            {
              "columnas": [
                {
                  "nombre": "Nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ]
              ],
              "nombre": "con su título"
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
            "value": "La flecha ▾ del botón tiene la opción contraria, Usar encabezados como primera fila (Use Headers as First Row). Si dos columnas traen el mismo nombre, Excel añade algo al segundo para distinguirlos."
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
            "value": "A convertir la primera fila de datos en los nombres de las columnas."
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
            "value": "Traes una lista al editor y sus columnas se llaman Columna1 y Columna2. Nadie las llamó así. Los nombres de verdad están debajo, en la primera fila, como si fueran un producto más."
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
            "value": "Columna1 es una pista: busca los nombres en la primera fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Un producto llamado producto? Falta promover."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/promote-or-demote-rows-and-column-headers-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/pasos-aplicados",
      "analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "31 antes y 30 después. La línea de los nombres se contaba como dato y ahora está arriba."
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
                    "value": "ciudad y visitas. Quedan 3 filas de las 4."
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
                    "value": "Antes, ABC 123, porque mezcla la palabra visitas con números. Después, 123: solo quedan 12, 9 y 20."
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
                    "value": "12 + 9 + 20 = 41."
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
      "promover los encabezados"
    ],
    "titulo": "Promover los encabezados"
  },
  "analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que el pedido 107, de 300, pasa de pending a completed en tSales y pulsas Actualizar todo. ¿Cuántas filas tendrá la hoja completados, y cuánto sumarán sus importes?"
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
                "value": "Filtrar las filas de una consulta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (filter rows) es dejar pasar solo las que cumplen una condición. Las demás no llegan a la hoja donde cargas. En la tabla original siguen todas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se hace con la flecha ▾ del encabezado, y hay dos formas:"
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
                    "value": "Marcar los valores que quieres, como en la hoja."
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
                    "value": "Elegir una condición, como «mayor o igual que 200». Con números está en Filtros de número (Number Filters); con fechas, en Filtros de fecha (Date Filters)."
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
            "value": "El filtro queda como un paso. Al actualizar, se aplica también a las filas nuevas."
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
                "value": "Vas a crear una segunda consulta con la misma tabla de origen."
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
                        "value": "En consultas.xlsx, en la hoja Sales, haz clic en A2 y pulsa Datos > De una tabla o rango."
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
                        "value": "En Nombre, cambia tSales por completados y pulsa Entrar."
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
                        "value": "Haz clic en la flecha ▾ de status (estado). Hay tres valores: cancelled (cancelado), completed (completado) y pending (pendiente). Deja marcado solo completed y pulsa Aceptar:"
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
                "id": "excel-filtro",
                "nombre": "Excel · menú de filtro",
                "plantilla": "\"orden\" \"borrar\" \"condiciones\" \"submenu\" \"lista\" \"botones\""
              },
              "descripcion": "El menú de filtro de status. En la lista de valores, resaltada, solo está marcado completed. cancelled y pending están sin marcar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "orden",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "arriba del menú",
                  "elegido": null,
                  "en": "Sort",
                  "es": "Ordenar",
                  "id": "orden",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": [
                    "Ordenar de A a Z",
                    "Ordenar de Z a A"
                  ]
                },
                {
                  "activa": null,
                  "area": "borrar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de las opciones de orden",
                  "elegido": null,
                  "en": "Clear Filter",
                  "es": "Borrar filtro",
                  "id": "borrar",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "condiciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro del menú",
                  "elegido": null,
                  "en": "Column filters",
                  "es": "Filtros de la columna",
                  "id": "condiciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Filtros de texto ▸"
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha del menú, al elegir los filtros de la columna",
                  "elegido": null,
                  "en": "Conditions",
                  "es": "Condiciones",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo, con una casilla por valor",
                  "elegido": null,
                  "en": "List of values",
                  "es": "Lista de valores",
                  "id": "valores",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "☐ (Seleccionar todo)",
                    "☐ cancelled",
                    "☑ completed",
                    "☐ pending"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del menú",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta completados y un paso nuevo, Filas filtradas. La vista previa muestra seis pedidos, todos completed: 101, 102, 104, 105, 106 y 108. Abajo dice 9 columnas, 6 filas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "100"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "100"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "completados"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Filas filtradas",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Filas filtradas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "9 columnas, 6 filas"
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
                        "value": "En Inicio, pulsa Cerrar y cargar."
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
        "id": "analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas/1",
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
              "descripcion": "La hoja nueva completados. Se ven status, channel y amount de seis pedidos, todos completed. Los importes son 200, 300, 300, 100, 200 y 100.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "completados",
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
                        "value": "completed"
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
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "fila",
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
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "200"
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
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "G2",
                "tabla": "A1:I7"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "G2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "completed"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "completados",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "La hoja nueva tiene 6 filas y 9 columnas; aquí se ven las tres últimas. Faltan los pedidos 103 y 107, y sus filas no están ocultas: no han llegado. Los seis importes suman 1200."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel Consultas y conexiones con dos consultas. pedidos tiene 8 filas cargadas y completados tiene 6.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas.",
                    "completados · 6 filas cargadas."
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
                "value": "Las dos consultas leen la misma tabla y cada una tiene sus pasos. tSales sigue con sus 8 pedidos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si miras order_date (fecha del pedido), las fechas vuelven a llevar 0:00. El tipo lo cambiaste en pedidos, y esta consulta tiene sus propios pasos. En la ficha siguiente quitarás esa columna."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Preparar ventas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio tiene cinco socios con estas cuotas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuotas de cinco socios: Ana 20, Luis 35, Marta 50, Leo 35 y Eva 10.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "socio",
                  "resaltada": false
                },
                {
                  "nombre": "cuota",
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
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ]
              ],
              "nombre": "cuotas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una consulta filtras cuota con la condición «mayor o igual que 35» y cargas."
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
                    "value": "¿Qué socios llegan a la hoja y cuánto suman sus cuotas?"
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
                    "value": "¿Dónde están los demás?"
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
                    "value": "Al mes siguiente la cuota de Ana sube a 40. ¿Cuántas filas hay después de actualizar?"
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
    "ensena": "filtrar-filas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el valor con otra mayúscula. Para una consulta son dos valores distintos, aunque el filtro de la hoja los trate igual:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el filtro que deja pasar solo completed, escrito en minúsculas, un pedido con completed pasa y uno con Completed, con mayúscula inicial, no.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escrito",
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
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Completed"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "filtro: solo completed"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira la lista de valores del menú. Si aparecen los dos, marca los dos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tapar no es colar. Si tapas con la mano la pulpa de un vaso de jugo, la pulpa sigue en el vaso. Si pasas el jugo por un colador, al vaso solo llega el jugo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el filtro de la hoja, el pedido 103, cancelled, sigue en la hoja pero oculto, resaltado. Con el filtro de la consulta, a la hoja solo llegan el 102 y el 104.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pedido",
                  "resaltada": false
                },
                {
                  "nombre": "estado",
                  "resaltada": false
                },
                {
                  "nombre": "en la hoja",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "se ve"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
                    "valor": "cancelled"
                  },
                  {
                    "resaltada": true,
                    "valor": "oculto"
                  }
                ],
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
                    "valor": "se ve"
                  }
                ]
              ],
              "nombre": "filtro de la hoja: tapar"
            },
            {
              "columnas": [
                {
                  "nombre": "pedido",
                  "resaltada": false
                },
                {
                  "nombre": "estado",
                  "resaltada": false
                },
                {
                  "nombre": "en la hoja",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  },
                  {
                    "resaltada": false,
                    "valor": "se ve"
                  }
                ],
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
                    "valor": "se ve"
                  }
                ]
              ],
              "nombre": "filtro de la consulta: colar"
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
            "value": "Con miles de filas, el menú no muestra todos los valores y tiene un botón Cargar más (Load more). También puedes usar una condición y escribir tú el valor."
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
            "value": "A cargar en la hoja solo las filas que te interesan."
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
            "value": "Vas a mandar la lista de pedidos completados. Si escondes los demás con el botón de filtro de la hoja, siguen ahí. Quien reciba el libro solo tiene que borrar el filtro para verlos."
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
            "value": "Antes de enviar un libro, mira qué lleva en las demás hojas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Faltan filas en la hoja? Mira si hay un paso de filtro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-ES/Excel/filter-data-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/pasos-aplicados",
      "analisis-de-datos/excel/ordenar-y-filtrar/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "7 filas y 1200 + 300 = 1500. El paso no guardó una lista de pedidos. Guardó la condición, y ahora el 107 la cumple."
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
                    "value": "Luis, Marta y Leo: 35 + 50 + 35 = 120. El 35 cuenta, porque la condición dice «o igual»."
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
                    "value": "En la tabla original, que no ha cambiado. En la hoja cargada no están, ni siquiera ocultos."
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
                    "value": "4 filas. 40 es mayor que 35, así que Ana también pasa."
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
      "Filtrar filas",
      "filtrar las filas de una consulta"
    ],
    "titulo": "Filtrar las filas de una consulta"
  },
  "analisis-de-datos/excel/power-query/group-by": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que en ese cuadro eliges Recuento de filas en lugar de Suma. ¿Qué número sale en cada estado? ¿Cuánto deben sumar los tres?"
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
                "value": "Agrupar por"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Group By) junta las filas que tienen el mismo valor en una columna y deja una fila por cada valor. Tú decides cuatro cosas:"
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
                    "value": "La columna que forma los grupos."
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
                    "value": "La operación con cada grupo."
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
                    "value": "Qué columna se usa para calcular."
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
                    "value": "El nombre de la columna nueva, donde va el resultado."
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
            "value": "Estas son las operaciones más usadas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco operaciones. Suma da el total, Promedio el promedio, Mín. el menor, Máx. el mayor y Recuento de filas cuántas filas hay en el grupo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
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
                    "valor": "Suma"
                  },
                  {
                    "resaltada": false,
                    "valor": "el total"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Promedio"
                  },
                  {
                    "resaltada": false,
                    "valor": "el promedio"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Mín."
                  },
                  {
                    "resaltada": false,
                    "valor": "el menor"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Máx."
                  },
                  {
                    "resaltada": false,
                    "valor": "el mayor"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Recuento de filas"
                  },
                  {
                    "resaltada": false,
                    "valor": "cuántas filas"
                  }
                ]
              ],
              "nombre": "operaciones"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los nombres en inglés van en el mismo orden (Sum, Average, Min, Max y Count Rows)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo quedan la columna de los grupos y la del resultado. Las demás desaparecen."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tabla dinámica también resume por grupos. Aquí el resumen es un paso más, y después puedes seguir añadiendo otros."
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
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Sales. Se ven status, channel y amount de los ocho pedidos. Seis son completed, uno cancelled, de 600, y uno pending, de 300.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Sales",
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
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "G2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "completed"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "De las nueve columnas se ven tres. Interesan status (estado) y amount (importe). Si en tu hoja I2 dice $200.00, vale lo mismo: solo cambia el formato."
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
                        "value": "En consultas.xlsx, en la hoja Sales, haz clic en A2 y pulsa Datos > De una tabla o rango."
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
                        "value": "Haz clic en el encabezado status. En Inicio, pulsa Agrupar por."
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
                        "value": "Rellena el cuadro y pulsa Aceptar:"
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
                "id": "excel-agrupar-por",
                "nombre": "Excel · Agrupar por",
                "plantilla": "\"titulo\" \"modo\" \"agrupacion\" \"nombre\" \"operacion\" \"columna\" \"segunda\" \"agregar\" \"botones\""
              },
              "descripcion": "El cuadro Agrupar por en modo Básico. Se agrupa por status. La columna nueva se llama total, la operación es Suma y la columna es amount.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Agrupar por"
                },
                {
                  "activa": null,
                  "area": "modo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Mode",
                  "es": "Modo",
                  "id": "modo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "◉ Básico",
                    "○ Uso avanzado"
                  ]
                },
                {
                  "activa": null,
                  "area": "agrupacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del modo",
                  "elegido": null,
                  "en": "Column to group by",
                  "es": "Columna para agrupar",
                  "id": "agrupacion",
                  "prefijo": "Agrupar por:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "status"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la columna para agrupar, a la izquierda",
                  "elegido": null,
                  "en": "New column name",
                  "es": "Nuevo nombre de columna",
                  "id": "nombre",
                  "prefijo": "Nuevo nombre de columna:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "total"
                },
                {
                  "activa": null,
                  "area": "operacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del nombre",
                  "elegido": null,
                  "en": "Operation",
                  "es": "Operación",
                  "id": "operacion",
                  "prefijo": "Operación:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Suma"
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la operación",
                  "elegido": null,
                  "en": "Column",
                  "es": "Columna",
                  "id": "columna",
                  "prefijo": "Columna:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "amount"
                },
                {
                  "activa": null,
                  "area": "segunda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la primera, tras pulsar Agregar agregación",
                  "elegido": null,
                  "en": "Second aggregation",
                  "es": "Segunda agregación",
                  "id": "segunda-agregacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "agregar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de las agregaciones",
                  "elegido": null,
                  "en": "Add aggregation",
                  "es": "Agregar agregación",
                  "id": "agregar-agregacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "En Agrupar por ya está status, porque era la columna elegida."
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
                        "value": "En Nuevo nombre de columna escribe total."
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
                        "value": "En Operación elige Suma, y en Columna, amount."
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
        "id": "analisis-de-datos/excel/power-query/group-by/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con dos columnas, status y total, y tres filas. completed 1200, cancelled 600 y pending 300. El último paso es Filas agrupadas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "total",
                    "tipo": "decimal"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "1200"
                    }
                  ],
                  [
                    {
                      "valor": "cancelled"
                    },
                    {
                      "valor": "600"
                    }
                  ],
                  [
                    {
                      "valor": "pending"
                    },
                    {
                      "valor": "300"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Agrupar por"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Filas agrupadas",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Filas agrupadas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "2 columnas, 3 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Tres estados, tres filas. 1200 + 600 + 300 = 2100, lo mismo que suman los ocho pedidos. En tu editor las filas pueden salir en otro orden. La columna total lleva 1.2, de Número decimal. Es normal y no cambia la suma."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el editor con la X y descarta los cambios."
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
            "value": "Estos son tus gastos de la semana:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco gastos. Comida 20, taxi 8, comida 12, libros 15 y taxi 5.",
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
                    "valor": "comida"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "taxi"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "comida"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "libros"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "taxi"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "gastos"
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
                    "value": "Agrupas por tipo y pides la Suma de importe. ¿Cuántas filas salen y con qué totales?"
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
                    "value": "¿Cómo compruebas que no falta ningún gasto?"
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
                    "value": "¿Qué saldría con Máx. en lugar de Suma?"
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
    "ensena": "agrupar-por",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Agrupar por una columna que no se repite. Con order_id (número de pedido) saldrían ocho grupos de una fila cada uno, y parecería que la orden no ha hecho nada. Si el resultado tiene tantas filas como antes, revisa la columna de los grupos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/group-by",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vacías una alcancía, o hucha, en la mesa. Haces un montón con las monedas de 5, otro con las de 2 y otro con las de 1. Después cuentas cada montón. No decidiste antes cuántos montones habría: salieron de las monedas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la mesa hay seis monedas, 5, 1, 5, 2, 1 y 1. Por montones son dos de 5, que hacen 10, una de 2, que hace 2, y tres de 1, que hacen 3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "valor",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "en la mesa"
            },
            {
              "columnas": [
                {
                  "nombre": "montón",
                  "resaltada": false
                },
                {
                  "nombre": "cuántas",
                  "resaltada": false
                },
                {
                  "nombre": "dinero",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "de 5"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "de 2"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "de 1"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "por montones"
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
            "value": "El modo Uso avanzado (Advanced) deja agrupar por varias columnas y pedir varios resultados a la vez, como el total y el número de pedidos."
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
            "value": "A pasar de muchas filas a una por grupo, con su total."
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
            "value": "Tienes ocho pedidos y te preguntan cuánto dinero hay en cada estado. Con SUMIF tendrías que escribir tú la lista de estados. Si mañana aparece uno nuevo, faltaría en tu resumen."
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
            "value": "Si pediste Suma, los grupos juntos deben dar el total de antes. Con Máx. o Promedio, esa prueba no sirve."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para dejar fuera algunos pedidos, filtra antes de agrupar: después ya no tienes sus columnas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/group-rows-of-data-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/pasos-aplicados",
      "analisis-de-datos/excel/agregaciones-condicionales/sumif"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "completed 6, cancelled 1 y pending 1. Suman 8, los pedidos que había."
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
                    "value": "Tres filas: comida 32, taxi 13 y libros 15."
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
                    "value": "32 + 13 + 15 = 60, y los cinco gastos también suman 20 + 8 + 12 + 15 + 5 = 60."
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
                    "value": "El gasto más grande de cada tipo: comida 20, taxi 8 y libros 15."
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
      "Agrupar por"
    ],
    "titulo": "Agrupar por"
  },
  "analisis-de-datos/excel/power-query/limpiar-texto-null-y-duplicados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que el contacto 3 hubiera escrito su correo así: Ana@example.com, con mayúscula. ¿Cuántas filas quedarían? ¿Qué paso añadirías, y dónde?"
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
                "value": "Quitar duplicados en una consulta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Remove Duplicates) deja una sola fila por cada valor distinto de las columnas que elijas."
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
                    "value": "Solo mira las columnas elegidas. Con una, basta que se repita en esa. Con varias, tiene que repetirse la combinación."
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
                    "value": "Las mayúsculas cuentan: Ana y ana son dos."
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
                    "value": "A diferencia del botón de la hoja, no promete que se quede la primera de las repetidas. Si solo dejas la columna que comparas, da igual cuál sea."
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
            "value": "La tabla de la hoja conserva todas sus filas."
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
                "value": "La hoja Leads (contactos) tiene cinco contactos, con su número, su correo y por dónde llegaron:"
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
              "descripcion": "La hoja Leads con cinco contactos. Se ven su número y su correo. El correo de ana está en las filas 2, 4 y 6, el de luis en la 3 y el de eva en la 5.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Leads",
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
                        "value": "lead_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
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
                        "ref": "A2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "A3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "A4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "ana@example.com"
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
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "eva@example.com"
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
                        "value": "5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "ana@example.com"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "A2",
                "tabla": "A1:C6"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "A2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "1"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "Leads",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "En consultas.xlsx, en la hoja Leads, haz clic en A2 y pulsa Datos > De una tabla o rango."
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
                        "value": "Haz clic derecho en el encabezado email (correo) y elige Quitar otras columnas. Quedan cinco correos."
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
                        "value": "Haz clic derecho otra vez en email y elige Quitar duplicados (Remove Duplicates):"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la columna email y cinco filas. ana aparece en la primera, la tercera y la quinta. Está abierto el menú de la columna, resaltado, con Quitar duplicados elegido.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "email",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "ana@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "luis@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "ana@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "eva@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "ana@example.com"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Quitar duplicados",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Quitar otras columnas",
                    "Quitar duplicados",
                    "Quitar errores"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "tLeads"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Otras columnas quitadas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/power-query/limpiar-texto-null-y-duplicados/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con tres filas, ana@example.com, luis@example.com y eva@example.com, y un paso nuevo, Duplicados quitados.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "email",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "ana@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "luis@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "eva@example.com"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "tLeads"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Duplicados quitados",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Otras columnas quitadas",
                    "Duplicados quitados"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "1 columna, 3 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Tres correos para el aviso. En Leads siguen los cinco contactos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si quisieras tener la lista en una hoja, le pondrías un nombre y la cargarías desde la pestaña Inicio, como las otras. Esta vez, cierra el editor con la X y descarta los cambios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear lista única"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un club de lectura apunta cada préstamo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco préstamos. Ana se llevó mapas, Luis plantas, Ana mapas otra vez, Ana plantas y Luis plantas otra vez.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "socio",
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
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "mapas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "plantas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "mapas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "plantas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "plantas"
                  }
                ]
              ],
              "nombre": "préstamos"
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
                    "value": "¿Cuántas filas quedan si eliges solo socio?"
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
                    "value": "¿Y si eliges socio y libro?"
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
                    "value": "Quieres saber qué libros distintos ha leído cada socio. ¿Cuál de las dos te sirve?"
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
    "ensena": "quitar-duplicados-en-una-consulta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quitar duplicados con todas las columnas elegidas. Aquí ninguna fila se repite entera, porque cada contacto tiene su número:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los tres contactos con el correo de ana tienen los números 1, 3 y 5, resaltados. source, por dónde llegaron, dice Ads, Referral y Ads. No hay dos filas iguales.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "lead_id",
                  "resaltada": true
                },
                {
                  "nombre": "email",
                  "resaltada": false
                },
                {
                  "nombre": "source",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana@…"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ads"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana@…"
                  },
                  {
                    "resaltada": false,
                    "valor": "Referral"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana@…"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ads"
                  }
                ]
              ],
              "nombre": "los tres contactos de ana"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Seguirían las cinco filas. Elige solo las columnas que dicen qué es repetido para ti."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/limpiar-texto-null-y-duplicados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la puerta de una fiesta apuntas a cada persona que entra. Si alguien sale y vuelve, ya está en tu lista y no lo apuntas otra vez. La gente puede pasar cinco veces y tu lista tener tres nombres."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Pasan cinco veces por la puerta, en este orden: Ana, Luis, Ana, Eva y Ana. Apuntas a Ana, a Luis y a Eva la primera vez. Las otras dos veces de Ana, resaltadas, ya está en la lista.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "pasa",
                  "resaltada": false
                },
                {
                  "nombre": "¿lo apuntas?",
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
                    "resaltada": true,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "ya está"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "ya está"
                  }
                ]
              ],
              "nombre": "la puerta"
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
            "value": "A sacar una lista sin repetidos que se rehace cada vez que actualizas."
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
            "value": "Quieres mandar un aviso a quienes dejaron su correo. Ana lo dejó tres veces. En la hoja podrías borrar las filas repetidas, pero perderías por dónde llegó cada una. Y la semana que viene habría que repetirlo."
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
            "value": "Primero Recortar y minúsculas; después, Quitar duplicados."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de pulsar, termina esta frase: «dos filas son la misma cosa si coinciden en…»."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/en-us/power-query/working-with-duplicates",
    "requiere": [
      "analisis-de-datos/excel/power-query/recortar-y-limpiar-texto",
      "analisis-de-datos/excel/power-query/elegir-columnas",
      "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/quitar-duplicados"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuatro, porque Ana y ana se escriben distinto. Añadirías Formato > minúsculas antes de quitar los duplicados. Después ya no serviría: el repetido habría pasado."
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
                    "value": "Dos, una de Ana y otra de Luis."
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
                    "value": "Tres: Ana y mapas, Luis y plantas, Ana y plantas."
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
                    "value": "La segunda. Con solo socio perderías uno de los dos libros de Ana, y no puedes estar seguro de cuál."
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
      "quitar duplicados en una consulta"
    ],
    "titulo": "Quitar duplicados en una consulta"
  },
  "analisis-de-datos/excel/power-query/merge": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que llegan dos pedidos más: el 109, de C5, y el 110, de C9. En la lista de clientes no hay ningún C9. ¿Qué dirá name en el editor en cada uno? ¿Y en la hoja?"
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
                "value": "Combinar consultas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Merge Queries) empareja las filas de dos consultas que tienen el mismo valor en una columna, y pone juntas las columnas de las dos."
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
                    "value": "La columna común puede llamarse distinto en cada consulta, pero su tipo tiene que ser el mismo."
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
                    "value": "Lo que viene de la segunda llega cerrado, en una columna donde cada celda dice Table (tabla). Se abre con el icono de las dos flechas, y ahí eliges qué columnas sacar."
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
                    "value": "Al sacar las columnas, una fila con varias parejas sale una vez por cada pareja."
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
                    "value": "Si una fila no tiene pareja y eliges conservarla, sale null en las columnas de la otra tabla."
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
                "value": "Vas a unir pedidos con clientes por el código del cliente. En clientes está el nombre de cada código:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "La consulta clientes. C1 es Ana, C2 Luis, C3 Marta, C4 Leo y C5 Eva. La columna customer_id, resaltada, también está en pedidos.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "customer_id",
                      "resaltada": true
                    },
                    {
                      "nombre": "name",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "C1"
                      },
                      {
                        "resaltada": false,
                        "valor": "Ana"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C2"
                      },
                      {
                        "resaltada": false,
                        "valor": "Luis"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C3"
                      },
                      {
                        "resaltada": false,
                        "valor": "Marta"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C4"
                      },
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C5"
                      },
                      {
                        "resaltada": false,
                        "valor": "Eva"
                      }
                    ]
                  ],
                  "nombre": "clientes"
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
                        "value": "En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas."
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
                        "value": "En Inicio, pulsa la flecha ▾ de Combinar consultas y elige Combinar consultas para crear una nueva (Merge Queries as New). Así pedidos no cambia:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta pedidos. El botón Combinar consultas está abierto y su lista, resaltada, tiene elegido Combinar consultas para crear una nueva.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "600"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Combinar consultas ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Combinar consultas para crear una nueva",
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Combinar consultas",
                    "Combinar consultas para crear una nueva"
                  ]
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "En el cuadro, arriba ya está pedidos. Haz clic en el encabezado de su columna customer_id."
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
                        "value": "En la lista de abajo elige clientes y haz clic en el encabezado de su columna customer_id."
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
                        "value": "En Tipo de combinación (Join Kind) elige Externa izquierda (Left Outer), que conserva todas las filas de la tabla de arriba. Pulsa Aceptar:"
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
                "id": "excel-combinar-consultas",
                "nombre": "Excel · Combinar",
                "plantilla": "\"titulo\" \"primera\" \"segunda\" \"tipo\" \"coincidencias\" \"botones\""
              },
              "descripcion": "El cuadro Combinar. Arriba está pedidos y abajo clientes, las dos con la columna customer_id elegida. El tipo de combinación es Externa izquierda. Abajo dice que 8 de 8 filas de la primera tabla tienen pareja.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Combinar"
                },
                {
                  "activa": null,
                  "area": "primera",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "First table",
                  "es": "Primera tabla",
                  "id": "primera-tabla",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos",
                    "columna elegida: customer_id"
                  ]
                },
                {
                  "activa": null,
                  "area": "segunda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la primera tabla",
                  "elegido": null,
                  "en": "Second table",
                  "es": "Segunda tabla",
                  "id": "segunda-tabla",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "clientes",
                    "columna elegida: customer_id"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de las dos tablas",
                  "elegido": null,
                  "en": "Join Kind",
                  "es": "Tipo de combinación",
                  "id": "tipo-de-combinacion",
                  "prefijo": "Tipo de combinación:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Externa izquierda"
                },
                {
                  "activa": null,
                  "area": "coincidencias",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo, a la izquierda",
                  "elegido": null,
                  "en": "Matching rows",
                  "es": "Coincidencias",
                  "id": "coincidencias",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "✓ 8 de 8 filas de la primera tabla tienen pareja."
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "En Nombre escribe entregas y pulsa Entrar."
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
                        "value": "La última columna se llama clientes y en cada fila dice Table. Pulsa el icono de las dos flechas de su encabezado. Deja marcado solo name (nombre). Quita la marca de Usar el nombre de columna original como prefijo (Use original column name as prefix) y pulsa Aceptar:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta entregas. La última columna, clientes, dice Table en cada fila. Está abierto su menú, resaltado. Solo name está marcado. customer_id, country y la casilla del prefijo están sin marcar.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": true,
                    "nombre": "clientes",
                    "tipo": "tabla"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "clase": "enlace",
                      "valor": "Table"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "C2"
                    },
                    {
                      "clase": "enlace",
                      "valor": "Table"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "clase": "enlace",
                      "valor": "Table"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "☑ name",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "☐ customer_id",
                    "☑ name",
                    "☐ country",
                    "☐ Usar el nombre de columna original como prefijo",
                    "Aceptar"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "entregas"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                "value": "Con la casilla marcada, la columna se llamaría clientes.name."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/power-query/merge/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta entregas. En lugar de clientes está la columna name. 101 C1 Ana, 102 C2 Luis, 103 C1 Ana, 104 C3 Marta, 105 C2 Luis, 106 C1 Ana, 107 C4 Leo y 108 C3 Marta.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": true,
                    "nombre": "name",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "Ana"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "Luis"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "Ana"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "C3"
                    },
                    {
                      "valor": "Marta"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "Luis"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "Ana"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "C4"
                    },
                    {
                      "valor": "Leo"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "C3"
                    },
                    {
                      "valor": "Marta"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "entregas"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Se expandió clientes",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Se expandió clientes"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "10 columnas, 8 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra 3 de las 10 columnas: las nueve de pedidos y name. Cada pedido lleva el nombre de su cliente."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Pulsa Cerrar y cargar. Excel crea la hoja entregas:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel con cuatro consultas. pedidos tiene 8 filas cargadas, completados 6, clientes 5 y entregas 8.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas.",
                    "completados · 6 filas cargadas.",
                    "clientes · 5 filas cargadas.",
                    "entregas · 8 filas cargadas."
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "titulo": "Traer nombre de cliente"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una frutería tiene estas dos consultas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ventas tiene cuatro filas. Manzana 3 kilos, pera 2, manzana 1 y kiwi 5. Precios tiene tres. Manzana 2, pera 3 y uva 4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fruta",
                  "resaltada": false
                },
                {
                  "nombre": "kilos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "manzana"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pera"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "manzana"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "kiwi"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "ventas"
            },
            {
              "columnas": [
                {
                  "nombre": "fruta",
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
                    "valor": "manzana"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pera"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "uva"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "precios"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Combinas ventas, arriba, con precios, abajo, por la columna fruta. Eliges Externa izquierda y sacas precio."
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
                    "value": "¿Cuántas filas salen y qué precio tiene cada una?"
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
                    "value": "¿Dónde está la uva?"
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
                    "value": "Añades una columna personalizada con "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=[kilos]*[precio]"
                  },
                  {
                    "type": "text",
                    "value": ". ¿Qué sale en cada fila?"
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
    "ensena": "combinar-consultas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Que un código esté repetido en la segunda tabla. Si C1 apareciera dos veces en clientes, cada pedido de Ana saldría dos veces:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Antes hay 8 filas que suman 2100. Si C1 se repite en clientes, salen 11 filas que suman 3100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cuenta",
                  "resaltada": false
                },
                {
                  "nombre": "antes",
                  "resaltada": false
                },
                {
                  "nombre": "después",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "filas"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": true,
                    "valor": "11"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "suma de amount"
                  },
                  {
                    "resaltada": false,
                    "valor": "2100"
                  },
                  {
                    "resaltada": true,
                    "valor": "3100"
                  }
                ]
              ],
              "nombre": "entregas con C1 repetido"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Compara el número de filas antes y después de combinar. Si crece, busca el código repetido en la segunda consulta. Mira en qué se diferencian esas filas, decide cuál es la buena y deja solo esa."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/merge",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una tintorería cada bolsa lleva un número. En el cuaderno, junto a cada número, está el nombre. Antes de repartir, buscas el número de cada bolsa en el cuaderno y escribes el nombre en la bolsa. Quien trajo dos bolsas tendrá su nombre en las dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Hay tres bolsas con los números C1, C2 y C1. El cuaderno dice que C1 es Ana y C2 es Luis. Las bolsas listas llevan Ana, Luis y Ana.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  }
                ]
              ],
              "nombre": "bolsas"
            },
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ]
              ],
              "nombre": "cuaderno"
            },
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ana"
                  }
                ]
              ],
              "nombre": "bolsas listas"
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
            "value": "La otra opción de la lista, Combinar consultas, hace lo mismo, pero como un paso más dentro de la consulta abierta."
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
            "value": "A traer a una consulta columnas que están en otra."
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
            "value": "En cada pedido solo está el código del cliente, como C1. Quien reparte necesita un nombre, y los nombres están en otra tabla. Quieres que cada pedido llegue con el nombre puesto, también los de mañana."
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
            "value": "La columna que une es la que dice «de quién» o «de qué» es cada fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando solo buscas un dato, como el nombre, cada código debe estar una sola vez en la segunda tabla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/merge-queries-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/valor-null",
      "analisis-de-datos/excel/xlookup-y-xmatch/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el 109, Eva en los dos sitios. En el 110 no hay pareja: el editor dirá null y la hoja mostrará una celda vacía. El pedido no se pierde, porque Externa izquierda conserva todas las filas de pedidos."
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
                    "value": "Cuatro: manzana 2, pera 3, manzana 2 y kiwi null, porque no está en precios."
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
                    "value": "No aparece. Nadie ha vendido uvas, y solo se conservan todas las filas de ventas."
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
                    "value": "6, 6, 2 y null. El kiwi se vendió, pero falta apuntar su precio."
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
      "Combinar consultas"
    ],
    "titulo": "Combinar consultas"
  },
  "analisis-de-datos/excel/power-query/parametros": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la lista de la izquierda, haz clic en minimo, escribe 300 en Valor actual y pulsa Entrar. Antes de volver a grandes, piensa qué pedidos quedarán."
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
                "value": "parámetro de una consulta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (query parameter) es un valor con nombre. Se guarda aparte, y los pasos lo piden por su nombre."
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
                    "value": "Se crea con Administrar parámetros (Manage Parameters), en la pestaña Inicio del editor."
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
                    "value": "Lleva un nombre, un tipo y un valor actual (Current Value)."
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
                    "value": "Si cambias el valor actual, cambia el resultado de todos los pasos que lo usan."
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
                        "value": "En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas. En Inicio, abre Administrar parámetros ▾ y elige Nuevo parámetro (New Parameter):"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta pedidos y el botón Administrar parámetros abierto. En la lista, resaltada, está elegido Nuevo parámetro.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "cancelled"
                    },
                    {
                      "valor": "600"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Administrar parámetros ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Nuevo parámetro",
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Administrar parámetros",
                    "Editar parámetros",
                    "Nuevo parámetro"
                  ]
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "En Nombre escribe minimo, sin tilde, para escribirlo siempre igual. En Tipo elige Número decimal. amount es Número entero, pero los dos son números y se pueden comparar. En Valor actual escribe 200. Pulsa Aceptar:"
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
                "id": "excel-administrar-parametros",
                "nombre": "Excel · Administrar parámetros",
                "plantilla": "\"titulo\" \"lista\" \"nombre\" \"obligatorio\" \"tipo\" \"sugeridos\" \"actual\" \"botones\""
              },
              "descripcion": "El cuadro Administrar parámetros. El parámetro se llama minimo, su tipo es Número decimal y su valor actual es 200.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Administrar parámetros"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda del cuadro, debajo de Nuevo",
                  "elegido": "minimo",
                  "en": "Parameters list",
                  "es": "Lista de parámetros",
                  "id": "lista",
                  "prefijo": "Nuevo",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "minimo"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la lista",
                  "elegido": null,
                  "en": "Name",
                  "es": "Nombre",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "minimo"
                },
                {
                  "activa": null,
                  "area": "obligatorio",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la descripción",
                  "elegido": null,
                  "en": "Required",
                  "es": "Obligatorio",
                  "id": "obligatorio",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "☑ Obligatorio"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de Obligatorio",
                  "elegido": null,
                  "en": "Type",
                  "es": "Tipo",
                  "id": "tipo",
                  "prefijo": "Tipo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Número decimal"
                },
                {
                  "activa": null,
                  "area": "sugeridos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del tipo",
                  "elegido": null,
                  "en": "Suggested Values",
                  "es": "Valores sugeridos",
                  "id": "valores-sugeridos",
                  "prefijo": "Valores sugeridos:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Cualquier valor"
                },
                {
                  "activa": null,
                  "area": "actual",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de los valores sugeridos",
                  "elegido": null,
                  "en": "Current Value",
                  "es": "Valor actual",
                  "id": "valor-actual",
                  "prefijo": "Valor actual:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "200"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "En la lista de la izquierda, haz clic derecho en pedidos y elige Referencia. En Nombre escribe grandes y pulsa Entrar."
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
                        "value": "En la flecha ▾ de amount (importe) elige Filtros de número (Number Filters) > Mayor o igual que (Greater Than Or Equal To):"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta grandes y el menú de la columna amount abierto. Se ha entrado en Filtros de número y está elegida la condición Mayor o igual que.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": true,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "cancelled"
                    },
                    {
                      "valor": "600"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Mayor o igual que…",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Filtros de número ▸",
                    "Es igual a…",
                    "Mayor que…",
                    "Mayor o igual que…"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "grandes"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Origen",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "A la izquierda del valor hay un botón. Púlsalo y elige Parámetro (Parameter). Al lado aparece minimo. Pulsa Aceptar:"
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
                "columnas": "auto minmax(0, 1fr)",
                "id": "excel-filtrar-filas",
                "nombre": "Excel · Filtrar filas",
                "plantilla": "\"titulo titulo\" \"modo modo\" \"columna columna\" \"condicion condicion\" \"clase valor\" \"lista lista\" \"botones botones\""
              },
              "descripcion": "El cuadro Filtrar filas. Conserva las filas donde amount es mayor o igual que el parámetro minimo. El botón de la izquierda dice Parámetro.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Filtrar filas"
                },
                {
                  "activa": null,
                  "area": "modo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Mode",
                  "es": "Modo",
                  "id": "modo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": [
                    "◉ Básico",
                    "○ Uso avanzado"
                  ]
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del modo",
                  "elegido": null,
                  "en": "Column",
                  "es": "Columna",
                  "id": "columna",
                  "prefijo": "Conservar las filas donde:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "amount"
                },
                {
                  "activa": null,
                  "area": "condicion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la columna",
                  "elegido": null,
                  "en": "Condition",
                  "es": "Condición",
                  "id": "condicion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "es mayor o igual que"
                },
                {
                  "activa": null,
                  "area": "clase",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en un botón a la izquierda del valor",
                  "elegido": null,
                  "en": "Value kind",
                  "es": "Clase de valor",
                  "id": "clase-de-valor",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Parámetro ▾"
                },
                {
                  "activa": null,
                  "area": "valor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del botón",
                  "elegido": null,
                  "en": "Value",
                  "es": "Valor",
                  "id": "valor",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "minimo"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
        "id": "analisis-de-datos/excel/power-query/parametros/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta grandes y seis pedidos. 101 con 200, 102 con 300, 103 con 600, 104 con 300, 106 con 200 y 107 con 300. En la barra de fórmulas, el filtro dice each [amount] >= minimo.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "cancelled"
                    },
                    {
                      "valor": "600"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "pending"
                    },
                    {
                      "valor": "300"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": "grandes",
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "minimo",
                    "grandes"
                  ]
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "= Table.SelectRows(Origen, each [amount] >= minimo)"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "grandes"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Filas filtradas",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Filas filtradas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "9 columnas, 6 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Quedan 6 pedidos. Mira la barra de fórmulas del editor, encima de los datos: el paso no dice 200, dice minimo. Si no ves la barra, márcala en la pestaña Vista (View). La lista de la izquierda tiene más consultas; la figura muestra solo las tres de este ejemplo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Un mínimo para los pedidos grandes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una biblioteca tiene un parámetro limite, de 15 días, y dos consultas. atrasados deja los préstamos con días mayor que limite. a_tiempo deja los que tienen días menor o igual que limite."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro préstamos. Mapas lleva 12 días, cuentos 25, poemas 31 y recetas 15.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "libro",
                  "resaltada": false
                },
                {
                  "nombre": "días",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "mapas"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cuentos"
                  },
                  {
                    "resaltada": false,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "poemas"
                  },
                  {
                    "resaltada": false,
                    "valor": "31"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "recetas"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ]
              ],
              "nombre": "préstamos"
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
                    "value": "¿Cuántos libros hay en cada consulta?"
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
                    "value": "La biblioteca amplía el plazo a 30 días. ¿Cuántos sitios tienes que cambiar y cuántos libros quedan en cada consulta?"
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
                    "value": "¿Qué podría pasar si el 15 estuviera escrito en los dos pasos y cambiaras solo uno?"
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
    "ensena": "parametro-de-una-consulta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir Texto como tipo del parámetro. Entonces 200 es un texto, amount es un número y el filtro da Error, porque no puede decir cuál de los dos es mayor. El parámetro y la columna tienen que ser de la misma clase: números con números, texto con texto y fechas con fechas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/parametros",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la entrada de la feria hay un cartel: «altura mínima, 120 cm». En cada atracción miran ese cartel. Si mañana dice 130, cambia para todas, sin avisar a nadie."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con el cartel en 120, Ana, que mide 125, sube, y Luis, que mide 118, no. Con el cartel en 130, ninguno sube. Ana, resaltada, no ha crecido ni encogido: cambió el cartel.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "mide",
                  "resaltada": false
                },
                {
                  "nombre": "¿sube?",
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
                    "valor": "125"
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
                    "valor": "118"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "altura mínima: 120"
            },
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "mide",
                  "resaltada": false
                },
                {
                  "nombre": "¿sube?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "125"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "118"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "altura mínima: 130"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "nota": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si cargas las consultas, cambias el valor sin rehacer nada: en el panel, haz doble clic en minimo, escribe el valor nuevo, cierra y carga con el botón de la pestaña Inicio y pulsa Datos > Actualizar todo."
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
                    "value": "En LAMBDA también hay parámetros. Allí son los huecos que llenas cada vez que usas la función. Aquí es un valor que se queda guardado."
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
            "value": "A guardar en un solo sitio un valor que usan tus consultas."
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
            "value": "Este mes llamas grande a un pedido desde 200. Ese 200 está escrito dentro de un paso. El mes que viene serán 300, y tendrás que recordar en qué consultas estaba y cambiarlo en cada una."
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
            "value": "¿Vas a escribir el mismo número en dos consultas? Antes de hacerlo, ponle nombre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Que el nombre diga para qué es: minimo se entiende, valor1 no."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/create-a-parameter-query-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/referencia-de-una-consulta",
      "analisis-de-datos/excel/power-query/parametros-y-lenguaje-m"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuatro: 102, 103, 104 y 107. El 101 y el 106 son de 200 y ya no llegan. No has tocado ningún paso de grandes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cierra el editor con la X y descarta los cambios."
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
                    "value": "Dos en cada una. Atrasados, cuentos y poemas. A tiempo, mapas y recetas: 15 no es mayor que 15."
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
                    "value": "Uno, el valor actual de limite. En atrasados queda uno, poemas. A tiempo hay tres."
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
                    "value": "Un libro podría salir en las dos listas o en ninguna. Con atrasados en 15 y a_tiempo en 30, cuentos estaría en las dos."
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
      "parámetro de una consulta"
    ],
    "titulo": "Parámetro de una consulta"
  },
  "analisis-de-datos/excel/power-query/parametros-y-lenguaje-m": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué cambiarías en el código para quedarte con los pedidos de 300 o más, sea cual sea su estado? El signo "
          },
          {
            "type": "inlineCode",
            "value": ">="
          },
          {
            "type": "text",
            "value": " significa lo mismo que en la hoja. ¿Cuántas filas saldrían?"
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
                "value": "lenguaje M"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (M language) es la forma en que el editor escribe tus pasos. Cada cambio añade un paso, que puede ocupar varias líneas. El texto completo se ve en el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Editor avanzado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Advanced Editor), en la pestaña Inicio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Todas las consultas tienen esta forma:"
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
                    "type": "inlineCode",
                    "value": "let"
                  },
                  {
                    "type": "text",
                    "value": " abre la lista de pasos."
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
                    "value": "Cada paso es un nombre, un signo igual y lo que hace. Suele usar el nombre del paso anterior."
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
                    "value": "Los pasos se separan con comas. El último no lleva."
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
                    "value": "in"
                  },
                  {
                    "type": "text",
                    "value": " dice qué paso se entrega."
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
            "value": "Los textos van entre comillas y los números no. Las mayúsculas cuentan en todo: también en los nombres de los pasos y de las columnas."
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
                "value": "Vas a escribir una consulta entera que deja los pedidos completados."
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
                        "value": "En consultas.xlsx, pulsa Datos > Obtener datos > Desde otros orígenes (From Other Sources) > Consulta en blanco (Blank Query). Se abre el editor sin datos."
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
              "descripcion": "La pestaña Datos con el botón Obtener datos abierto. En la lista, resaltada, se ha entrado en Desde otros orígenes y está elegida Consulta en blanco.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Datos",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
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
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Obtener datos ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Consulta en blanco",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "De un archivo ▸",
                    "De una base de datos ▸",
                    "Desde otros orígenes ▸",
                    "Consulta en blanco"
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
                        "value": "En Inicio, pulsa Editor avanzado. Borra lo que haya y escribe esto. También puedes copiarlo y pegarlo:"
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
              "code": "let\n  Origen = Excel.CurrentWorkbook()\n    {[Name=\"tSales\"]}[Content],\n  Completados = Table.SelectRows(\n    Origen,\n    each [status] = \"completed\"\n  )\nin\n  Completados",
              "language": "powerquery",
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
                        "value": "Mira abajo. Si dice que no se han detectado errores de sintaxis, pulsa Listo (Done):"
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
                "id": "excel-editor-avanzado",
                "nombre": "Excel · Editor avanzado",
                "plantilla": "\"titulo\" \"consulta\" \"codigo\" \"comprobacion\" \"botones\""
              },
              "descripcion": "El Editor avanzado con las nueve líneas del código, de let a Completados. Abajo dice que no se han detectado errores de sintaxis, y está el botón Listo.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor avanzado"
                },
                {
                  "activa": null,
                  "area": "consulta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "consulta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Consulta1"
                },
                {
                  "activa": null,
                  "area": "codigo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "en el centro del cuadro",
                  "elegido": null,
                  "en": "Query code",
                  "es": "Código de la consulta",
                  "id": "codigo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "let",
                    "  Origen = Excel.CurrentWorkbook()",
                    "    {[Name=\"tSales\"]}[Content],",
                    "  Completados = Table.SelectRows(",
                    "    Origen,",
                    "    each [status] = \"completed\"",
                    "  )",
                    "in",
                    "  Completados"
                  ]
                },
                {
                  "activa": null,
                  "area": "comprobacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo, a la izquierda",
                  "elegido": null,
                  "en": "Syntax check",
                  "es": "Comprobación",
                  "id": "comprobacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "✓ No se han detectado errores de sintaxis."
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Listo",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/power-query/parametros-y-lenguaje-m/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con seis pedidos, todos completed. 101, 102, 104, 105, 106 y 108. Los pasos son Origen y Completados, los nombres que hay en el código. Las columnas llevan el icono ABC 123.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "cualquiera"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "cualquiera"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "cualquiera"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "100"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "100"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Consulta1"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Completados",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Completados"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "9 columnas, 6 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los mismos seis pedidos que sacaste con el menú de filtro. En la lista de pasos están los dos nombres que escribiste. Línea por línea:"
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
                        "type": "inlineCode",
                        "value": "Origen"
                      },
                      {
                        "type": "text",
                        "value": " toma de este libro la tabla que se llama tSales. "
                      },
                      {
                        "type": "inlineCode",
                        "value": "[Content]"
                      },
                      {
                        "type": "text",
                        "value": " pide lo que hay dentro de ella. En un libro sin una tabla con ese nombre, da Error."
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
                        "value": "Completados"
                      },
                      {
                        "type": "text",
                        "value": " usa "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Table.SelectRows"
                      },
                      {
                        "type": "text",
                        "value": ", que deja pasar las filas que cumplen una condición. Dentro del paréntesis recibe dos cosas, la tabla y la condición. La coma que va detrás de ese "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Origen"
                      },
                      {
                        "type": "text",
                        "value": " separa esas dos cosas, no dos pasos."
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
                        "value": "each"
                      },
                      {
                        "type": "text",
                        "value": " quiere decir «en cada fila»: en cada fila, ¿status es igual a completed?"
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
                        "value": "Después de "
                      },
                      {
                        "type": "inlineCode",
                        "value": "in"
                      },
                      {
                        "type": "text",
                        "value": " va "
                      },
                      {
                        "type": "inlineCode",
                        "value": "Completados"
                      },
                      {
                        "type": "text",
                        "value": ", y eso es lo que ves."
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
                "value": "Las columnas no tienen tipo, porque ningún paso se lo pone."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el editor con la X y descarta los cambios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Filtrar con M"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La tabla tGastos tiene cuatro filas, y alguien te manda este código:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La tabla tGastos. Luz 60, agua 35, gas 50 y renta 400.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "gasto",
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
                    "valor": "60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "agua"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "gas"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "renta"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ]
              ],
              "nombre": "tGastos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-editor-avanzado",
            "nombre": "Excel · Editor avanzado",
            "plantilla": "\"titulo\" \"consulta\" \"codigo\" \"comprobacion\" \"botones\""
          },
          "descripcion": "El Editor avanzado con otra consulta. El paso Origen toma la tabla tGastos. El paso Caros deja las filas con importe mayor que 50. Después de in dice Origen.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "arriba del cuadro",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "valor": "Editor avanzado"
            },
            {
              "activa": null,
              "area": "consulta",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Query name",
              "es": "Nombre de la consulta",
              "id": "consulta",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "valor": "caros"
            },
            {
              "activa": null,
              "area": "codigo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "donde": "en el centro del cuadro",
              "elegido": null,
              "en": "Query code",
              "es": "Código de la consulta",
              "id": "codigo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "valor": [
                "let",
                "  Origen = Excel.CurrentWorkbook()",
                "    {[Name=\"tGastos\"]}[Content],",
                "  Caros = Table.SelectRows(",
                "    Origen,",
                "    each [importe] > 50",
                "  )",
                "in",
                "  Origen"
              ]
            },
            {
              "activa": null,
              "area": "comprobacion",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "abajo, a la izquierda",
              "elegido": null,
              "en": "Syntax check",
              "es": "Comprobación",
              "id": "comprobacion",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "valor": "✓ No se han detectado errores de sintaxis."
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "donde": "abajo del cuadro",
              "elegido": null,
              "en": "Buttons",
              "es": "Botones",
              "id": "botones",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "valor": [
                "Listo",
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
                    "value": "¿Cuántas filas tiene el paso Caros?"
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
                    "value": "¿Cuántas filas entrega la consulta?"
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
                    "value": "¿Qué cambias para que entregue solo los gastos caros?"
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
    "ensena": "lenguaje-m",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar la coma al añadir un paso en medio. El cuadro avisa abajo de que hay un error. La línea que señala suele ser la siguiente a la que falla, así que mira también la de arriba."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/parametros-y-lenguaje-m",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una receta escrita con cuidado le pone nombre a cada cosa que sale. Después usa ese nombre en la línea siguiente. Al final dice qué se lleva a la mesa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La receta tiene dos pasos. Masa es mezclar harina y agua. Pan, resaltado, es hornear Masa. A la mesa se lleva Pan.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "qué se hace",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Masa"
                  },
                  {
                    "resaltada": false,
                    "valor": "mezclar harina y agua"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Pan"
                  },
                  {
                    "resaltada": true,
                    "valor": "hornear Masa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "a la mesa"
                  },
                  {
                    "resaltada": false,
                    "valor": "Pan"
                  }
                ]
              ],
              "nombre": "receta de pan"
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
            "value": "Haz doble clic en completados y abre su Editor avanzado: ahí está lo que hiciste con clics. Si el nombre de un paso tiene espacios, en el código lleva # y comillas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El mismo paso escrito de dos maneras. En la lista de pasos, Filas filtradas. En el código, almohadilla y el nombre entre comillas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
                  "resaltada": false
                },
                {
                  "nombre": "cómo se ve",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lista de pasos"
                  },
                  {
                    "resaltada": false,
                    "valor": "Filas filtradas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "código"
                  },
                  {
                    "resaltada": false,
                    "valor": "#\"Filas filtradas\""
                  }
                ]
              ],
              "nombre": "un paso de completados"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsa Cancelar y después cierra el editor con la X. Así no cambias nada."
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
            "value": "A leer el texto que el editor escribe por ti con cada paso, y a cambiarlo."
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
            "value": "Una compañera tiene una consulta que te vendría bien. No puede mandarte sus clics. Puede mandarte nueve líneas de texto que hacen lo mismo."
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
            "value": "Para entender una consulta ajena, empieza por la última línea y sube."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Casi todo se puede hacer con clics. Leer M te sirve para saber qué hizo otra persona con los suyos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/powerquery-m/quick-tour-of-the-power-query-m-formula-language",
    "requiere": [
      "analisis-de-datos/excel/power-query/pasos-aplicados",
      "analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La condición: "
          },
          {
            "type": "inlineCode",
            "value": "each [amount] >= 300"
          },
          {
            "type": "text",
            "value": ", sin comillas, porque es un número. Salen 4 filas: 102, 103, 104 y 107. Convendría cambiar también el nombre Completados, en los dos sitios donde aparece."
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
                    "value": "Dos: luz, 60, y renta, 400. El gas no pasa, porque 50 no es mayor que 50."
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
                    "value": "Cuatro. Después de "
                  },
                  {
                    "type": "inlineCode",
                    "value": "in"
                  },
                  {
                    "type": "text",
                    "value": " dice Origen, que es la tabla entera. El paso Caros está escrito, pero nadie lo pide."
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
                    "value": "La última línea: Caros en lugar de Origen."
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
      "lenguaje M",
      "Editor avanzado"
    ],
    "titulo": "Lenguaje M"
  },
  "analisis-de-datos/excel/power-query/pasos-aplicados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otra consulta tiene estos pasos, en este orden. ¿Qué columnas faltarán al cargar si borras el tercero?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco pasos. Origen lee 9 columnas. Tipo cambiado pone los tipos. Columnas quitadas, resaltado, quita channel. Filas filtradas quita 2 filas. Columnas quitadas1 quita status.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "paso",
                  "resaltada": false
                },
                {
                  "nombre": "qué hace",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Origen"
                  },
                  {
                    "resaltada": false,
                    "valor": "lee 9 columnas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Tipo cambiado"
                  },
                  {
                    "resaltada": false,
                    "valor": "pone los tipos"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Columnas quitadas"
                  },
                  {
                    "resaltada": true,
                    "valor": "quita channel"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Filas filtradas"
                  },
                  {
                    "resaltada": false,
                    "valor": "quita 2 filas"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Columnas quitadas1"
                  },
                  {
                    "resaltada": false,
                    "valor": "quita status"
                  }
                ]
              ],
              "nombre": "pasos"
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
            "value": "Cada cambio que haces en el editor queda en una lista, a la derecha, como un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "paso aplicado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (applied step). Excel los hace en orden, de arriba abajo. Cada paso parte de lo que dejó el anterior."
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
                    "children": [
                      {
                        "type": "text",
                        "value": "Mirar:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " al hacer clic en un paso, la vista previa muestra los datos como estaban justo después de él. No se borra nada. Si haces un cambio con ese paso elegido, Excel pregunta si quieres insertar un paso y lo pone justo detrás. Para añadirlo al final, haz clic antes en el último."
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
                        "value": "Quitar:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " al pasar el ratón por un paso aparece una X a su izquierda. Al pulsarla, ese cambio desaparece y los demás se quedan."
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
                        "value": "Corregir:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " algunos pasos tienen un engranaje a la derecha. Abre otra vez el cuadro donde los configuraste."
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
                        "value": "En consultas.xlsx, busca el panel de la derecha. Si no lo ves, pulsa Datos > Consultas y conexiones. Haz doble clic en pedidos y se abre el editor con sus tres pasos:"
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
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel Consultas y conexiones. En la lista, resaltada, está pedidos, con 8 filas cargadas.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas."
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
                        "value": "Haz clic en Origen (Source). La tabla vuelve a tener unit_price, y sus encabezados llevan el icono ABC 123, porque en ese momento Excel aún no había elegido los tipos:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta pedidos y el paso Origen elegido, resaltado en la lista de pasos. La vista previa muestra quantity, unit_price y status con el icono ABC 123, sin tipo elegido. Abajo dice 9 columnas, 8 filas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "quantity",
                    "tipo": "cualquiera"
                  },
                  {
                    "elegida": false,
                    "nombre": "unit_price",
                    "tipo": "cualquiera"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "cualquiera"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "completed"
                    }
                  ],
                  [
                    {
                      "valor": "1"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "completed"
                    }
                  ],
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "cancelled"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Origen",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Columnas quitadas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "9 columnas, 8 filas"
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
                        "value": "Haz clic en los otros dos pasos, uno tras otro, y mira la cuenta de abajo:"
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
              "descripcion": "Después de Origen hay 9 columnas. Después de Tipo cambiado sigue habiendo 9. Después de Columnas quitadas quedan 8.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "paso",
                      "resaltada": false
                    },
                    {
                      "nombre": "columnas",
                      "resaltada": true
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "Origen"
                      },
                      {
                        "resaltada": true,
                        "valor": "9"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Tipo cambiado"
                      },
                      {
                        "resaltada": true,
                        "valor": "9"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Columnas quitadas"
                      },
                      {
                        "resaltada": true,
                        "valor": "8"
                      }
                    ]
                  ],
                  "nombre": "pasos de pedidos"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Solo el último cambia la cuenta, porque quitó unit_price. Tipo cambiado no quita nada: elige los tipos."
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
                        "value": "Pasa el ratón por Columnas quitadas (Removed Columns) y pulsa la X que aparece a su izquierda. La consulta se queda con dos pasos:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor sin el paso Columnas quitadas. En la lista, resaltada, quedan Origen y Tipo cambiado. La vista previa muestra quantity, unit_price y status. Abajo dice 9 columnas, 8 filas. Arriba está el botón Cerrar y cargar.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "quantity",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "unit_price",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "100"
                    },
                    {
                      "valor": "completed"
                    }
                  ],
                  [
                    {
                      "valor": "1"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "completed"
                    }
                  ],
                  [
                    {
                      "valor": "2"
                    },
                    {
                      "valor": "300"
                    },
                    {
                      "valor": "cancelled"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Tipo cambiado",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "9 columnas, 8 filas"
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
                        "value": "En Inicio, pulsa Cerrar y cargar."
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
        "id": "analisis-de-datos/excel/power-query/pasos-aplicados/1",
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
              "descripcion": "La hoja pedidos con nueve columnas. Se ven unit_price, status y channel: el precio por unidad ha vuelto a la columna F.",
              "hoja": {
                "columns": [
                  "F",
                  "G",
                  "H"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "pedidos",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "unit_price"
                      },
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
                        "ref": "F2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "100"
                      },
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
                        "ref": "F3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "300"
                      },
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
                        "ref": "F4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
                      },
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
                        "ref": "F5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      },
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
                        "ref": "F6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "50"
                      },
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
                        "ref": "F7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "50"
                      },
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
                        "lista": false,
                        "propuesta": false,
                        "ref": "F8",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
                      },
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
                        "ref": "F9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "50"
                      },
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
                "selection": "F2",
                "tabla": "A1:I9"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "F2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "100"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "pedidos",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "La hoja pedidos tiene otra vez 9 columnas y 8 filas. El precio por unidad ha vuelto, y los tipos que eligió Excel siguen puestos. Algunas versiones ponen al final las columnas que vuelven. Si te pasa, no importa: es la misma columna."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Recuperar una columna"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una consulta lee 500 filas. Sus pasos son Origen, Tipo cambiado, Filas superiores quitadas, que quita las 3 primeras filas, y Columnas quitadas, que quita una de las 7 columnas."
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
                    "value": "¿Cuántas filas y columnas se ven con Columnas quitadas elegido?"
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
                    "value": "¿Y con Tipo cambiado elegido?"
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
                    "value": "Borras Filas superiores quitadas. ¿Cuántas filas y columnas se cargan?"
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
    "ensena": "pasos-aplicados",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Borrar un paso del que depende otro. Cambias el nombre de amount a total y en el paso siguiente quitas total. Si borras el cambio de nombre, el paso siguiente busca total y ya no existe. El editor avisa con un error que dice que no encuentra la columna. Borra también ese paso, o repite los dos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/pasos-aplicados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dibujas una casa en un papel. Encima pones una hoja transparente con el jardín y, sobre ella, otra con la cerca. Si ya no quieres el jardín, sacas su hoja. La casa y la cerca siguen ahí."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con las tres hojas se ven la casa, el jardín y la cerca. Al sacar la hoja del jardín se ven la casa y la cerca, resaltadas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "hoja",
                  "resaltada": false
                },
                {
                  "nombre": "se ve",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "papel"
                  },
                  {
                    "resaltada": false,
                    "valor": "casa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jardín"
                  },
                  {
                    "resaltada": false,
                    "valor": "casa y jardín"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cerca"
                  },
                  {
                    "resaltada": false,
                    "valor": "casa, jardín y cerca"
                  }
                ]
              ],
              "nombre": "cada hoja que pones"
            },
            {
              "columnas": [
                {
                  "nombre": "hoja",
                  "resaltada": false
                },
                {
                  "nombre": "se ve",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "papel"
                  },
                  {
                    "resaltada": false,
                    "valor": "casa"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "cerca"
                  },
                  {
                    "resaltada": true,
                    "valor": "casa y cerca"
                  }
                ]
              ],
              "nombre": "sin la hoja del jardín"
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
            "value": "El editor no tiene botón de deshacer. La lista hace ese papel: el último cambio se deshace borrando el último paso. A veces Excel junta en un solo paso varios cambios seguidos de la misma clase, como quitar dos columnas. Al borrarlo se deshacen todos."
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
            "value": "A mirar una consulta paso a paso y a quitar un cambio sin perder los demás."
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
            "value": "La semana pasada quitaste el precio por unidad de la consulta pedidos. Hoy te hace falta. No quieres empezar de cero solo por ese cambio."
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
            "value": "Si algo sale raro, recorre los pasos hasta ver dónde se torció."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se puede volver atrás hoy o dentro de un mes."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/en-us/power-query/applied-steps",
    "requiere": [
      "analisis-de-datos/excel/power-query/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo status. El paso que quitaba channel ya no está, y los dos siguientes se siguen haciendo. Quedan 9 − 1 = 8 columnas."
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
                    "value": "500 − 3 = 497 filas y 7 − 1 = 6 columnas: ya se han hecho los cuatro pasos."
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
                    "value": "500 filas y 7 columnas. En ese momento aún no se había quitado nada."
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
                    "value": "500 filas y 6 columnas. Vuelven las 3 filas, y la columna se sigue quitando."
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
      "paso aplicado",
      "pasos aplicados"
    ],
    "titulo": "Pasos aplicados"
  },
  "analisis-de-datos/excel/power-query/pivot": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Suma los cuatro números del resultado. ¿Qué total debería salir? ¿Qué significa el null de pending en Online?"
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
                "value": "Columna dinámica"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Pivot Column) convierte cada valor distinto de una columna en una columna nueva. Necesita dos columnas:"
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
                    "value": "La que da los encabezados, que eliges antes de pulsar el botón."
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
                    "value": "La columna de valores (Values Column), con los números que llenan los huecos."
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
            "value": "Las columnas que no son ninguna de esas dos forman las filas. Si a un hueco le tocan varios números, los junta con la operación que elijas, como Suma. Si no le toca ninguno, sale null."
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
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Sales. Se ven status, channel y amount de los ocho pedidos. En channel hay dos valores, Online y Store.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Sales",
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
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "G2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "completed"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "Los encabezados saldrán de channel, que está en la columna H."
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
                        "value": "En consultas.xlsx, en la hoja Sales, haz clic en A2 y pulsa Datos > De una tabla o rango."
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
                        "value": "Elige con Ctrl (Comando en Mac) las columnas status (estado), channel (por dónde llegó) y amount (importe). Haz clic derecho en una de ellas y pulsa Quitar otras columnas."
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
                        "value": "Haz clic en el encabezado channel. En la pestaña Transformar, pulsa Columna dinámica:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con las columnas status, channel y amount y los ocho pedidos. channel está elegida. En la pestaña Transformar se ve el botón Columna dinámica, resaltado.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": true,
                    "nombre": "channel",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Online"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Store"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "cancelled"
                    },
                    {
                      "valor": "Online"
                    },
                    {
                      "valor": "600"
                    }
                  ],
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Online"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Store"
                    },
                    {
                      "valor": "100"
                    }
                  ],
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Online"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "pending"
                    },
                    {
                      "valor": "Store"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "Online"
                    },
                    {
                      "valor": "100"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Transformar",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Columna dinámica"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Otras columnas quitadas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "En Columna de valores elige amount. Abre Opciones avanzadas (Advanced options) y comprueba que la función es Suma (Sum). Pulsa Aceptar:"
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
                "id": "excel-columna-dinamica",
                "nombre": "Excel · Columna dinámica",
                "plantilla": "\"titulo\" \"valores\" \"opciones\" \"funcion\" \"botones\""
              },
              "descripcion": "El cuadro Columna dinámica. La columna de valores es amount y la función de valor agregado es Suma.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Columna dinámica"
                },
                {
                  "activa": null,
                  "area": "valores",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Values Column",
                  "es": "Columna de valores",
                  "id": "columna-de-valores",
                  "prefijo": "Columna de valores:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "amount"
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la columna de valores",
                  "elegido": null,
                  "en": "Advanced options",
                  "es": "Opciones avanzadas",
                  "id": "opciones-avanzadas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "▾ Opciones avanzadas"
                },
                {
                  "activa": null,
                  "area": "funcion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "dentro de Opciones avanzadas",
                  "elegido": null,
                  "en": "Aggregate Value Function",
                  "es": "Función de valor agregado",
                  "id": "funcion",
                  "prefijo": "Función de valor agregado:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Suma"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
        "id": "analisis-de-datos/excel/power-query/pivot/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con las columnas status, Online y Store. completed tiene 800 y 400, cancelled 600 y null, y pending null y 300.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "status",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "Online",
                    "tipo": "decimal"
                  },
                  {
                    "elegida": false,
                    "nombre": "Store",
                    "tipo": "decimal"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "completed"
                    },
                    {
                      "valor": "800"
                    },
                    {
                      "valor": "400"
                    }
                  ],
                  [
                    {
                      "valor": "cancelled"
                    },
                    {
                      "valor": "600"
                    },
                    {
                      "clase": "nulo",
                      "valor": "null"
                    }
                  ],
                  [
                    {
                      "valor": "pending"
                    },
                    {
                      "clase": "nulo",
                      "valor": "null"
                    },
                    {
                      "valor": "300"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Transformar",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Columna dinamizada",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Otras columnas quitadas",
                    "Columna dinamizada"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "3 columnas, 3 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Online y Store (tienda) eran datos de channel y ahora son encabezados. De los pedidos completados, 800 llegaron por internet y 400 en la tienda. No hay ninguno cancelado en la tienda, y por eso sale null. Las filas pueden salir en otro orden."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el editor con la X y descarta los cambios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Estados por canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio apunta cada clase:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro clases. Lunes yoga 12, lunes baile 20, martes yoga 8 y lunes yoga 10.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "clase",
                  "resaltada": false
                },
                {
                  "nombre": "personas",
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
                    "valor": "yoga"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "baile"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "yoga"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "yoga"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ]
              ],
              "nombre": "clases"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres una fila por día y una columna por clase."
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
                    "value": "¿Qué columna eliges antes de pulsar Columna dinámica y cuál es la columna de valores?"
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
                    "value": "¿Qué sale en cada fila con Suma?"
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
                    "value": "¿Qué saldría en lunes y yoga si la función fuera el máximo (Max) en lugar de Suma?"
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
    "ensena": "columna-dinamica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar una columna de más, como order_id (número de pedido). También cuenta para formar las filas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las tres primeras filas del resultado con order_id. El pedido 101 tiene 200 en Online y null en Store. El 102, null y 300. El 103, 600 y null.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": true
                },
                {
                  "nombre": "Online",
                  "resaltada": false
                },
                {
                  "nombre": "Store",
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
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "null"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "null"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  },
                  {
                    "resaltada": false,
                    "valor": "null"
                  }
                ]
              ],
              "nombre": "con order_id"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La figura deja fuera status. Saldrían ocho filas, una por pedido, y no se suma nada. Quita antes las columnas que no necesites."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/pivot",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es el camino contrario al del boletín de la ficha anterior. Tienes un montón de tarjetas con alumno, materia y nota, y quieres el boletín: un alumno por fila y una materia por columna. Si un alumno no tiene tarjeta de una materia, ese hueco queda vacío."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Hay tres tarjetas. Ana matemáticas 8, Ana lengua 9 y Luis matemáticas 6. En el boletín, Ana tiene 8 y 9, y Luis 6 y un hueco en lengua.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "alumno",
                  "resaltada": false
                },
                {
                  "nombre": "materia",
                  "resaltada": true
                },
                {
                  "nombre": "nota",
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
                    "resaltada": true,
                    "valor": "matemáticas"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "lengua"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "matemáticas"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ]
              ],
              "nombre": "tarjetas"
            },
            {
              "columnas": [
                {
                  "nombre": "alumno",
                  "resaltada": false
                },
                {
                  "nombre": "matemáticas",
                  "resaltada": true
                },
                {
                  "nombre": "lengua",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  },
                  {
                    "resaltada": true,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "6"
                  },
                  {
                    "resaltada": true,
                    "valor": ""
                  }
                ]
              ],
              "nombre": "boletín"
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
            "value": "A convertir los valores de una columna en encabezados, con un total en cada cruce."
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
            "value": "Te piden cuánto se vendió por internet y cuánto en la tienda, en cada estado, con los dos números uno al lado del otro. Con una fila por pedido no se pueden comparar de un vistazo."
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
            "value": "Tres columnas bastan: la de las filas, la de los encabezados y la de los números."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Muchos null suelen avisar de que sobra una columna."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/pivot-columns-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/pivot-y-unpivot",
      "analisis-de-datos/excel/power-query/group-by",
      "analisis-de-datos/excel/power-query/valor-null"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "800 + 400 + 600 + 300 = 2100, lo mismo que los ocho pedidos. El null dice que no hay ningún pedido pendiente que llegara por internet."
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
                    "value": "Eliges clase. La columna de valores es personas."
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
                    "value": "lunes: yoga 22 y baile 20. martes: yoga 8 y baile null."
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
                    "value": "12, la clase con más gente de las dos del lunes."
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
      "Columna dinámica"
    ],
    "titulo": "Columna dinámica"
  },
  "analisis-de-datos/excel/power-query/pivot-y-unpivot": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que Targets gana una columna forecast (previsión) con un número en cada mes. ¿Cuántas filas tendrá metas después de actualizar?"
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
                "value": "Anular la dinamización"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Unpivot) de unas columnas es convertir sus encabezados en datos. Cada número pasa a tener su propia fila, con dos columnas nuevas:"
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
                    "value": "Atributo (Attribute): el encabezado de donde venía."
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
                    "value": "Valor (Value): el número."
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
            "value": "Las demás columnas se repiten en cada fila. Las dos órdenes principales se distinguen por las columnas que eliges antes:"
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
                    "value": "Anular dinamización de columnas (Unpivot Columns) convierte las columnas elegidas."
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
                    "value": "Anular dinamización de otras columnas (Unpivot Other Columns) convierte todas menos las elegidas."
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
            "value": "Según la ayuda de Power Query, si mañana llega una columna nueva, las dos la convierten también. Una tercera orden toca solo las elegidas y deja las nuevas como están (Unpivot Only Selected Columns)."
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
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La hoja Targets con dos meses. El 01/01/2026 la meta es 600 y lo vendido 500. El 01/02/2026 la meta es 650 y lo vendido 700.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Targets",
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
                        "value": "month"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "target"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "actual"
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
                        "value": "01/01/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "600"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": "banda",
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
                        "tabla": "fila",
                        "value": "01/02/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "650"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "700"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "B2",
                "tabla": "A1:C3"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "B2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "600"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "Targets",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "month es el mes, escrito con su primer día: 01/02/2026 es el 1 de febrero. target es la meta y actual, lo que se vendió."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Mira si tu hoja tiene una cuarta columna, difference, de la práctica de las columnas calculadas. Si está, haz clic derecho en la letra D y elige la orden que borra la columna (Eliminar, Delete). Si la dejas, también se convertirá en filas."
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
                        "value": "En consultas.xlsx, en la hoja Targets, haz clic en A2 y pulsa Datos > De una tabla o rango. En Nombre escribe metas y pulsa Entrar."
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
                        "value": "Haz clic en el icono de tipo de month, elige Fecha y reemplaza el paso actual."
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
                        "value": "Haz clic derecho en el encabezado month y elige Anular dinamización de otras columnas:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta metas, las columnas month, target y actual, y dos filas. month está elegida y su menú, resaltado, tiene Anular dinamización de otras columnas elegido.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "month",
                    "tipo": "fecha"
                  },
                  {
                    "elegida": false,
                    "nombre": "target",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "actual",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "01/01/2026"
                    },
                    {
                      "valor": "600"
                    },
                    {
                      "valor": "500"
                    }
                  ],
                  [
                    {
                      "valor": "01/02/2026"
                    },
                    {
                      "valor": "650"
                    },
                    {
                      "valor": "700"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Anular dinamización de otras columnas",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Quitar otras columnas",
                    "Anular dinamización de columnas",
                    "Anular dinamización de otras columnas"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "metas"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "Haz doble clic en el encabezado Atributo, escribe medida y pulsa Entrar. Haz lo mismo con Valor y escribe importe."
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
                        "value": "En Inicio, pulsa Cerrar y cargar."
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
        "id": "analisis-de-datos/excel/power-query/pivot-y-unpivot/1",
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
              "descripcion": "La hoja nueva metas con cuatro filas. 01/01/2026 target 600, 01/01/2026 actual 500, 01/02/2026 target 650 y 01/02/2026 actual 700.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "metas",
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
                        "value": "month"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "medida"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": "encabezado",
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
                        "tabla": "banda",
                        "value": "01/01/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "target"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "600"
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
                        "tabla": "fila",
                        "value": "01/01/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "actual"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": "fila",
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
                        "tabla": "banda",
                        "value": "01/02/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "target"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "650"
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
                        "value": "01/02/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "actual"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "700"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "B2",
                "tabla": "A1:C5"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "B2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "target"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "metas",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "meses",
                    "metas",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "Dos meses por dos columnas son cuatro filas. target y actual, que eran encabezados, ahora son datos de la columna medida. Con ellos puedes filtrar, agrupar o hacer una tabla dinámica."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "Las tres últimas consultas del panel. febrero tiene 5 filas cargadas, meses 8 y metas 4.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "febrero · 5 filas cargadas.",
                    "meses · 8 filas cargadas.",
                    "metas · 4 filas cargadas."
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
                "value": "La figura muestra solo las tres últimas consultas del panel."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Pasar las metas a filas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una panadería apunta lo que vende cada día:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Pan, 10 el lunes, 12 el martes y 9 el miércoles. Leche, 5, 4 y 6.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "lun",
                  "resaltada": false
                },
                {
                  "nombre": "mar",
                  "resaltada": false
                },
                {
                  "nombre": "mié",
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
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "leche"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ]
              ],
              "nombre": "ventas"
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
                    "value": "¿Qué columna eliges y qué orden usas para que cada venta tenga su fila?"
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
                    "value": "¿Cuántas filas salen? Escribe las dos primeras."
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
                    "value": "Agrupas el resultado por la columna de los días y sumas los números. ¿Qué total sale cada día?"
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
    "ensena": "anular-dinamizacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir month y pulsar Anular dinamización de columnas, sin «otras». Se convierte la columna que querías conservar:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Quedan dos filas. target y actual siguen siendo columnas. Atributo dice month en las dos filas y Valor tiene las fechas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "target",
                  "resaltada": false
                },
                {
                  "nombre": "actual",
                  "resaltada": false
                },
                {
                  "nombre": "Atributo",
                  "resaltada": true
                },
                {
                  "nombre": "Valor",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "600"
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  },
                  {
                    "resaltada": true,
                    "valor": "month"
                  },
                  {
                    "resaltada": true,
                    "valor": "01/01"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "650"
                  },
                  {
                    "resaltada": false,
                    "valor": "700"
                  },
                  {
                    "resaltada": true,
                    "valor": "month"
                  },
                  {
                    "resaltada": true,
                    "valor": "01/02"
                  }
                ]
              ],
              "nombre": "la orden equivocada"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La figura escribe las fechas sin el año. Borra ese paso con su X y repite con «otras columnas»."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/pivot-y-unpivot",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el boletín del colegio cada materia es una columna. Para apuntar las notas en tarjetas sueltas, haces una por nota y copias en ella el alumno y la materia. Lo que era un encabezado pasa a estar escrito en la tarjeta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El boletín tiene dos filas, Ana con 8 en matemáticas y 9 en lengua, y Luis con 6 y 7. En tarjetas son cuatro filas. Ana matemáticas 8, Ana lengua 9, Luis matemáticas 6 y Luis lengua 7.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "alumno",
                  "resaltada": false
                },
                {
                  "nombre": "matemáticas",
                  "resaltada": true
                },
                {
                  "nombre": "lengua",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  },
                  {
                    "resaltada": true,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "6"
                  },
                  {
                    "resaltada": true,
                    "valor": "7"
                  }
                ]
              ],
              "nombre": "boletín"
            },
            {
              "columnas": [
                {
                  "nombre": "alumno",
                  "resaltada": false
                },
                {
                  "nombre": "materia",
                  "resaltada": true
                },
                {
                  "nombre": "nota",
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
                    "resaltada": true,
                    "valor": "matemáticas"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": true,
                    "valor": "lengua"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "matemáticas"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": true,
                    "valor": "lengua"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ]
              ],
              "nombre": "tarjetas"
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
            "value": "Un hueco no llega a tener fila. Si faltara el número de actual en febrero, saldrían tres filas y no cuatro. Por eso conviene contar: meses por columnas. Si salen menos filas, falta algún dato."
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
            "value": "A pasar de varias columnas con la misma clase de dato a una sola."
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
            "value": "La hoja Targets tiene, para cada mes, una columna con la meta y otra con lo vendido. Es cómoda de leer. Pero una tabla dinámica quiere una columna que diga qué es cada número y otra con todos los números."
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
            "value": "Elige lo que se queda quieto y convierte el resto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Tus encabezados son meses, tiendas o años? Seguramente deberían ser datos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/unpivot-columns-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/tipos-y-encabezados",
      "analisis-de-datos/excel/power-query/elegir-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "2 meses × 3 columnas = 6 filas. Elegiste month y convertiste todas las demás. forecast es una más, así que también pasa a filas, sin tocar la consulta."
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
                    "value": "Eliges producto y usas Anular dinamización de otras columnas."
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
                    "value": "2 productos × 3 días = 6 filas. Las dos primeras son pan, lun, 10 y pan, mar, 12."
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
                    "value": "lun 15, mar 16 y mié 15. Suman 46, como los seis números de la tabla."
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
      "anular la dinamización",
      "Anular dinamización de columnas"
    ],
    "titulo": "Anular dinamización de columnas"
  },
  "analisis-de-datos/excel/power-query/recortar-y-limpiar-texto": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una columna tiene «␣Ana␣Ruiz» y «Ana␣␣Ruiz». Le aplicas Recortar. ¿Quedan iguales las dos filas?"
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
            "value": "En la pestaña Transformar (Transform) del editor, el botón Formato (Format) cambia el texto de la columna elegida, en todas sus filas:"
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
                    "children": [
                      {
                        "type": "text",
                        "value": "Recortar el texto"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Trim) es quitarle los espacios del principio y del final."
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
                    "value": "Las órdenes minúsculas (lowercase) y MAYÚSCULAS (UPPERCASE) cambian las letras."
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
                    "value": "Limpiar (Clean) quita señales que no se ven, como un salto de línea."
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
            "value": "Recortar no hace lo mismo que TRIM en la hoja. No toca los espacios de en medio:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El texto tiene un espacio delante, dos en medio y uno detrás. TRIM deja un solo espacio en medio. Recortar, resaltado, quita los de los extremos y deja los dos de en medio.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "con",
                  "resaltada": false
                },
                {
                  "nombre": "queda",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "TRIM, en la hoja"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana␣Ruiz"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Recortar, en el editor"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ana␣␣Ruiz"
                  }
                ]
              ],
              "nombre": "␣Ana␣␣Ruiz␣"
            }
          ]
        },
        "tipo": "datos"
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
                        "value": "En consultas.xlsx, en la hoja Scratch, escribe esta lista. Donde veas ␣, pulsa la barra espaciadora:"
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
              "descripcion": "En A2460 escribe correo. En A2461, un espacio y ana@example.com. En A2462, ANA@example.com con ANA en mayúsculas y un espacio detrás. En A2463, luis@example.com.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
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
                        "valor": "A2460"
                      },
                      {
                        "resaltada": false,
                        "valor": "correo"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A2461"
                      },
                      {
                        "resaltada": false,
                        "valor": "␣ana@example.com"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A2462"
                      },
                      {
                        "resaltada": false,
                        "valor": "ANA@example.com␣"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "A2463"
                      },
                      {
                        "resaltada": false,
                        "valor": "luis@example.com"
                      }
                    ]
                  ],
                  "nombre": "lista para Scratch"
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
                        "value": "Haz clic en A2460 y pulsa Datos > De una tabla o rango. Mira que La tabla tiene encabezados esté marcada; si no, márcala. Después acepta el cuadro."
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
                        "value": "En la pestaña Transformar (Transform) del editor, pulsa Formato (Format) y elige Recortar:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la pestaña Transformar. El botón Formato está abierto y su lista, resaltada, tiene Recortar elegido. La columna correo tiene tres filas. Los espacios de las dos primeras apenas se notan.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "correo",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": " ana@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "ANA@example.com "
                    }
                  ],
                  [
                    {
                      "valor": "luis@example.com"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Transformar",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Formato ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Recortar",
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "minúsculas",
                    "MAYÚSCULAS",
                    "Recortar",
                    "Limpiar"
                  ]
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "Vuelve a Formato y elige minúsculas."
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
        "id": "analisis-de-datos/excel/power-query/recortar-y-limpiar-texto/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con tres filas, ana@example.com, ana@example.com y luis@example.com, todas en minúsculas y sin espacios. Hay dos pasos nuevos, Texto recortado y Texto en minúsculas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "correo",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "ana@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "ana@example.com"
                    }
                  ],
                  [
                    {
                      "valor": "luis@example.com"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Transformar",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Texto en minúsculas",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Tipo cambiado",
                    "Texto recortado",
                    "Texto en minúsculas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "1 columna, 3 filas"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Las dos primeras filas ya son idénticas. Siguen siendo tres: igualar los textos no quita repetidos, los deja listos para que otro paso los encuentre."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el editor con la X y descarta los cambios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Igualar una lista de correos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una columna de ciudades tiene estas cinco filas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco filas. Lima, Lima con un espacio delante, LIMA en mayúsculas, Cusco y Cusco con un espacio detrás.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "ciudad",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Lima"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "␣Lima"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "LIMA"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cusco"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cusco␣"
                  }
                ]
              ],
              "nombre": "ciudades"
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
                    "value": "¿Cuántos textos distintos hay al principio?"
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
                    "value": "¿Cuántos quedan después de Recortar?"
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
                    "value": "¿Y si además eliges minúsculas?"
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
    "ensena": "recortar-en-una-consulta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar Limpiar en un texto escrito en dos líneas dentro de la misma celda. Quita el salto y no pone nada en su lugar, así que las palabras se juntan:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El signo ⏎ marca el salto de línea entre Calle 5 y Centro, sin ningún espacio. Después de Limpiar queda Calle 5Centro, sin separación.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "antes",
                  "resaltada": false
                },
                {
                  "nombre": "después",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Calle 5⏎Centro"
                  },
                  {
                    "resaltada": true,
                    "valor": "Calle 5Centro"
                  }
                ]
              ],
              "nombre": "dirección"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de cargar, mira en la vista previa alguna fila de las que tenían dos líneas. Si las palabras se han juntado, borra ese paso con su X."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/recortar-y-limpiar-texto",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber si dos llaves son iguales, las pones una sobre otra. Si una lleva cinta pegada, no encajan, aunque abran la misma puerta. Primero la limpias y después comparas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El signo ␣ marca un espacio. Antes hay un correo con un espacio delante y otro en mayúsculas con un espacio detrás. Después, los dos dicen ana@example.com, sin espacios.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "correo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "␣ana@example.com"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "ANA@example.com␣"
                  }
                ]
              ],
              "nombre": "antes: dos distintos"
            },
            {
              "columnas": [
                {
                  "nombre": "correo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  }
                ]
              ],
              "nombre": "después: iguales"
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
            "value": "A igualar, en toda una columna, textos que solo parecen iguales."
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
            "value": "El mismo correo te llega dos veces: una con un espacio delante y otra en mayúsculas. Para una consulta son dos correos distintos. Si cuentas clientes, te sale uno de más."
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
            "value": "Un espacio al final no se ve, pero cuenta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que llegue mal escrito mañana pasará por los mismos pasos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/en-us/powerquery-m/text-trim",
    "requiere": [
      "analisis-de-datos/excel/power-query/pasos-aplicados",
      "analisis-de-datos/excel/funciones-de-texto/trim-y-clean"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. La primera pierde el espacio de delante y queda «Ana␣Ruiz». La segunda no cambia, porque sus dos espacios están en medio. En la hoja, TRIM las habría dejado iguales."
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
                    "value": "Cinco. No hay dos filas escritas exactamente igual."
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
                    "value": "Tres: Lima, LIMA y Cusco. Desaparecen los espacios, pero las mayúsculas siguen contando."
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
                    "value": "Dos: lima y cusco."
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
      "recortar el texto"
    ],
    "titulo": "Recortar y limpiar el texto de una columna"
  },
  "analisis-de-datos/excel/power-query/referencia-de-una-consulta": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que en pedidos añades un paso que quita los pedidos cancelled. ¿Cuántas filas tendrá enero después de actualizar? ¿Y si la hubieras creado con Duplicar?"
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
                "value": "referencia de una consulta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (reference) es una consulta nueva cuyo Origen es el resultado de otra. Los cambios en la primera llegan a la segunda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Duplicar (Duplicate) hace otra cosa: copia todos los pasos. Desde ese momento, cada una va por su lado. En la tabla, la última columna dice si la nueva sigue los cambios que hagas después en la primera:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una referencia nace con un paso y sigue los cambios de la primera. Un duplicado nace con todos los pasos y no los sigue.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "orden",
                  "resaltada": false
                },
                {
                  "nombre": "pasos",
                  "resaltada": false
                },
                {
                  "nombre": "¿los sigue?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Referencia"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Duplicar"
                  },
                  {
                    "resaltada": false,
                    "valor": "todos"
                  },
                  {
                    "resaltada": false,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "dos maneras de empezar"
            }
          ]
        },
        "tipo": "datos"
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
                        "value": "En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas."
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
                        "value": "A la izquierda del editor está la lista de consultas. Si está cerrada, pulsa la flecha › para abrirla. Haz clic derecho en pedidos y elige Referencia (Reference):"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la lista de consultas a la izquierda, con pedidos elegida. Está abierto su menú, resaltado, con Referencia elegido.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "order_date",
                    "tipo": "fecha"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "05/01/2026"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "10/01/2026"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "20/01/2026"
                    },
                    {
                      "valor": "600"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": "pedidos",
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
                    "entregas"
                  ]
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Referencia",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Copiar",
                    "Eliminar",
                    "Duplicar",
                    "Referencia"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "Aparece una consulta nueva con un solo paso, Origen. En Nombre escribe enero y pulsa Entrar."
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
                        "value": "Haz clic en la flecha ▾ de order_date (fecha del pedido) y elige Filtros de fecha (Date Filters) > Antes (Before)."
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
                        "value": "En el cuadro, escribe 01/02/2026, el 1 de febrero, con el orden de día y mes de tu computadora. Pulsa Aceptar:"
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
                "columnas": "auto minmax(0, 1fr)",
                "id": "excel-filtrar-filas",
                "nombre": "Excel · Filtrar filas",
                "plantilla": "\"titulo titulo\" \"modo modo\" \"columna columna\" \"condicion condicion\" \"clase valor\" \"lista lista\" \"botones botones\""
              },
              "descripcion": "El cuadro Filtrar filas, en modo Básico. Conserva las filas donde order_date es anterior a 01/02/2026. El valor está resaltado.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Filtrar filas"
                },
                {
                  "activa": null,
                  "area": "modo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Mode",
                  "es": "Modo",
                  "id": "modo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": [
                    "◉ Básico",
                    "○ Uso avanzado"
                  ]
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del modo",
                  "elegido": null,
                  "en": "Column",
                  "es": "Columna",
                  "id": "columna",
                  "prefijo": "Conservar las filas donde:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "order_date"
                },
                {
                  "activa": null,
                  "area": "condicion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la columna",
                  "elegido": null,
                  "en": "Condition",
                  "es": "Condición",
                  "id": "condicion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "es anterior a"
                },
                {
                  "activa": null,
                  "area": "clase",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en un botón a la izquierda del valor",
                  "elegido": null,
                  "en": "Value kind",
                  "es": "Clase de valor",
                  "id": "clase-de-valor",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "valor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del botón",
                  "elegido": null,
                  "en": "Value",
                  "es": "Valor",
                  "id": "valor",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "01/02/2026"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "Comprueba que quedan tres pedidos:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta enero. A la izquierda se añadió enero a la lista. Quedan tres pedidos, 101 del 05/01/2026 con 200, 102 del 10/01/2026 con 300 y 103 del 20/01/2026 con 600. Tiene dos pasos, Origen y Filas filtradas.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": true,
                    "nombre": "order_date",
                    "tipo": "fecha"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "05/01/2026"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "10/01/2026"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "20/01/2026"
                    },
                    {
                      "valor": "600"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": "enero",
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
                    "entregas",
                    "enero"
                  ]
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Antes…",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Filtros de fecha ▸",
                    "Antes…",
                    "Después…"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "enero"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": "Filas filtradas",
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Origen",
                    "Filas filtradas"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "9 columnas, 3 filas"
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
                        "value": "En Inicio, pulsa Cerrar y cargar."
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
        "id": "analisis-de-datos/excel/power-query/referencia-de-una-consulta/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Una hoja nueva, enero, con los pedidos 101, 102 y 103. Sus importes suman 200 + 300 + 600 = 1100. La fecha ya tenía su tipo, porque ese paso está en pedidos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel con cinco consultas. pedidos tiene 8 filas cargadas, completados 6, clientes 5, entregas 8 y enero 3.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas.",
                    "completados · 6 filas cargadas.",
                    "clientes · 5 filas cargadas.",
                    "entregas · 8 filas cargadas.",
                    "enero · 3 filas cargadas."
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "titulo": "Pedidos de enero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La consulta gastos tiene tres pasos: Origen, Tipo cambiado y Filas filtradas. De ella creas casa, con Referencia, y viajes, con Duplicar."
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
                    "value": "¿Cuántos pasos tiene cada una al nacer?"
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
                    "value": "En gastos añades un paso que quita una columna. ¿A cuál de las dos le falta después?"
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
                    "value": "Quieres probar otro filtro en el tercer paso sin tocar gastos. ¿Desde cuál de las dos puedes?"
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
    "ensena": "referencia-de-una-consulta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambiar en pedidos el nombre de una columna que enero necesita. Si order_date pasa a llamarse fecha, el filtro de enero busca order_date, no la encuentra y da Error. Antes de cambiar un nombre, piensa qué consultas salen de esa. Si ya falló, borra ese paso de enero y vuelve a hacer el filtro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/referencia-de-una-consulta",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La receta de la pizza puede decir «usa la salsa de la página 4» o traer la salsa copiada entera. Un día mejoras la salsa de la página 4. La primera pizza mejora también. La segunda sigue con la salsa vieja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Al cambiar la salsa de la página 4, la pizza que dice página 4 lleva la salsa nueva. La que la trae copiada sigue con la vieja.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "la pizza",
                  "resaltada": false
                },
                {
                  "nombre": "su salsa",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "dice «página 4»"
                  },
                  {
                    "resaltada": true,
                    "valor": "nueva"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "la trae copiada"
                  },
                  {
                    "resaltada": false,
                    "valor": "vieja"
                  }
                ]
              ],
              "nombre": "cambias la salsa de la página 4"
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
            "value": "A empezar una consulta donde termina otra, sin repetir sus pasos."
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
            "value": "Quieres una hoja solo con los pedidos de enero. La consulta pedidos ya arregla los tipos. Si repites esos pasos en otra consulta, tendrás que corregir en dos sitios cada vez que algo cambie."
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
            "value": "¿Quieres que siga a la otra? Referencia. ¿Quieres probar algo aparte? Duplicar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Arregla los datos una vez, en la primera consulta de la cadena."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/manage-queries-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con la referencia, 2: el 103 está cancelado y ya no llega desde pedidos. Con un duplicado seguirían las 3, porque tiene su propia copia de los pasos."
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
                    "value": "casa, uno: Origen. viajes, tres, los mismos que gastos."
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
                    "value": "A casa, que recibe el resultado de gastos. viajes no cambia."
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
                    "value": "Desde viajes, que tiene su propia copia de ese paso. En casa el paso no aparece: está en gastos."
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
      "referencia de una consulta"
    ],
    "titulo": "Referencia de una consulta"
  },
  "analisis-de-datos/excel/power-query/tipos-de-combinacion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con las mismas dos tablas, clientes arriba y pedidos abajo, sacas order_id de la columna pedidos. ¿Cuántas filas salen con Interna? ¿Y con Externa izquierda?"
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
                "value": "tipos de combinación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (join kinds) deciden qué filas quedan. «Primera» es la tabla de arriba del cuadro Combinar y «segunda», la de abajo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Externa izquierda deja todas las filas de la primera. Externa derecha, todas las de la segunda. Externa completa, todas las de las dos. Interna, solo las que tienen pareja. Anti izquierda, resaltada, las que están solo en la primera. Anti derecha, las que están solo en la segunda.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tipo",
                  "resaltada": false
                },
                {
                  "nombre": "quedan",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Externa izquierda"
                  },
                  {
                    "resaltada": false,
                    "valor": "toda la primera"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Externa derecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "toda la segunda"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Externa completa"
                  },
                  {
                    "resaltada": false,
                    "valor": "las dos enteras"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Interna"
                  },
                  {
                    "resaltada": false,
                    "valor": "solo parejas"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Anti izquierda"
                  },
                  {
                    "resaltada": true,
                    "valor": "solo en primera"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Anti derecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "solo en segunda"
                  }
                ]
              ],
              "nombre": "qué filas quedan"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "«Solo en primera» quiere decir que esa fila no tiene pareja en la segunda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mientras la columna de la segunda tabla está cerrada, cada fila de la primera sale una vez. Al abrirla y sacar columnas, sale una vez por cada pareja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los nombres en inglés van en el mismo orden (Left Outer, Right Outer, Full Outer, Inner, Left Anti y Right Anti)."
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
                        "value": "En consultas.xlsx, haz doble clic en clientes, en el panel de consultas."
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
                        "value": "En Inicio, abre Combinar consultas ▾ y elige Combinar consultas para crear una nueva."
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
                        "value": "Arriba está clientes: haz clic en customer_id. Abajo elige pedidos y haz clic en su customer_id."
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
                        "value": "En Tipo de combinación elige Anti izquierda (Left Anti) y pulsa Aceptar:"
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
                "id": "excel-combinar-consultas",
                "nombre": "Excel · Combinar",
                "plantilla": "\"titulo\" \"primera\" \"segunda\" \"tipo\" \"coincidencias\" \"botones\""
              },
              "descripcion": "El cuadro Combinar. Arriba está clientes y abajo pedidos, las dos con customer_id elegida. El tipo de combinación, resaltado, es Anti izquierda.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Combinar"
                },
                {
                  "activa": null,
                  "area": "primera",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "First table",
                  "es": "Primera tabla",
                  "id": "primera-tabla",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "clientes",
                    "columna elegida: customer_id"
                  ]
                },
                {
                  "activa": null,
                  "area": "segunda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la primera tabla",
                  "elegido": null,
                  "en": "Second table",
                  "es": "Segunda tabla",
                  "id": "segunda-tabla",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "columna elegida: customer_id"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de las dos tablas",
                  "elegido": null,
                  "en": "Join Kind",
                  "es": "Tipo de combinación",
                  "id": "tipo-de-combinacion",
                  "prefijo": "Tipo de combinación:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "Anti izquierda"
                },
                {
                  "activa": null,
                  "area": "coincidencias",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo, a la izquierda",
                  "elegido": null,
                  "en": "Matching rows",
                  "es": "Coincidencias",
                  "id": "coincidencias",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
        "id": "analisis-de-datos/excel/power-query/tipos-de-combinacion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con una sola fila. C5, Eva, y una columna pedidos que dice Table.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "name",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "pedidos",
                    "tipo": "tabla"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "C5"
                    },
                    {
                      "valor": "Eva"
                    },
                    {
                      "clase": "enlace",
                      "valor": "Table"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": null,
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Merge1"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "4 columnas, 1 fila"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Solo falta Eva. La figura deja fuera la columna country (país). La columna pedidos dice Table, pero no hay nada dentro que sacar: por eso Eva está aquí."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el editor con la X y descarta los cambios."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Clientes sin pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un curso hay cuatro inscritos y han pagado tres personas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los inscritos son Ana, Luis, Marta y Leo. Han pagado Ana, Marta y Eva.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  }
                ]
              ],
              "nombre": "inscritos"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  }
                ]
              ],
              "nombre": "pagos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el cuadro, inscritos va arriba y pagos abajo."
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
                    "value": "¿Qué tipo eliges para saber quién debe el curso, y quién sale?"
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
                    "value": "¿Y para saber quién pagó sin estar inscrito?"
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
                    "value": "¿Cuántas filas salen con Interna y con Externa completa?"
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
    "ensena": "tipos-de-combinacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner las tablas al revés. Con pedidos arriba y clientes abajo, Anti izquierda busca pedidos sin cliente. No hay ninguno, así que el resultado queda vacío y parece que todos han comprado. Lee el cuadro de arriba abajo: «los de esta lista que no están en esta otra»."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/tipos-de-combinacion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes la lista de invitados y la de quienes llegaron. Según lo que quieras saber, te quedas con unas personas o con otras:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los invitados son Ana, Luis y Eva. Llegaron Ana, Luis y Leo. Invitados que vinieron: Ana y Luis. Invitada que no vino: Eva. Vino sin invitación: Leo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  }
                ]
              ],
              "nombre": "invitados"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  }
                ]
              ],
              "nombre": "llegaron"
            },
            {
              "columnas": [
                {
                  "nombre": "quién",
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
                    "valor": "invitado, y vino"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana, Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "invitado, y no vino"
                  },
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "vino sin invitación"
                  },
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  }
                ]
              ],
              "nombre": "lo que quieres saber"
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
            "value": "A elegir qué filas quedan al unir dos consultas: todas, las que tienen pareja o las que no."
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
            "value": "Quieres escribir a los clientes que todavía no han comprado. No están en la lista de pedidos, y justo por eso cuesta encontrarlos."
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
            "value": "Para encontrar lo que falta, busca un tipo que empiece por Anti."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Decide primero qué filas quieres ver y después abre la lista de tipos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/power-query/merge-queries-overview",
    "requiere": [
      "analisis-de-datos/excel/power-query/merge"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con Interna, 8: una por pedido, con su cliente. Eva no sale. Con Externa izquierda, 9: los mismos 8 y Eva, con order_id null."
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
                    "value": "Anti izquierda. Salen Luis y Leo, que están en inscritos y no en pagos."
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
                    "value": "Anti derecha. Sale Eva. Su nombre está en la columna pagos: hay que abrirla con las dos flechas para verlo."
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
                    "value": "Con Interna, 2: Ana y Marta. Con Externa completa, 5: las dos anteriores, Luis, Leo y Eva."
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
      "tipos de combinación"
    ],
    "titulo": "Tipos de combinación"
  },
  "analisis-de-datos/excel/power-query/tipos-y-encabezados": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una lista de entregas tiene estas columnas. ¿Qué tipo eliges para cada una?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Una lista con código 00451 y 01200, peso 3.2 y 10.75, cajas 4 y 12, y salida 05/01/2026 y 06/01/2026.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "peso",
                  "resaltada": false
                },
                {
                  "nombre": "cajas",
                  "resaltada": false
                },
                {
                  "nombre": "salida",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "00451"
                  },
                  {
                    "resaltada": false,
                    "valor": "3.2"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "05/01/2026"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "01200"
                  },
                  {
                    "resaltada": false,
                    "valor": "10.75"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "06/01/2026"
                  }
                ]
              ],
              "nombre": "entregas"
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
            "value": "El "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "tipo de una columna"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (data type) dice qué clase de dato guarda y qué se puede hacer con él: sumar un número, ordenar por día una fecha. Se ve en el icono del encabezado y se cambia haciendo clic en él."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "123 es Número entero. 1.2 es Número decimal. ABC es Texto. Un calendario es Fecha. Un calendario con reloj es Fecha/Hora. ABC 123 es Cualquiera.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "icono",
                  "resaltada": false
                },
                {
                  "nombre": "tipo",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "123"
                  },
                  {
                    "resaltada": false,
                    "valor": "Número entero"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1.2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Número decimal"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ABC"
                  },
                  {
                    "resaltada": false,
                    "valor": "Texto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "calendario"
                  },
                  {
                    "resaltada": false,
                    "valor": "Fecha"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "calendario y reloj"
                  },
                  {
                    "resaltada": false,
                    "valor": "Fecha/Hora"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ABC 123"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cualquiera"
                  }
                ]
              ],
              "nombre": "tipos más usados"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Número entero sirve para contar cosas y Número decimal para precios y medidas. Texto es para nombres y códigos. Cualquiera quiere decir que nadie ha elegido el tipo todavía."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No es lo mismo que el formato de una celda. El formato cambia cómo se ve el dato. El tipo cambia el dato: 12.75 convertido en Número entero (Whole Number) se guarda como 13, y ningún formato de la hoja devuelve los decimales. Para recuperarlos hay que corregir el tipo en la consulta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si un valor no se puede convertir, su celda dice Error."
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
                        "value": "En consultas.xlsx, haz doble clic en pedidos, en el panel de consultas. Se abre el editor."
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
                        "value": "Mira el icono de order_date (fecha del pedido): un calendario con un reloj. Es Fecha/Hora (Date/Time), lo que Excel elige para las fechas de una hoja:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta pedidos. order_date, elegida, lleva el icono de fecha y hora y muestra 05/01/2026 0:00:00, 10/01/2026 0:00:00 y 20/01/2026 0:00:00. Está abierto el menú de tipos, resaltado, con Fecha elegido.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": true,
                    "nombre": "order_date",
                    "tipo": "fecha-hora"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "05/01/2026 0:00:00"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "10/01/2026 0:00:00"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "20/01/2026 0:00:00"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Fecha",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "1.2 Número decimal",
                    "123 Número entero",
                    "Fecha/Hora",
                    "Fecha",
                    "ABC Texto"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "pedidos"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                "value": "La figura muestra los tres primeros pedidos. Los ejemplos escriben primero el día, después el mes. Si tu computadora pone primero el mes, verás 1/5/2026."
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
                        "value": "Haz clic en ese icono y elige Fecha (Date)."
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
                        "value": "Excel pregunta qué hacer con el paso Tipo cambiado, que ya existía. Pulsa el botón de reemplazar (Replace current), como hiciste con los códigos."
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
                        "value": "Revisa los demás. quantity (unidades) y amount (importe) llevan 123, Número entero. En quantity está bien, porque se cuentan unidades. amount es dinero: hoy ningún importe tiene decimales y 123 no cambia nada. Si algún pedido pudiera traerlos, elegirías 1.2."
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
                        "value": "En Inicio, pulsa Cerrar y cargar."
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
        "id": "analisis-de-datos/excel/power-query/tipos-y-encabezados/1",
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
              "descripcion": "La hoja pedidos. En la columna B, las fechas de los ocho pedidos se ven sin hora, de 05/01/2026 a 15/02/2026.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "pedidos",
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
                        "selected": true,
                        "tabla": "banda",
                        "value": "05/01/2026"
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
                        "value": "10/01/2026"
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
                        "value": "20/01/2026"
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
                        "value": "02/02/2026"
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
                        "value": "05/02/2026"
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
                        "value": "05/02/2026"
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
                        "value": "10/02/2026"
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
                        "value": "15/02/2026"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "B2",
                "tabla": "A1:I9"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "B2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "05/01/2026"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "pedidos",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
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
                "value": "Las fechas ya no llevan hora. La consulta sigue con 9 columnas, 8 filas y dos pasos: el cambio está dentro de Tipo cambiado."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Asignar tipos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una columna gasto están 4.60, 7.80 y 2.60."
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
                    "value": "¿Cuánto suman con el tipo Número decimal?"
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
                    "value": "¿Cómo quedan los tres con el tipo Número entero, y cuánto suman?"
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
                    "value": "Cargaste la columna como Número entero. ¿La arreglas en la hoja con un formato de dos decimales?"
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
    "ensena": "tipo-de-una-columna",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir Número entero para un importe con decimales. Dos recibos de 12.75 suman 25.50. Como números enteros quedan en 13 y 13, y suman 26. No sale ningún aviso. Antes de elegir 123, baja por la columna y mira si hay algún decimal."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/tipos-y-encabezados",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un formulario de papel, la casilla Fecha tiene hueco para el día, el mes y el año. No hay hueco para la hora, así que nadie la escribe. La casilla decide qué cabe en ella."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En una casilla con decimales, 12.75 queda igual. En una sin decimales queda 13. En una casilla de fecha, el 5 de enero a las 14:30 queda como 5 de enero.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "casilla",
                  "resaltada": false
                },
                {
                  "nombre": "escribes",
                  "resaltada": false
                },
                {
                  "nombre": "queda",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "con decimales"
                  },
                  {
                    "resaltada": false,
                    "valor": "12.75"
                  },
                  {
                    "resaltada": true,
                    "valor": "12.75"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sin decimales"
                  },
                  {
                    "resaltada": false,
                    "valor": "12.75"
                  },
                  {
                    "resaltada": true,
                    "valor": "13"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "fecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "5 ene 14:30"
                  },
                  {
                    "resaltada": true,
                    "valor": "5 ene"
                  }
                ]
              ],
              "nombre": "el mismo dato en tres casillas"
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
            "value": "A elegir el tipo de cada columna y a ver qué le hace a los datos."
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
            "value": "En la hoja pedidos, las fechas salen con una hora que nadie apuntó: 05/01/2026 0:00. Podrías taparla con un formato en la hoja. En una consulta se arregla en su sitio, y queda arreglado para los pedidos que vengan."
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
            "value": "Primero los tipos; las cuentas, después."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El tipo se elige por lo que el dato es, no por cómo quieres verlo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "ABC 123 quiere decir «te toca elegir»."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/add-or-change-data-types-power-query",
    "requiere": [
      "analisis-de-datos/excel/power-query/pasos-aplicados",
      "analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos"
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
                    "value": "código: Texto, para que no pierda los ceros."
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
                    "value": "peso: Número decimal (Decimal Number), porque tiene decimales."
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
                    "value": "cajas: Número entero."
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
                    "value": "salida: Fecha."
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
                    "value": "4.60 + 7.80 + 2.60 = 15."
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
                    "value": "Quedan 5, 8 y 3, que suman 16."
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
                    "value": "No. El formato mostraría 5.00, 8.00 y 3.00, porque los decimales no llegaron a la hoja. Vuelve al editor, cambia el tipo a Número decimal, reemplaza el paso y carga otra vez."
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
      "tipo de una columna"
    ],
    "titulo": "Tipo de una columna"
  },
  "analisis-de-datos/excel/power-query/valor-null": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una consulta tiene dos pedidos, y a uno le falta el envío:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El primer pedido tiene precio 100 y envío 20. El segundo, resaltado, tiene precio 50 y envío null.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "envío",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "50"
                  },
                  {
                    "resaltada": true,
                    "valor": "null"
                  }
                ]
              ],
              "nombre": "pedidos con envío"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Añades una columna personalizada con "
          },
          {
            "type": "inlineCode",
            "value": "=[precio]+[envío]"
          },
          {
            "type": "text",
            "value": ". ¿Qué sale en cada fila?"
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
                "value": "null"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (nulo) es la palabra con la que el editor marca un dato que falta. Se ve en cursiva. Una celda vacía de la hoja llega al editor como null, y un null que cargas llega a la hoja como una celda vacía."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No es 0 ni un espacio, y se contagia en las cuentas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la hoja, 5 más una celda vacía da 5. En el editor, 5 más null da null.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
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
                    "valor": "hoja, celda vacía"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "editor, null"
                  },
                  {
                    "resaltada": true,
                    "valor": "null"
                  }
                ]
              ],
              "nombre": "5 más un dato que falta"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para poner otra cosa en su lugar se usa Reemplazar los valores (Replace Values). Busca un valor en la columna y escribe otro."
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
                        "value": "En consultas.xlsx, en la hoja Customers (clientes), haz clic en A2 y pulsa Datos > De una tabla o rango."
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
                        "value": "En Nombre, escribe clientes y pulsa Entrar."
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
                        "value": "Haz clic derecho en el encabezado country (país) y elige Reemplazar los valores:"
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
                "id": "excel-editor-de-power-query",
                "nombre": "Excel · Editor de Power Query",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"consultas\" \"formula\" \"vista\" \"menu\" \"nombre\" \"pasos\" \"estado\""
              },
              "descripcion": "El editor con la consulta clientes. Las columnas son customer_id, name y country. En la fila de Leo, country dice null en cursiva. Está abierto el menú de country, resaltado, con Reemplazar los valores elegido.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "name",
                    "tipo": "texto"
                  },
                  {
                    "elegida": true,
                    "nombre": "country",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "Ana"
                    },
                    {
                      "valor": "Mexico"
                    }
                  ],
                  [
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "Luis"
                    },
                    {
                      "valor": "Mexico"
                    }
                  ],
                  [
                    {
                      "valor": "C3"
                    },
                    {
                      "valor": "Marta"
                    },
                    {
                      "valor": "Spain"
                    }
                  ],
                  [
                    {
                      "valor": "C4"
                    },
                    {
                      "valor": "Leo"
                    },
                    {
                      "clase": "nulo",
                      "valor": "null"
                    }
                  ],
                  [
                    {
                      "valor": "C5"
                    },
                    {
                      "valor": "Eva"
                    },
                    {
                      "valor": "Mexico"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Editor de Power Query"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Inicio",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Transformar",
                    "Agregar columna",
                    "Vista"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "Cerrar y cargar"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "Reemplazar los valores…",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "Quitar",
                    "Cambiar tipo ▸",
                    "Reemplazar los valores…"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "clientes"
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Origen",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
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
                        "value": "En Valor que buscar (Value To Find) escribe null, en minúsculas y sin comillas. En Reemplazar con (Replace With) escribe sin país. Pulsa Aceptar:"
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
                "id": "excel-reemplazar-valores",
                "nombre": "Excel · Reemplazar los valores",
                "plantilla": "\"titulo\" \"buscar\" \"reemplazo\" \"opciones\" \"botones\""
              },
              "descripcion": "El cuadro Reemplazar los valores. El valor que buscar es null y se reemplaza con sin país. Los dos campos están resaltados.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Reemplazar los valores"
                },
                {
                  "activa": null,
                  "area": "buscar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Value To Find",
                  "es": "Valor que buscar",
                  "id": "valor-que-buscar",
                  "prefijo": "Valor que buscar:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "null"
                },
                {
                  "activa": null,
                  "area": "reemplazo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo del valor que buscar",
                  "elegido": null,
                  "en": "Replace With",
                  "es": "Reemplazar con",
                  "id": "reemplazar-con",
                  "prefijo": "Reemplazar con:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": "sin país"
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de los dos campos",
                  "elegido": null,
                  "en": "Advanced options",
                  "es": "Opciones avanzadas",
                  "id": "opciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "abajo del cuadro",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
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
                        "value": "En Inicio, pulsa Cerrar y cargar."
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
        "id": "analisis-de-datos/excel/power-query/valor-null/1",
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
              "descripcion": "La hoja nueva clientes. Ana, Luis y Eva tienen Mexico, Marta tiene Spain y Leo, en la fila 5, sin país.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "clientes",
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
                        "value": "customer_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "name"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "country"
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
                        "value": "C1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Ana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": "banda",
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
                        "tabla": "fila",
                        "value": "C2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Luis"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": "fila",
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
                        "ref": "A4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "C3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Marta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": "banda",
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
                        "ref": "A5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "C4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": true,
                        "tabla": "fila",
                        "value": "sin país"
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
                        "value": "C5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Mexico"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "C5",
                "tabla": "A1:C6"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "consultas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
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
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "C5"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": "sin país"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "valor": null
                },
                {
                  "activa": "clientes",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "pedidos",
                    "completados",
                    "clientes",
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
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-consultas-y-conexiones",
                "nombre": "Excel · panel Consultas y conexiones",
                "plantilla": "\"titulo\" \"pestanas\" \"lista\""
              },
              "descripcion": "El panel con tres consultas. pedidos tiene 8 filas cargadas, completados 6 y clientes 5.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "valor": [
                    "Consultas",
                    "Conexiones"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "valor": [
                    "pedidos · 8 filas cargadas.",
                    "completados · 6 filas cargadas.",
                    "clientes · 5 filas cargadas."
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
                "value": "En Customers, la celda de Leo sigue vacía. Solo cambia la copia que hace la consulta. Para enviarla, pégala como valores en un libro nuevo, igual que la lista de completados."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Marcar los clientes sin país"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres personas apuntan sus horas en una hoja y tú pagas 10 por hora. Así llegan al editor:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ana tiene 4 horas, Luis null y Marta 6.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "horas",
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
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "null"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ]
              ],
              "nombre": "turnos"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la consulta añades la columna pago con "
          },
          {
            "type": "inlineCode",
            "value": "=[horas]*10"
          },
          {
            "type": "text",
            "value": "."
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
                    "value": "¿Qué sale en cada fila?"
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
                    "value": "¿Qué verás en la celda de pago de Luis cuando cargues?"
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
                    "value": "Luis dice que trabajó, pero olvidó apuntarlo. ¿Reemplazas su null por 0?"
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
    "ensena": "valor-null",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Reemplazar null por 0 cuando el dato existe y nadie lo apuntó. Cargas las temperaturas de tres días y sacas el promedio en la hoja. El promedio de Excel se salta las celdas vacías, pero no los ceros:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las temperaturas son 20 el lunes, sin dato el martes y 22 el miércoles. Si dejas null, el promedio es 42 entre 2, 21. Si pones 0, es 42 entre 3, 14.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué haces",
                  "resaltada": false
                },
                {
                  "nombre": "cuenta",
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
                    "valor": "dejar null"
                  },
                  {
                    "resaltada": false,
                    "valor": "42 entre 2"
                  },
                  {
                    "resaltada": false,
                    "valor": "21"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "poner 0"
                  },
                  {
                    "resaltada": true,
                    "valor": "42 entre 3"
                  },
                  {
                    "resaltada": true,
                    "valor": "14"
                  }
                ]
              ],
              "nombre": "promedio de los tres días"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Nadie midió 0 grados el martes. Pon 0 solo cuando la falta signifique cero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/power-query/valor-null",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un restaurante pides sopa, pan y pescado. La sopa vale 5, el pan es gratis y la carta no dice el precio del pescado. ¿Cuánto vas a pagar? No se sabe. Gratis y «no lo dice» no son lo mismo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La sopa vale 5 y el pan 0. La carta no dice el precio del pescado, así que el total no se sabe. Esas dos filas están resaltadas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "plato",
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
                    "valor": "sopa"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pan"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "pescado"
                  },
                  {
                    "resaltada": true,
                    "valor": "no lo dice"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "total"
                  },
                  {
                    "resaltada": true,
                    "valor": "no se sabe"
                  }
                ]
              ],
              "nombre": "la cuenta"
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
            "value": "A reconocer un dato que falta en el editor y a decidir qué hacer con él."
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
            "value": "Vas a mandar la lista de clientes a quien hace los envíos. Leo no tiene país. Una celda vacía puede parecer un descuido tuyo. Prefieres que diga «sin país»."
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
            "value": "Ante un null, pregunta: ¿no hay, o no se sabe?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si un total sale vacío, busca qué dato faltaba en la suma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/powerquery-m/m-spec-values",
    "requiere": [
      "analisis-de-datos/excel/power-query/columna-personalizada-y-condicional",
      "analisis-de-datos/excel/nulos-tipos-y-errores/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "120 y null. Si en esta tienda «sin dato» quiere decir envío gratis, reemplaza null por 0 en la columna envío antes de sumar. Entonces la segunda fila da 50."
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
                    "value": "Ana, 40. Luis, null. Marta, 60."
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
                    "value": "Una celda vacía."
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
                    "value": "No. Con 0 su pago sería 0, y parecería que no trabajó. Deja el null y pídele el dato. Cuando escriba sus horas en la hoja y actualices, el pago saldrá solo."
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
      "valor null"
    ],
    "titulo": "Valor null"
  }
};
