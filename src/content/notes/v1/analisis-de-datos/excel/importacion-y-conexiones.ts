// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones": {
    "anticipa": [
      "habilitar-contenido"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar nada, que además quitas P1 de products.csv, guardas y actualizas. ¿Cuántos productos quedan en la tabla, y cuáles?"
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
                "value": "Actualizar una conexión"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (refresh) hace que Excel vuelva al original, lo lea entero y cambie la tabla importada por lo que encuentre."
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
                        "value": "Actualizar todo"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Refresh All), en la pestaña Datos, lo hace con todas las conexiones del libro (en Windows, también Ctrl+Alt+F5)."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Para una sola, haz clic derecho sobre su nombre en el panel Consultas y conexiones y elige Actualizar (Refresh)."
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
            "value": "Excel lee el archivo tal como se guardó por última vez."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No es lo mismo que recalcular. Una fórmula cambia sola cuando cambia una celda. Una tabla importada espera a que tú lo pidas."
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
                        "value": "Ahora sí quieres tocar el original. Abre la ventana de carpetas de tu computadora (Explorador de archivos en Windows, Finder en Mac). Entra en la carpeta donde guardaste products.csv y haz doble clic en él."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la fila 5, debajo del último producto, escribe un soporte (stand):"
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
              "descripcion": "En A5, product_id, escribe P4. En B5, product_name, Stand. En C5, category, Accessories. En D5, price, 80.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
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
                        "valor": "A5"
                      },
                      {
                        "resaltada": false,
                        "valor": "product_id"
                      },
                      {
                        "resaltada": false,
                        "valor": "P4"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "B5"
                      },
                      {
                        "resaltada": false,
                        "valor": "product_name"
                      },
                      {
                        "resaltada": false,
                        "valor": "Stand"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C5"
                      },
                      {
                        "resaltada": false,
                        "valor": "category"
                      },
                      {
                        "resaltada": false,
                        "valor": "Accessories"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D5"
                      },
                      {
                        "resaltada": false,
                        "valor": "price"
                      },
                      {
                        "resaltada": false,
                        "valor": "80"
                      }
                    ]
                  ],
                  "nombre": "producto nuevo"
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
                        "value": "Guarda el archivo (Archivo > Guardar) y cierra ese libro. Si Excel pregunta por el formato, sigue con CSV."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Vuelve a importaciones.xlsx, a la hoja con la tabla products. Aún tiene tres productos. Si no ves el panel, pulsa Datos > Consultas y conexiones."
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
                "value": "Quizá habías cerrado importaciones.xlsx y al abrirlo sale una barra amarilla que dice que las conexiones están deshabilitadas. Pulsa su botón (Habilitar contenido, Enable Content): el libro es tuyo y sabes de dónde vienen los datos."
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
                        "value": "En la pestaña Datos, pulsa Actualizar todo:"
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
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Datos elegida en la cinta. Debajo, la lista del botón Actualizar todo, resaltada, con la primera opción, Actualizar todo, elegida.",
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
                  "valor": "Actualizar todo ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Actualizar todo",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Actualizar todo",
                    "Actualizar",
                    "Estado de actualización",
                    "Propiedades de conexión…"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones/1",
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
              "descripcion": "La tabla products después de actualizar. Debajo de P1 Mouse, P2 Monitor y P3 Cable hay una fila nueva, P4 Stand, en la fila 5, seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "products",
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
                        "selected": false,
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
                        "selected": false,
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
                        "selected": false,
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
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": true,
                        "tabla": "fila",
                        "value": "P4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Stand"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "A5",
                "tabla": "A1:D5"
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
                  "valor": "importaciones.xlsx - Excel"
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
                  "valor": "P4"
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
                  "activa": "products",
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
                    "products",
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
              "descripcion": "El panel Consultas y conexiones. En la lista, resaltada, products tiene ahora 4 filas cargadas y tProducts sigue con 3.",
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
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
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
                  "diagrama": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "products · 4 filas cargadas.",
                    "tProducts · 3 filas cargadas."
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
                "value": "La figura muestra solo dos de tus consultas. products pasó de 3 a 4 filas. tProducts sigue con 3: su original es catalog.xlsx, y ese no lo has tocado."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Traer un producto nuevo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Importas la lista de un club, con 20 socios. El lunes, el club añade 3 socios, borra 1 y guarda el archivo. El martes escribes a mano un invitado debajo del último socio de tu tabla."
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
                    "value": "¿Cuántas filas de datos tiene tu tabla el martes, antes de actualizar?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Y después de pulsar Actualizar todo? ¿Dónde está el invitado?"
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
            "value": "Antes de seguir, deja products.csv como estaba: ábrelo, borra la fila 5, guárdalo y ciérralo. Pulsa Actualizar todo en importaciones.xlsx, y la tabla vuelve a tener tres productos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "actualizar-conexion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir un producto más dentro de la tabla importada. Parece guardado, pero no está en el original, y la próxima actualización lo borra. Añádelo en products.csv, o en una tabla tuya aparte."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Copiaste en un papel el menú que cuelga en la pared del comedor. Cuando lo cambian, tu papel no se entera. Vuelves a la pared, lo copias entero y tiras el papel viejo, con las líneas que hubieras añadido en él."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la pared, el plato del martes cambió a arroz, resaltado. En tu papel viejo el martes dice pollo. En el nuevo, copiado otra vez de la pared, dice arroz.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "plato",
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
                    "valor": "sopa"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "martes"
                  },
                  {
                    "resaltada": true,
                    "valor": "arroz"
                  }
                ]
              ],
              "nombre": "la pared, hoy"
            },
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "plato",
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
                    "valor": "sopa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "pollo"
                  }
                ]
              ],
              "nombre": "tu papel viejo"
            },
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "plato",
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
                    "valor": "sopa"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "martes"
                  },
                  {
                    "resaltada": true,
                    "valor": "arroz"
                  }
                ]
              ],
              "nombre": "tu papel nuevo"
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
                    "value": "Si importaste una carpeta, actualizar trae también los archivos nuevos que guardaste en ella."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Puedes pedir que se haga solo al abrir el libro. En el panel, haz clic derecho sobre la consulta, elige Propiedades (Properties) y marca Actualizar al abrir el archivo (Refresh data when opening the file)."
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
            "value": "A traer los cambios del archivo original sin volver a importarlo."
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
            "value": "Añaden un producto al archivo de precios. Tu tabla importada sigue con los de antes, y nada en ella te avisa."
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
            "value": "El original manda: lo que no está en él desaparece."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Guarda el original antes de actualizar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las fórmulas se ponen al día solas; las importaciones, cuando lo pides."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/actualizar-una-conexi%C3%B3n-de-datos-externa-en-excel-1524175f-777a-48fc-8fc7-c8514b984440",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres: P2, P3 y P4. Excel no se limita a añadir lo nuevo. Vuelve a leer el archivo entero, y P1 ya no está."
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
                    "value": "21: los 20 del principio más el invitado. Los cambios del club aún no han llegado."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "20 + 3 − 1 = 22. El invitado ha desaparecido, porque no está en el archivo del club."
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
      "Actualizar todo",
      "actualizar una conexión"
    ],
    "titulo": "Actualizar una conexión"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/bases-de-datos-y-odbc": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Te escriben: «La base se llama clinica, está en srv-salud y tu usuario es visitas». ¿Qué pones en Servidor y qué en Base de datos? ¿Dónde va visitas?"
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
                    "value": "Una "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "base de datos"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (database) es un conjunto organizado de tablas. La maneja una aplicación propia, que deja trabajar en ella a varias personas a la vez. SQL Server, de Microsoft, es una de esas aplicaciones."
                  }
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
                        "value": "servidor"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (server) es la computadora donde está. Tiene un nombre, y con él lo encuentran las demás."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las credenciales (credentials) demuestran que tienes permiso. Suelen ser un usuario y una contraseña."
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
            "value": "Excel pide el servidor y las credenciales, y después te deja elegir la tabla. La base de datos puedes escribirla al principio o elegirla luego."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que llega a tu hoja es una copia, con su conexión, igual que con un archivo. Quien reciba tu libro verá todo lo que trajiste."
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
                "value": "Este ejemplo se lee, no se practica: hace falta una base de datos de verdad y permiso para entrar. Imagina que la persona encargada te da estos datos:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "El servidor se llama tienda-srv, la base de datos comercio, el usuario lectura y la tabla products.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "dato",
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
                        "valor": "servidor"
                      },
                      {
                        "resaltada": false,
                        "valor": "tienda-srv"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "base de datos"
                      },
                      {
                        "resaltada": false,
                        "valor": "comercio"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "usuario"
                      },
                      {
                        "resaltada": false,
                        "valor": "lectura"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "tabla"
                      },
                      {
                        "resaltada": false,
                        "valor": "products"
                      }
                    ]
                  ],
                  "nombre": "datos para entrar"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La contraseña te la dan aparte. La tabla products tiene los mismos tres productos que ya conoces."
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
                        "value": "En la pestaña Datos, pulsas Obtener datos > Desde una base de datos (From Database) > Desde una base de datos de SQL Server (From SQL Server Database):"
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
              "descripcion": "La pestaña Datos elegida en la cinta y, debajo, el botón Obtener datos con la opción Desde una base de datos. En la lista, resaltada, está elegido Desde una base de datos de SQL Server.",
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
                  "valor": "Obtener datos ▾ Desde una base de datos ▸"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Desde una base de datos de SQL Server",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Desde una base de datos de SQL Server",
                    "Desde una base de datos de Microsoft Access"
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
                        "value": "Excel pregunta dónde está. Escribes el servidor y la base de datos, y pulsas Aceptar:"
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
                "id": "excel-conectar-base-de-datos",
                "nombre": "Excel · conectar con una base de datos",
                "plantilla": "\"titulo\" \"servidor\" \"base\" \"dsn\" \"usuario\" \"contrasena\" \"botones\""
              },
              "descripcion": "El cuadro Base de datos de SQL Server. En Servidor, resaltado, está escrito tienda-srv. En Base de datos (opcional), también resaltado, comercio. Abajo están los botones Aceptar y Cancelar.",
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
                  "valor": "Base de datos de SQL Server"
                },
                {
                  "activa": null,
                  "area": "servidor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Server",
                  "es": "Servidor",
                  "id": "servidor",
                  "prefijo": "Servidor:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tienda-srv"
                },
                {
                  "activa": null,
                  "area": "base",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Servidor",
                  "elegido": null,
                  "en": "Database (optional)",
                  "es": "Base de datos (opcional)",
                  "id": "base-de-datos",
                  "prefijo": "Base de datos (opcional):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "comercio"
                },
                {
                  "activa": null,
                  "area": "dsn",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el cuadro Desde ODBC",
                  "elegido": null,
                  "en": "Data source name (DSN)",
                  "es": "Nombre del origen de datos (DSN)",
                  "id": "dsn",
                  "prefijo": "Nombre del origen de datos (DSN):",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "usuario",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el cuadro que pide las credenciales",
                  "elegido": null,
                  "en": "User name",
                  "es": "Nombre de usuario",
                  "id": "usuario",
                  "prefijo": "Nombre de usuario:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "contrasena",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre de usuario",
                  "elegido": null,
                  "en": "Password",
                  "es": "Contraseña",
                  "id": "contrasena",
                  "prefijo": "Contraseña:",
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
                "value": "La base de datos es opcional. Si dejas ese campo vacío, después verás todas las que ese servidor te permite ver."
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
                        "value": "Excel pregunta quién eres. A la izquierda eliges la forma de entrar. Windows usa la cuenta con la que entras en la computadora, y es habitual en oficinas. Base de datos (Database) usa un usuario y una contraseña propios. Aquí es la segunda. Los escribes y pulsas Conectar (Connect):"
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
                "id": "excel-conectar-base-de-datos",
                "nombre": "Excel · conectar con una base de datos",
                "plantilla": "\"titulo\" \"servidor\" \"base\" \"dsn\" \"usuario\" \"contrasena\" \"botones\""
              },
              "descripcion": "El cuadro que pide las credenciales. En Nombre de usuario, resaltado, está escrito lectura. En Contraseña, también resaltada, solo se ven puntos. Abajo están los botones Conectar y Cancelar.",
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
                  "valor": "Base de datos de SQL Server"
                },
                {
                  "activa": null,
                  "area": "servidor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Server",
                  "es": "Servidor",
                  "id": "servidor",
                  "prefijo": "Servidor:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "base",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Servidor",
                  "elegido": null,
                  "en": "Database (optional)",
                  "es": "Base de datos (opcional)",
                  "id": "base-de-datos",
                  "prefijo": "Base de datos (opcional):",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "dsn",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el cuadro Desde ODBC",
                  "elegido": null,
                  "en": "Data source name (DSN)",
                  "es": "Nombre del origen de datos (DSN)",
                  "id": "dsn",
                  "prefijo": "Nombre del origen de datos (DSN):",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "usuario",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el cuadro que pide las credenciales",
                  "elegido": null,
                  "en": "User name",
                  "es": "Nombre de usuario",
                  "id": "usuario",
                  "prefijo": "Nombre de usuario:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "lectura"
                },
                {
                  "activa": null,
                  "area": "contrasena",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre de usuario",
                  "elegido": null,
                  "en": "Password",
                  "es": "Contraseña",
                  "id": "contrasena",
                  "prefijo": "Contraseña:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "••••••••"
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
                    "Conectar",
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
                        "value": "Se abre Navegador, como con un libro. Eliges products y pulsas Cargar."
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/bases-de-datos-y-odbc/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Una tabla nueva con 3 productos y 4 columnas, igual a la que importaste de products.csv. En el panel hay una consulta más, que mira a la base de datos comercio del servidor tienda-srv."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Traer una tabla de una tienda"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio guarda sus datos en la computadora srv-centro. Allí hay una base de datos llamada gimnasio, con las tablas socios, clases y pagos. clases tiene 25 filas y 6 columnas. Tu usuario es recepcion. Quieres el horario de clases."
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
                    "value": "¿Qué escribes en el primer cuadro y qué en el segundo?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué eliges en Navegador, y qué tamaño tendrá la tabla en tu hoja?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Por qué no te traes también socios y pagos, «por si acaso»?"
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
    "ensena": "importar-de-base-de-datos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Apuntar la contraseña en una celda del libro para no olvidarla. Quien reciba el libro podrá leerla. No hace falta: Excel recuerda la credencial de cada conexión que ya usaste y no vuelve a pedirla cada vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/bases-de-datos-y-odbc",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es como la sala de revistas de una biblioteca. Las revistas no se prestan: vas a la dirección, muestras tu carnet, pides una y te llevas una fotocopia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La dirección de la biblioteca corresponde al servidor, la sala a la base de datos, el carnet a las credenciales, la revista a una tabla y la fotocopia a la copia que queda en tu hoja.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "biblioteca",
                  "resaltada": false
                },
                {
                  "nombre": "en Excel",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "dirección"
                  },
                  {
                    "resaltada": false,
                    "valor": "servidor"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sala"
                  },
                  {
                    "resaltada": false,
                    "valor": "base de datos"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "carnet"
                  },
                  {
                    "resaltada": false,
                    "valor": "credenciales"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "revista"
                  },
                  {
                    "resaltada": false,
                    "valor": "tabla"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "fotocopia"
                  },
                  {
                    "resaltada": false,
                    "valor": "copia en tu hoja"
                  }
                ]
              ],
              "nombre": "qué es cada cosa"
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
            "value": "La lista de bases de datos cambia con la versión de Excel y con tu plan. Algunas necesitan además que se instale una pieza aparte, el controlador. Lo ves en la ficha siguiente."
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
            "value": "A reconocer qué te pide Excel para traer una tabla de una base de datos."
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
            "value": "En una tienda, tres cajas apuntan ventas a la vez. No sirve un archivo que se mandan unas a otras: siempre habría alguna copia atrasada. Las ventas se guardan en un solo sitio, y desde ahí puede leerlas Excel."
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
            "value": "Dónde, quién y qué: servidor, credenciales y tabla."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La base se queda en su sitio; tú te llevas una copia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pide solo la tabla que vas a usar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/importar-datos-de-or%C3%ADgenes-de-datos-power-query-be4330b3-5356-486c-a168-b68e9e616f5a",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/otros-libros-y-carpetas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Servidor, srv-salud: es la computadora. En Base de datos, clinica. El usuario, visitas, no va en ese cuadro, sino en el siguiente, el que pregunta quién eres."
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
                    "value": "En el primero, Servidor srv-centro y Base de datos gimnasio. En el segundo, el usuario recepcion y su contraseña."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "clases. Tendrá 25 filas de datos y 6 columnas, más la fila de encabezados."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Porque para el horario no hacen falta, y llevan datos personales: los vería cualquiera que reciba tu libro."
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
      "base de datos",
      "bases de datos",
      "servidor",
      "servidores"
    ],
    "titulo": "Importar de una base de datos"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/cambiar-origen": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el archivo nuevo, la columna price se llama precio. Cambias el origen y actualizas. ¿Funciona?"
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
            "value": "La conexión guarda la "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "ruta de acceso"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (file path) del archivo: la lista de carpetas que hay que abrir para llegar a él, y al final su nombre. En Windows se escribe con barras hacia atrás, como "
          },
          {
            "type": "inlineCode",
            "value": "c:\\users\\ana\\documents\\products.csv"
          },
          {
            "type": "text",
            "value": ". La carpeta de tus documentos puede salir con su nombre en inglés, documents. Si cambia cualquier parte, Excel no sabe adónde ir."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "Cambiar origen"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Change Source) corrige esa ruta. Se hace en el cuadro "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Configuración de origen de datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Data Source Settings). Todo lo demás se conserva: la tabla, los tipos que elegiste y las fórmulas que la usan. El archivo nuevo debe tener los mismos encabezados que el anterior."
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
                        "value": "En tu computadora, abre la carpeta donde está products.csv. Haz clic derecho en products.csv y elige Cambiar nombre (Rename). Que se llame products-2026.csv, y pulsa Entrar. Si tu computadora no muestra el .csv del final, escribe solo products-2026."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En importaciones.xlsx, pulsa Datos > Actualizar todo. Sale un aviso: Excel no encuentra el archivo products.csv. Ciérralo. La tabla conserva los tres productos que ya tenía."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Datos > Obtener datos > Configuración de origen de datos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Arriba, deja elegido Orígenes de datos del libro actual (Data sources in current workbook). En la lista, haz clic en la ruta que acaba en products.csv y pulsa Cambiar origen:"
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
                "id": "excel-origen-de-datos",
                "nombre": "Excel · Configuración de origen de datos",
                "plantilla": "\"titulo\" \"ambito\" \"origenes\" \"botones\""
              },
              "descripcion": "El cuadro Configuración de origen de datos, con la opción Orígenes de datos del libro actual marcada. La lista, resaltada, tiene la ruta de catalog.xlsx y la de products.csv, que está elegida. Abajo, resaltados, los botones, con Cambiar origen elegido.",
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
                  "valor": "Configuración de origen de datos"
                },
                {
                  "activa": null,
                  "area": "ambito",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Scope",
                  "es": "Ámbito",
                  "id": "ambito",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "◉ Orígenes de datos del libro actual",
                    "○ Permisos globales"
                  ]
                },
                {
                  "activa": null,
                  "area": "origenes",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": "c:\\users\\ana\\documents\\products.csv",
                  "en": "Data sources list",
                  "es": "Lista de orígenes",
                  "id": "origenes",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "c:\\users\\ana\\documents\\catalog.xlsx",
                    "c:\\users\\ana\\documents\\products.csv"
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
                  "elegido": "Cambiar origen…",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Cambiar origen…",
                    "Editar permisos…",
                    "Cerrar"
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
                "value": "La figura muestra solo dos rutas. En tu lista habrá una por cada archivo que importaste."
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
                        "value": "Se abre otro cuadro con la ruta vieja. Pulsa su botón para buscar (Examinar, Browse), elige products-2026.csv y acepta. Cierra después el primer cuadro."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa otra vez Actualizar todo."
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/cambiar-origen/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Ya no sale el aviso. La tabla products sigue en su hoja, con sus 3 productos y 4 columnas, y en Configuración de origen de datos su ruta acaba ahora en products-2026.csv."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La consulta aún se llama products. Ese nombre es tuyo, y no depende del archivo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Seguir a un archivo que cambió de nombre"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tu libro importa un archivo que está en esta ruta:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La ruta guardada es c:\\datos\\ventas\\enero.csv.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "ruta de acceso",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "c:\\datos\\ventas\\enero.csv"
                  }
                ]
              ],
              "nombre": "ruta guardada"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Alguien cambia el nombre de la carpeta ventas por ventas-2026."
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
                    "value": "¿Cuál es la ruta nueva del archivo?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El archivo se sigue llamando enero.csv. ¿Por qué falla la actualización?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué haces para arreglarlo?"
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
            "value": "Para terminar, devuelve a products-2026.csv su nombre, products.csv, y cambia el origen otra vez. Así lo practicas en sentido contrario."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "cambiar-origen-de-conexion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Borrar la tabla e importar el archivo otra vez. Pierdes los tipos que elegiste, y las fórmulas que leían la tabla borrada dan "
          },
          {
            "type": "inlineCode",
            "value": "#REF!"
          },
          {
            "type": "text",
            "value": ". Con Cambiar origen, si los encabezados son los mismos, todo sigue funcionando."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/cambiar-origen",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tu vecina cambia de número de teléfono. No borras su contacto con todas sus notas. Lo abres y corriges el número."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El contacto tiene un nombre, un número y una nota. Al corregirlo solo cambia el número, resaltado, de 555 0101 a 555 0199. La nota se conserva.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "número",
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
                    "valor": "vecina"
                  },
                  {
                    "resaltada": false,
                    "valor": "555 0101"
                  },
                  {
                    "resaltada": false,
                    "valor": "sin nueces"
                  }
                ]
              ],
              "nombre": "contacto de antes"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "número",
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
                    "valor": "vecina"
                  },
                  {
                    "resaltada": true,
                    "valor": "555 0199"
                  },
                  {
                    "resaltada": false,
                    "valor": "sin nueces"
                  }
                ]
              ],
              "nombre": "contacto corregido"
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
            "value": "En Mac, el botón del paso 4 se llama Cambiar ruta de acceso del archivo (Change File Path)."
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
            "value": "A arreglar una conexión cuando su archivo cambió de nombre o de carpeta."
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
            "value": "Pulsas Actualizar todo y Excel dice que no encuentra el archivo. Nadie lo borró: alguien le cambió el nombre. Tu libro sigue buscando el de antes."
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
            "value": "¿No encuentra el archivo? Corrige la ruta, no empieces de nuevo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mover una carpeta también cambia la ruta de lo que lleva dentro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-ES/Excel/manage-data-source-settings-and-permissions-power-query",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. Excel encuentra el archivo, pero uno de los pasos que guardó busca una columna llamada price, y ya no está. Da error, y la tabla se queda como estaba. Cambiar el origen corrige la dirección, no el contenido."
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
                    "value": "c:\\datos\\ventas-2026\\enero.csv"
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
                    "value": "La ruta incluye las carpetas, y una de ellas ha cambiado. Excel busca una carpeta llamada ventas que ya no existe."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Datos > Obtener datos > Configuración de origen de datos. Eliges la ruta vieja, pulsas Cambiar origen, buscas enero.csv en ventas-2026, aceptas, cierras y actualizas."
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
      "ruta de acceso",
      "Configuración de origen de datos",
      "Cambiar origen"
    ],
    "titulo": "Cambiar el origen de una conexión"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/codificacion-utf-8": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la vista previa de otro archivo lees «niÃ±o». ¿Qué palabra es? ¿Qué cambias antes de cargar?"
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
            "value": "Un archivo de texto también guarda números. Su "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "codificación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (encoding) es la tabla que dice qué letra es cada número."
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
                        "value": "UTF-8"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " tiene letras de casi todos los idiomas, y también los emojis. Es la que elegiste al guardar products.csv."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Muchos archivos antiguos de Windows usan otra. Excel la llama «1252: Europeo occidental (Windows)» (Western European)."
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
            "value": "Las cifras y las letras sin tilde, salvo la ñ, llevan un solo número, el mismo en las dos tablas. En UTF-8, las letras con tilde y la ñ llevan dos números. La tabla 1252 los lee como dos signos sueltos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La é se guarda en UTF-8 como 195 y 169, que con la tabla 1252 se leen Ã y ©. La ñ, 195 y 177, se lee Ã±. La ó, 195 y 179, se lee Ã³.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "letra",
                  "resaltada": false
                },
                {
                  "nombre": "en UTF-8",
                  "resaltada": false
                },
                {
                  "nombre": "leída con 1252",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "é"
                  },
                  {
                    "resaltada": false,
                    "valor": "195 169"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ã©"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ñ"
                  },
                  {
                    "resaltada": false,
                    "valor": "195 177"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ã±"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ó"
                  },
                  {
                    "resaltada": false,
                    "valor": "195 179"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ã³"
                  }
                ]
              ],
              "nombre": "una letra, dos lecturas"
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
                        "value": "Crea un libro en blanco y escribe esta lista desde A1:"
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
              "descripcion": "Una lista con los encabezados producto y cantidad y tres filas. Café 3, piña 2 y jamón 1.",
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
                        "valor": "café"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "piña"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "jamón"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      }
                    ]
                  ],
                  "nombre": "lista de compras"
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
                        "value": "Guárdalo en la misma carpeta que products.csv y con el mismo tipo, CSV UTF-8 (delimitado por comas). De nombre ponle compras. Después cierra ese libro."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En importaciones.xlsx, pulsa Datos > Desde texto/CSV, elige compras.csv y pulsa Importar. En Origen de archivo (File Origin) dice «65001: Unicode (UTF-8)» y la lista se lee bien. 65001 es el número que Windows da a UTF-8."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Ahora estropéala a propósito. Abre la lista de Origen de archivo y elige «1252: Europeo occidental (Windows)»:"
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
                "id": "excel-importar-texto",
                "nombre": "Excel · vista previa al importar",
                "plantilla": "\"titulo\" \"ejemplo\" \"origen\" \"delimitador\" \"deteccion\" \"vista\" \"botones\""
              },
              "descripcion": "La vista previa de compras.csv con el origen de archivo 1252, Europeo occidental (Windows), resaltado. Los productos se leen cafÃ©, piÃ±a y jamÃ³n. Las cantidades 3, 2 y 1 están bien.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "compras.csv"
                },
                {
                  "activa": null,
                  "area": "ejemplo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, en el cuadro Combinar archivos",
                  "elegido": null,
                  "en": "Sample File",
                  "es": "Archivo de ejemplo",
                  "id": "archivo-de-ejemplo",
                  "prefijo": "Archivo de ejemplo:",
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
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "File Origin",
                  "es": "Origen de archivo",
                  "id": "origen",
                  "prefijo": "Origen de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "1252: Europeo occidental (Windows)"
                },
                {
                  "activa": null,
                  "area": "delimitador",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Origen de archivo",
                  "elegido": null,
                  "en": "Delimiter",
                  "es": "Delimitador",
                  "id": "delimitador",
                  "prefijo": "Delimitador:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Coma"
                },
                {
                  "activa": null,
                  "area": "deteccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Delimitador",
                  "elegido": null,
                  "en": "Data Type Detection",
                  "es": "Detección del tipo de datos",
                  "id": "deteccion",
                  "prefijo": "Detección del tipo de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Basado en las primeras 200 filas"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "producto │ cantidad",
                    "cafÃ© │ 3",
                    "piÃ±a │ 2",
                    "jamÃ³n │ 1"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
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
                    "Cargar",
                    "Transformar datos",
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
                "value": "Delante de producto puede salir también ï»¿. Son tres números que Excel escribió al principio del archivo para avisar de que es UTF-8."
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
                        "value": "Vuelve a elegir «65001: Unicode (UTF-8)». Las palabras se arreglan solas. Pulsa Cargar."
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/codificacion-utf-8/1",
        "resultado": [
          {
            "datos": {
              "descripcion": "Con UTF-8, resaltado, se lee café, piña y jamón. Con 1252, el mismo archivo se lee cafÃ©, piÃ±a y jamÃ³n.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "con UTF-8",
                      "resaltada": true
                    },
                    {
                      "nombre": "con 1252",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "café"
                      },
                      {
                        "resaltada": false,
                        "valor": "cafÃ©"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "piña"
                      },
                      {
                        "resaltada": false,
                        "valor": "piÃ±a"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "jamón"
                      },
                      {
                        "resaltada": false,
                        "valor": "jamÃ³n"
                      }
                    ]
                  ],
                  "nombre": "el mismo archivo"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la hoja nueva están café, piña y jamón, con sus letras correctas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Leer un archivo con la tabla equivocada"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una vista previa lees tres productos: «melÃ³n», «arroz» y «caÃ±a»."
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
                    "value": "¿Qué dicen de verdad?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Por qué arroz se lee bien?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Cuántos números usa UTF-8 para guardar la palabra caña?"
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
    "ensena": "codificacion-de-texto",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Guardar con el tipo CSV (delimitado por comas), a secas, una lista con letras de otros idiomas, como 東. Ese tipo usa la tabla de Windows, y las letras que no están en ella se guardan como un signo de interrogación. Ya no hay forma de recuperarlas. Elige el tipo que dice UTF-8."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/codificacion-utf-8",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos amigos se escriben con números en lugar de letras. Funciona mientras los dos usen la misma tabla. Si uno lee el mensaje 1 2 3 con otra, sale otra palabra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos tablas que cambian números por letras. En la de quien escribe, 1, 2 y 3 son s, o y l, así que el mensaje dice sol. En la otra son p, a y n, y el mismo mensaje dice pan.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "letra",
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
                    "valor": "s"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "o"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "l"
                  }
                ]
              ],
              "nombre": "la tabla de quien escribe"
            },
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "letra",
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
                    "valor": "p"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "a"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "n"
                  }
                ]
              ],
              "nombre": "otra tabla"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con la primera tabla, 1 2 3 dice «sol». Con la otra dice «pan». El mensaje no ha cambiado."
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
            "value": "A arreglar las tildes y las eñes que llegan rotas al importar un archivo de texto."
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
            "value": "Importas una lista de compras y, en lugar de café, lees cafÃ©. El archivo está bien. Excel lo está leyendo con la tabla de letras equivocada."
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
            "value": "Una Ã que nadie escribió delata un UTF-8 mal leído."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se arregla en la vista previa, no letra por letra en la hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El archivo guarda números; las letras las pone quien lo lee."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/elegir-la-codificaci%C3%B3n-de-texto-al-abrir-y-guardar-archivos-60d59c21-88b5-4006-831c-d536d42fd861",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Es niño: Ã± son los dos números de la ñ leídos con la tabla 1252. En Origen de archivo eliges «65001: Unicode (UTF-8)»."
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
                    "value": "melón, arroz y caña. Ã³ es ó y Ã± es ñ."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Ninguna de sus letras lleva tilde ni es ñ, así que cada una lleva el mismo número en las dos tablas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cinco: uno para la c, uno para cada a y dos para la ñ. 1 + 1 + 2 + 1 = 5."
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
      "UTF-8",
      "codificación",
      "codificaciones"
    ],
    "titulo": "Codificación UTF-8"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Este archivo llega de un país donde los decimales llevan coma. ¿Qué delimitador eliges? ¿Qué pasaría con el precio del pan si eligieras la coma?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un archivo de tres líneas. La primera es producto;precio, la segunda pan;1,20 y la tercera leche;0,95.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "texto",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "producto;precio"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pan;1,20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "leche;0,95"
                  }
                ]
              ],
              "nombre": "precios.csv por dentro"
            }
          ]
        },
        "tipo": "datos"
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
                        "value": "archivo CSV"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (comma-separated values, valores separados por comas) es texto. Cada línea es una fila, y entre una columna y la siguiente hay un delimitador. La primera línea suele llevar los encabezados."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El delimitador suele ser la coma. Donde la coma separa los decimales, como en 1,20, suele ser el punto y coma."
                  }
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
                        "value": "archivo TSV"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (tab-separated values) usa como delimitador la tabulación, el hueco que deja la tecla de tabulación (Tab) al escribir un texto."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La extensión puede ser .csv, .tsv o .txt. Ninguna asegura qué delimitador hay dentro."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si un dato lleva dentro el delimitador, va entre comillas dobles. En "
                  },
                  {
                    "type": "inlineCode",
                    "value": "\"Lima, Centro\",3"
                  },
                  {
                    "type": "text",
                    "value": " hay dos columnas, no tres."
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
                "value": "Usa importaciones.xlsx y products.csv, los dos archivos de la ficha anterior."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si en el paso 2 Excel te propone Punto y coma, es que tu archivo lo usa. Entonces ve al revés: elige Coma en el paso 3 y Punto y coma en el paso 4. En la tabla del resultado, tus dos números salen cambiados."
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
                        "value": "En la pestaña Datos, pulsa Desde texto/CSV, elige products.csv y pulsa Importar. Hoy no vas a cargarlo, solo a mirar la vista previa."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Junto a Delimitador (Delimiter) dice Coma (Comma). Lo propuso Excel después de mirar el principio del archivo. Con él, cada línea se corta en cuatro columnas:"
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
                "id": "excel-importar-texto",
                "nombre": "Excel · vista previa al importar",
                "plantilla": "\"titulo\" \"ejemplo\" \"origen\" \"delimitador\" \"deteccion\" \"vista\" \"botones\""
              },
              "descripcion": "La vista previa con el delimitador Coma, resaltado. Cada línea queda cortada en cuatro columnas. Se ven los encabezados y los productos P1 y P2.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "products.csv"
                },
                {
                  "activa": null,
                  "area": "ejemplo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, en el cuadro Combinar archivos",
                  "elegido": null,
                  "en": "Sample File",
                  "es": "Archivo de ejemplo",
                  "id": "archivo-de-ejemplo",
                  "prefijo": "Archivo de ejemplo:",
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
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "File Origin",
                  "es": "Origen de archivo",
                  "id": "origen",
                  "prefijo": "Origen de archivo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "delimitador",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Origen de archivo",
                  "elegido": null,
                  "en": "Delimiter",
                  "es": "Delimitador",
                  "id": "delimitador",
                  "prefijo": "Delimitador:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Coma"
                },
                {
                  "activa": null,
                  "area": "deteccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Delimitador",
                  "elegido": null,
                  "en": "Data Type Detection",
                  "es": "Detección del tipo de datos",
                  "id": "deteccion",
                  "prefijo": "Detección del tipo de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Basado en las primeras 200 filas"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "product_id │ product_name │ category │ price",
                    "P1 │ Mouse │ Electronics │ 100",
                    "P2 │ Monitor │ Electronics │ 300"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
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
                    "Cargar",
                    "Transformar datos",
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
                        "value": "Abre esa lista y elige Punto y coma (Semicolon). En products.csv no hay ninguno, así que Excel no encuentra por dónde cortar:"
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
                "id": "excel-importar-texto",
                "nombre": "Excel · vista previa al importar",
                "plantilla": "\"titulo\" \"ejemplo\" \"origen\" \"delimitador\" \"deteccion\" \"vista\" \"botones\""
              },
              "descripcion": "La vista previa con el delimitador Punto y coma, resaltado. Cada línea del archivo queda entera, con sus comas, en una sola columna.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "products.csv"
                },
                {
                  "activa": null,
                  "area": "ejemplo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, en el cuadro Combinar archivos",
                  "elegido": null,
                  "en": "Sample File",
                  "es": "Archivo de ejemplo",
                  "id": "archivo-de-ejemplo",
                  "prefijo": "Archivo de ejemplo:",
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
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "File Origin",
                  "es": "Origen de archivo",
                  "id": "origen",
                  "prefijo": "Origen de archivo:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "delimitador",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Origen de archivo",
                  "elegido": null,
                  "en": "Delimiter",
                  "es": "Delimitador",
                  "id": "delimitador",
                  "prefijo": "Delimitador:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Punto y coma"
                },
                {
                  "activa": null,
                  "area": "deteccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Delimitador",
                  "elegido": null,
                  "en": "Data Type Detection",
                  "es": "Detección del tipo de datos",
                  "id": "deteccion",
                  "prefijo": "Detección del tipo de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Basado en las primeras 200 filas"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "product_id,product_name,category,price",
                    "P1,Mouse,Electronics,100",
                    "P2,Monitor,Electronics,300"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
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
                    "Cargar",
                    "Transformar datos",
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
                        "value": "Vuelve a elegir Coma. Reaparecen las cuatro columnas. Pulsa Cancelar (Cancel), porque products ya está importado."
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores/1",
        "resultado": [
          {
            "datos": {
              "descripcion": "Con la coma, resaltada, products.csv se corta en 4 columnas. Con el punto y coma queda en 1.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "delimitador elegido",
                      "resaltada": false
                    },
                    {
                      "nombre": "columnas",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "Coma"
                      },
                      {
                        "resaltada": true,
                        "valor": "4"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Punto y coma"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      }
                    ]
                  ],
                  "nombre": "products.csv"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El archivo es el mismo las dos veces. Solo cambia por dónde lo corta Excel."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Elegir el delimitador"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un archivo separado por comas tiene estas dos líneas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un archivo de dos líneas. La primera dice ciudad, barrio y, entre comillas, precio, en euros. La segunda dice Lima, Centro y, entre comillas, 1,50.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "texto",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ciudad,barrio,\"precio, en euros\""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Lima,Centro,\"1,50\""
                  }
                ]
              ],
              "nombre": "visitas.csv por dentro"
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
                    "value": "¿Cuántas columnas tiene y cómo se llama la última?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Alguien borra todas las comillas. ¿Cuántas columnas salen ahora y qué ha pasado con 1,50?"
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
    "ensena": "archivo-csv",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir a mano un dato con coma y olvidar las comillas. El producto es un cable de 2 metros y su precio, 50:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Sin comillas, la línea cable, 2 m,50 se corta en tres trozos. Con comillas alrededor de cable, 2 m, resaltada, se corta en dos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "línea del archivo",
                  "resaltada": false
                },
                {
                  "nombre": "trozos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "cable, 2 m,50"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "\"cable, 2 m\",50"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "la misma línea, dos formas"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin comillas sobra un trozo y el 50 ya no cae en la columna del precio."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dictas una lista por teléfono y dices también los signos: «nombre coma edad, línea nueva, Ana coma treinta y cuatro». Quien escucha sabe que cada coma cambia de columna y cada línea nueva cambia de fila. Un CSV es ese dictado, escrito."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El archivo tiene tres líneas de texto. Al cortar cada línea por la coma sale una tabla con las columnas nombre y edad y dos filas, Ana 34 y Luis 27.",
          "operacion": "cortar cada línea por la coma",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "texto",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "nombre,edad"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana,34"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis,27"
                  }
                ]
              ],
              "nombre": "el archivo por dentro"
            },
            {
              "columnas": [
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "edad",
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
                    "valor": "34"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "27"
                  }
                ]
              ],
              "nombre": "la tabla"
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
            "value": "A leer un archivo CSV por dentro y a decirle a Excel por dónde cortarlo en columnas."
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
            "value": "El banco, la tienda en línea y muchas aplicaciones te dejan descargar tus datos, y suelen darte un CSV. Si Excel lo corta por donde no es, todo cae en una sola columna y no puedes sumar nada."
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
            "value": "¿Todo en una sola columna? Prueba otro delimitador."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una coma entre comillas es una letra más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Fíate de la vista previa, no de la extensión."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/importar-o-exportar-archivos-de-texto-txt-o-csv-5250ac4c-663c-47ce-937b-339e391393ba",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El punto y coma: separa producto de precio en las tres líneas. Con la coma, la línea del pan se cortaría en "
          },
          {
            "type": "inlineCode",
            "value": "pan;1"
          },
          {
            "type": "text",
            "value": " y "
          },
          {
            "type": "inlineCode",
            "value": "20"
          },
          {
            "type": "text",
            "value": ", y el precio quedaría partido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira también el precio en la vista previa. Si dice 120, no lo cargues todavía: tu Excel espera un punto en los decimales, no una coma."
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
                    "value": "Tres: ciudad, barrio y «precio, en euros». La coma de dentro de las comillas no corta."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cuatro. La primera línea se corta en ciudad, barrio, precio y «en euros». La segunda, en Lima, Centro, 1 y 50: el precio 1,50 ha quedado partido en dos columnas."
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
      "CSV",
      "TSV"
    ],
    "titulo": "Archivos CSV y delimitadores"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/definicion": {
    "anticipa": [
      "archivo-csv",
      "codificacion-de-texto"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que en la tabla importada cambias el precio de Mouse de 100 a 90. ¿Qué precio queda en products.csv?"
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
                    "children": [
                      {
                        "type": "text",
                        "value": "Importar"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " es traer a tu libro datos que están fuera de él. El original no cambia."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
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
                        "value": "conexión"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (connection) es la información que Excel guarda para volver a ese original: dónde está y cómo leerlo."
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
            "value": "Los botones del grupo Obtener y transformar datos (Get & Transform Data), en la pestaña Datos (Data), importan y guardan la conexión a la vez. Al pegar no se guarda ninguna."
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
                "value": "Vas a importar un CSV, un tipo de archivo que guarda una tabla como texto. La ficha siguiente lo mira por dentro. Primero lo preparas tú, como si te lo hubieran mandado:"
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
                        "value": "En ventas.xlsx, en la hoja de productos (Products), selecciona A1:D4 y cópialo con Ctrl+C. Crea un libro en blanco (Archivo > Nuevo > Libro en blanco), haz clic en A1 y pega con Ctrl+V."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En ese libro nuevo, haz clic en Archivo y en Guardar como (Save As). Pulsa después el botón para buscar una carpeta (Examinar, Browse)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el cuadro que se abre, elige Documentos (Documents) a la izquierda. Es una carpeta: un lugar de la computadora, con nombre, donde se guardan archivos juntos. Escribe el nombre products y elige el tipo CSV UTF-8 (delimitado por comas). Pulsa Guardar (Save):"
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
              "descripcion": "El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo es products y el tipo es CSV UTF-8 (delimitado por comas), los tres resaltados. Abajo están los botones Guardar y Cancelar.",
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
                  "resaltada": true,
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
                  "valor": "products"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "CSV UTF-8 (delimitado por comas)"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Cierra ese libro. Si Excel pregunta si quieres guardar los cambios, pulsa No guardar (Don't Save): products.csv ya está en Documentos."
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
            "datos": [
              {
                "type": "text",
                "value": "Ahora lo importas:"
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
                        "value": "Crea otro libro en blanco y guárdalo en Documentos como importaciones.xlsx. Lo usarás en las fichas siguientes."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Datos de la cinta, pulsa Desde texto/CSV (From Text/CSV). En Documentos, haz clic en products.csv y pulsa Importar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Excel muestra una vista previa. Comprueba que hay cuatro columnas y tres productos, y pulsa Cargar (Load):"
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
                "id": "excel-importar-texto",
                "nombre": "Excel · vista previa al importar",
                "plantilla": "\"titulo\" \"ejemplo\" \"origen\" \"delimitador\" \"deteccion\" \"vista\" \"botones\""
              },
              "descripcion": "La vista previa de products.csv. El origen de archivo es 65001, Unicode (UTF-8), y el delimitador es la coma. En los datos, resaltados, se ven los encabezados product_id, product_name, category y price, y los tres productos. Abajo están los botones Cargar, Transformar datos y Cancelar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "products.csv"
                },
                {
                  "activa": null,
                  "area": "ejemplo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, en el cuadro Combinar archivos",
                  "elegido": null,
                  "en": "Sample File",
                  "es": "Archivo de ejemplo",
                  "id": "archivo-de-ejemplo",
                  "prefijo": "Archivo de ejemplo:",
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
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "File Origin",
                  "es": "Origen de archivo",
                  "id": "origen",
                  "prefijo": "Origen de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "65001: Unicode (UTF-8)"
                },
                {
                  "activa": null,
                  "area": "delimitador",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Origen de archivo",
                  "elegido": null,
                  "en": "Delimiter",
                  "es": "Delimitador",
                  "id": "delimitador",
                  "prefijo": "Delimitador:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Coma"
                },
                {
                  "activa": null,
                  "area": "deteccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Delimitador",
                  "elegido": null,
                  "en": "Data Type Detection",
                  "es": "Detección del tipo de datos",
                  "id": "deteccion",
                  "prefijo": "Detección del tipo de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Basado en las primeras 200 filas"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "product_id │ product_name │ category │ price",
                    "P1 │ Mouse │ Electronics │ 100",
                    "P2 │ Monitor │ Electronics │ 300",
                    "P3 │ Cable │ Accessories │ 50"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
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
                    "Cargar",
                    "Transformar datos",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/importacion-y-conexiones/definicion/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "En una hoja nueva aparece una tabla con 3 productos y 4 columnas. Aquí se ven las dos primeras; a la derecha siguen category y price:"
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
              "descripcion": "El libro importaciones.xlsx con una hoja nueva llamada products. La tabla importada empieza en A1. Se ven las columnas product_id y product_name, con los productos P1 Mouse, P2 Monitor y P3 Cable.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "products",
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
                        "selected": false,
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
                        "selected": false,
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
                "selection": "A2",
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
                  "valor": "importaciones.xlsx - Excel"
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
                  "valor": "A2"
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
                  "activa": "products",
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
                    "products",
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
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "A la derecha se abre el panel Consultas y conexiones (Queries & Connections):"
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
              "descripcion": "El panel Consultas y conexiones, con la pestaña Consultas elegida. En la lista, resaltada, está products, con 3 filas cargadas.",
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
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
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
                  "diagrama": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "products · 3 filas cargadas."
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
                "value": "Ahí está lo que Excel anotó. Lo guarda como una consulta (query), que es la lista de pasos para traer los datos. El primer paso dice de qué archivo salen: esa es la conexión. La consulta lleva el nombre del archivo, y las 3 filas son los productos, sin contar los encabezados."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda importaciones.xlsx (Archivo > Guardar). Haz lo mismo cada vez que cargues algo en las fichas siguientes."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Importar un archivo CSV"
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
                    "value": "¿Pegar o importar? Primero, la lista de invitados de una fiesta que ya pasó, para hacer una sola cuenta. Después, la lista de clientes que la oficina corrige cada lunes en el mismo archivo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un CSV tiene 31 líneas de texto, y la primera lleva los encabezados. ¿Cuántas filas cargadas dirá el panel?"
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
            "value": "No borres products.csv ni importaciones.xlsx: los usarás en las próximas fichas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "importacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hacer doble clic en products.csv y creer que lo has importado. Se ve casi igual, pero has abierto el propio archivo. No hay conexión, y si cambias algo y guardas, cambias el original."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Copias a mano una receta en tu cuaderno. Si además anotas al lado el título del libro y la página, siempre podrás volver a mirarla. Pegar es copiar la receta. Importar es copiarla y anotar de dónde salió."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Al importar products.csv aparece una tabla en tu libro. Además, Excel anota que salió de products.csv. Esa nota es la conexión.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "products.csv"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "products.csv",
                  "hasta": "Una tabla en tu libro",
                  "rotulo": "importar"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Una tabla en tu libro"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Una tabla en tu libro",
                  "hasta": "Conexión: «salió de products.csv»",
                  "rotulo": "Excel lo anota"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Conexión: «salió de products.csv»"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "products.csv → Una tabla en tu libro: importar",
            "Una tabla en tu libro → Conexión: «salió de products.csv»: Excel lo anota"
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
                    "value": "El nombre del botón varía un poco con la versión: Desde texto/CSV, De texto/CSV. En Mac está en Datos > Obtener datos (Power Query) (Get Data)."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En Excel para la web, importar solo está en algunos planes de pago. Si no te aparece, puedes seguir el grupo con las figuras."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si tu Excel usa la coma para los decimales, él mismo pone punto y coma entre las columnas al guardar products.csv. No tienes que hacer nada: al importarlo lo reconoce."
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
            "value": "A traer a Excel los datos de otro archivo y a reconocer la conexión que queda guardada."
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
            "value": "Cada semana te mandan un archivo con los precios. La primera vez lo copias y lo pegas en tu libro. Un mes después, nada en la hoja dice de qué archivo salieron esos precios ni si son los últimos."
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
            "value": "Lo pegado no sabe de dónde vino; lo importado, sí."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Tu copia y el archivo viven por separado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber qué trajo un libro de fuera, abre Consultas y conexiones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/create-edit-and-manage-connections-to-external-data?rs=es-es&ui=es-es",
    "requiere": [
      "analisis-de-datos/excel/tablas-de-excel/definicion",
      "analisis-de-datos/excel/libro-hojas-y-celdas/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sigue en 100. Importar trajo una copia. Lo que escribes en tu libro no viaja de vuelta al archivo."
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
                    "value": "La lista de la fiesta se puede pegar: no va a cambiar y la usas una vez. La de clientes conviene importarla: cambia cada lunes y la conexión sabe a qué archivo volver."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "30, porque la línea de encabezados no cuenta como fila de datos: 31 − 1 = 30."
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
      "importación",
      "conexión",
      "Cargar",
      "Obtener datos"
    ],
    "titulo": "Importación y conexiones"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos": {
    "anticipa": [
      "pasos-aplicados"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que en el editor eliges Texto también para amount. ¿Qué daría después "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B3)"
          },
          {
            "type": "text",
            "value": " en la hoja codes?"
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
            "value": "Un CSV no dice de qué tipo es cada columna. Al importarlo, Excel mira las 200 primeras filas y elige uno: número entero, número decimal, fecha o texto. Eso es la "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "detección del tipo de datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (data type detection)."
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
                    "value": "Antes de cargar puedes elegir tú otro tipo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Si más abajo de la fila 200 hay un dato que no encaja en el tipo elegido, da error y su celda llega vacía. El panel lo avisa junto a las filas cargadas, con el número de errores."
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
            "value": "El tipo se cambia en el Editor de Power Query (Power Query Editor). Power Query es la parte de Excel que importa y prepara datos. Su editor es la ventana que abre el botón Transformar datos (Transform Data). Cada encabezado lleva a su izquierda un icono con su tipo: 123 es número entero y ABC es texto."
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
                        "value": "Crea un libro en blanco y escribe esta lista desde A1. Delante de cada código escribe un apóstrofo, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "'00123"
                      },
                      {
                        "type": "text",
                        "value": ". Así Excel lo guarda como texto. El apóstrofo no se ve en la celda ni pasa al archivo."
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
              "descripcion": "Una lista con los encabezados code (código) y amount (importe) y dos filas. 00123 con 200 y 00045 con 80.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "code",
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
                        "valor": "00123"
                      },
                      {
                        "resaltada": false,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "00045"
                      },
                      {
                        "resaltada": false,
                        "valor": "80"
                      }
                    ]
                  ],
                  "nombre": "lista de códigos"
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
                        "value": "Guárdalo en la misma carpeta que products.csv, con el tipo CSV UTF-8 (delimitado por comas) y el nombre codes. Después cierra ese libro."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En importaciones.xlsx, pulsa Datos > Desde texto/CSV, elige codes.csv y pulsa Importar. En la vista previa, code (código) ya ha perdido los ceros:"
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
                "id": "excel-importar-texto",
                "nombre": "Excel · vista previa al importar",
                "plantilla": "\"titulo\" \"ejemplo\" \"origen\" \"delimitador\" \"deteccion\" \"vista\" \"botones\""
              },
              "descripcion": "La vista previa de codes.csv. La detección del tipo de datos, resaltada, se basa en las primeras 200 filas. En la columna code se lee 123 y 45, sin los ceros.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "codes.csv"
                },
                {
                  "activa": null,
                  "area": "ejemplo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, en el cuadro Combinar archivos",
                  "elegido": null,
                  "en": "Sample File",
                  "es": "Archivo de ejemplo",
                  "id": "archivo-de-ejemplo",
                  "prefijo": "Archivo de ejemplo:",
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
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "File Origin",
                  "es": "Origen de archivo",
                  "id": "origen",
                  "prefijo": "Origen de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "65001: Unicode (UTF-8)"
                },
                {
                  "activa": null,
                  "area": "delimitador",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Origen de archivo",
                  "elegido": null,
                  "en": "Delimiter",
                  "es": "Delimitador",
                  "id": "delimitador",
                  "prefijo": "Delimitador:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Coma"
                },
                {
                  "activa": null,
                  "area": "deteccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Delimitador",
                  "elegido": null,
                  "en": "Data Type Detection",
                  "es": "Detección del tipo de datos",
                  "id": "deteccion",
                  "prefijo": "Detección del tipo de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Basado en las primeras 200 filas"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "code │ amount",
                    "123 │ 200",
                    "45 │ 80"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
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
                    "Cargar",
                    "Transformar datos",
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
                        "value": "No pulses Cargar. Pulsa Transformar datos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el editor, haz clic en el icono 123 que hay a la izquierda de code y elige Texto (Text):"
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
              "descripcion": "El Editor de Power Query, con la pestaña Inicio elegida y su botón Cerrar y cargar. Las dos columnas, code y amount, llevan el icono 123, de número entero. Está abierto el menú de tipos de code, resaltado, con ABC Texto elegido. A la derecha, la lista de pasos tiene Origen, Encabezados promovidos y Tipo cambiado.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": true,
                    "nombre": "code",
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
                      "valor": "123"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "45"
                    },
                    {
                      "valor": "80"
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
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Editor de Power Query"
                },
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
                  "valor": "Cerrar y cargar"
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
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "consultas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la ventana",
                  "elegido": null,
                  "en": "Queries pane",
                  "es": "Panel de consultas",
                  "id": "consultas",
                  "prefijo": "Consultas",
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
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "formula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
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
                  "donde": "junto a la columna, al pulsar su icono o hacer clic derecho en su nombre",
                  "elegido": "ABC Texto",
                  "en": "Column menu",
                  "es": "Menú de la columna",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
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
                  "diagrama": false,
                  "donde": "a la derecha de la ventana, en Configuración de la consulta",
                  "elegido": null,
                  "en": "Query name",
                  "es": "Nombre de la consulta",
                  "id": "nombre",
                  "prefijo": "Nombre:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "pasos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la ventana, debajo del nombre",
                  "elegido": null,
                  "en": "Applied Steps",
                  "es": "Pasos aplicados",
                  "id": "pasos",
                  "prefijo": "Pasos aplicados",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Origen",
                    "Encabezados promovidos",
                    "Tipo cambiado"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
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
                "value": "A la derecha están los pasos que Excel ya había dado. Encabezados promovidos (Promoted Headers) tomó la primera línea como encabezados. Tipo cambiado (Changed Type) convirtió code en número."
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
                        "value": "Se abre un cuadro que pregunta si quieres reemplazar ese último paso. Pulsa el botón de reemplazar (Replace current). Vuelven a verse 00123 y 00045."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos/1",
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
              "descripcion": "El libro importaciones.xlsx con la hoja codes. La tabla importada tiene los encabezados code y amount. Los códigos son 00123 y 00045, con sus ceros, y los importes 200 y 80.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "codes",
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
                        "value": "code"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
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
                        "selected": true,
                        "tabla": "banda",
                        "value": "00123"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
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
                        "ref": "A3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "00045"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "80"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "A2",
                "tabla": "A1:B3"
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
                  "valor": "importaciones.xlsx - Excel"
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
                  "valor": "A2"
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
                  "valor": "00123"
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
                  "activa": "codes",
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
                    "codes",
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
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los códigos llegan como texto, con sus ceros. Los importes siguen siendo números y se pueden sumar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Conservar los ceros de un código"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Importas 500 pedidos sin cambiar nada. En la columna código, las 349 primeras filas llevan solo cifras, como 1200. La fila 350 lleva B-12."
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
                    "value": "¿Qué tipo elige Excel para esa columna? ¿Por qué no se entera de B-12?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué verás en la hoja en lugar de B-12?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Cómo lo evitas?"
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
    "ensena": "deteccion-de-tipo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cargar con 123 y poner después el formato Texto a la columna en la hoja. Sigue diciendo 123: los ceros se perdieron antes de llegar. Hay que volver a importar y elegir el tipo en el editor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/deteccion-de-tipos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alguien ordena tus papeles mirándolos por encima. Todo lo que solo lleva cifras va al cajón de los números, y en ese cajón se borran los ceros de delante, porque 00123 y 123 valen lo mismo. Un código debía ir al cajón de los textos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En el archivo están los códigos 00123 y 00045. Leídos como número quedan 123 y 45. Leídos como texto, resaltados, conservan los ceros.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "00123"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "00045"
                  }
                ]
              ],
              "nombre": "en el archivo"
            },
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "123"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "45"
                  }
                ]
              ],
              "nombre": "como número"
            },
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "00123"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "00045"
                  }
                ]
              ],
              "nombre": "como texto"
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
            "value": "En la vista previa, la lista Detección del tipo de datos tiene otras dos opciones. Basado en todo el conjunto de datos (Based on entire dataset) mira todas las filas, y tarda más si son muchas. No detectar tipos de datos (Do not detect data types) lo deja todo como texto, también los importes, y los encabezados pueden llegar como una fila más."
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
            "value": "A impedir que un código como 00123 pierda sus ceros al importarlo."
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
            "value": "En el archivo hay un código postal, 00123. En tu hoja aparece 123, y ese código no existe. Nadie lo cambió a mano: al importar, Excel vio cifras y lo trató como un número."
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
            "value": "¿Vas a hacer cuentas con él? Número. ¿Solo lo identifica? Texto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un cero perdido no vuelve con un formato."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel propone el tipo; tú lo revisas antes de cargar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/add-or-change-data-types-power-query",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores",
      "analisis-de-datos/excel/nulos-tipos-y-errores/isnumber-istext-e-islogical"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Daría 0. SUM pasa por alto los textos del rango, y ahora 200 y 80 lo serían. Texto es para lo que no vas a sumar."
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
                    "value": "Número entero. Solo mira las 200 primeras filas, y B-12 está en la 350."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una celda vacía. B-12 no se puede convertir en número, así que da error."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En la vista previa pulsas Transformar datos, cambias el tipo de código a Texto y reemplazas el paso que había. Es un código: no se suma, y como texto caben tanto 1200 como B-12."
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
      "detección del tipo de datos"
    ],
    "titulo": "Detección del tipo de datos"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/importar-una-carpeta": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que en la carpeta hubiera también un marzo.csv, con los mismos encabezados y tres productos. ¿Cuántas filas tendría la tabla? ¿Qué diría Source.Name en las de marzo?"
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
                "value": "Importar una carpeta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " lee todos los archivos que hay en ella y pone sus filas en una tabla, unas debajo de otras."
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
                    "value": "Excel aprende la forma con uno, el archivo de ejemplo (sample file), y repite lo mismo con los demás."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Junta las columnas por el nombre del encabezado. El orden no importa, pero los nombres deben ser iguales en todos los archivos. Si uno lleva otro encabezado, sus datos no llegan a la columna."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Añade una columna, Source.Name (nombre del origen), con el archivo del que salió cada fila. En tu Excel, ese encabezado puede salir en español."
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
                "value": "Este ejemplo necesita Excel para Windows. En Mac y en la web no se puede importar una carpeta de tu computadora; si usas uno de los dos, síguelo con las figuras."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vas a guardar estos dos archivos, cada uno hecho en su propio libro en blanco desde A1:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Dos listas con los encabezados producto y kilos. En enero, café 12 y té 8. En febrero, café 15 y té 5.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "producto",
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
                        "valor": "café"
                      },
                      {
                        "resaltada": false,
                        "valor": "12"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "té"
                      },
                      {
                        "resaltada": false,
                        "valor": "8"
                      }
                    ]
                  ],
                  "nombre": "enero"
                },
                {
                  "columnas": [
                    {
                      "nombre": "producto",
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
                        "valor": "café"
                      },
                      {
                        "resaltada": false,
                        "valor": "15"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "té"
                      },
                      {
                        "resaltada": false,
                        "valor": "5"
                      }
                    ]
                  ],
                  "nombre": "febrero"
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
                        "value": "Escribe la lista de enero y abre el cuadro Guardar como, igual que con products.csv. En Documentos, pulsa Nueva carpeta (New folder), escribe ventas-por-mes, pulsa Entrar y abre esa carpeta con doble clic."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Guarda dentro con el nombre enero y el tipo CSV UTF-8 (delimitado por comas):"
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
              "descripcion": "El cuadro Guardar como. La carpeta, resaltada, es ventas-por-mes, dentro de Documentos. Debajo está el botón Nueva carpeta, también resaltado. El nombre de archivo es enero y el tipo CSV UTF-8 (delimitado por comas).",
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Documentos › ventas-por-mes"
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
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Nueva carpeta"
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "enero"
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
                  "valor": "CSV UTF-8 (delimitado por comas)"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Cierra ese libro y haz lo mismo con la lista de febrero, en la misma carpeta y con el nombre febrero."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En importaciones.xlsx, pulsa Datos > Obtener datos > Desde un archivo > Desde una carpeta (From Folder). Elige ventas-por-mes y ábrela."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Excel muestra la lista de archivos que ha encontrado. Comprueba que son dos. Abre el botón Combinar (Combine) y elige Combinar y cargar (Combine & Load)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el cuadro Combinar archivos (Combine Files) se ve el archivo de ejemplo. El primero es febrero.csv o enero.csv, según cómo los ordene tu computadora; da igual, porque tienen la misma forma. Pulsa Aceptar (OK):"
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
                "id": "excel-importar-texto",
                "nombre": "Excel · vista previa al importar",
                "plantilla": "\"titulo\" \"ejemplo\" \"origen\" \"delimitador\" \"deteccion\" \"vista\" \"botones\""
              },
              "descripcion": "El cuadro Combinar archivos. El archivo de ejemplo, resaltado, es el primer archivo. Debajo están el origen de archivo UTF-8, el delimitador Coma y la vista previa, resaltada, con producto y kilos, café 12 y té 8.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Combinar archivos"
                },
                {
                  "activa": null,
                  "area": "ejemplo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba, en el cuadro Combinar archivos",
                  "elegido": null,
                  "en": "Sample File",
                  "es": "Archivo de ejemplo",
                  "id": "archivo-de-ejemplo",
                  "prefijo": "Archivo de ejemplo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Primer archivo"
                },
                {
                  "activa": null,
                  "area": "origen",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "encima de los datos",
                  "elegido": null,
                  "en": "File Origin",
                  "es": "Origen de archivo",
                  "id": "origen",
                  "prefijo": "Origen de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "65001: Unicode (UTF-8)"
                },
                {
                  "activa": null,
                  "area": "delimitador",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Origen de archivo",
                  "elegido": null,
                  "en": "Delimiter",
                  "es": "Delimitador",
                  "id": "delimitador",
                  "prefijo": "Delimitador:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Coma"
                },
                {
                  "activa": null,
                  "area": "deteccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a Delimitador",
                  "elegido": null,
                  "en": "Data Type Detection",
                  "es": "Detección del tipo de datos",
                  "id": "deteccion",
                  "prefijo": "Detección del tipo de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Basado en las primeras 200 filas"
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data preview",
                  "es": "Vista previa de los datos",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "producto │ kilos",
                    "café │ 12",
                    "té │ 8"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/importar-una-carpeta/1",
        "resultado": [
          {
            "datos": {
              "descripcion": "Una sola tabla con cuatro filas. Las dos primeras, café 12 y té 8, vienen de enero.csv. Las otras dos, café 15 y té 5, de febrero.csv. La columna Source.Name, resaltada, lo dice.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "Source.Name",
                      "resaltada": true
                    },
                    {
                      "nombre": "producto",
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
                        "resaltada": true,
                        "valor": "enero.csv"
                      },
                      {
                        "resaltada": false,
                        "valor": "café"
                      },
                      {
                        "resaltada": false,
                        "valor": "12"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "enero.csv"
                      },
                      {
                        "resaltada": false,
                        "valor": "té"
                      },
                      {
                        "resaltada": false,
                        "valor": "8"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "febrero.csv"
                      },
                      {
                        "resaltada": false,
                        "valor": "café"
                      },
                      {
                        "resaltada": false,
                        "valor": "15"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "febrero.csv"
                      },
                      {
                        "resaltada": false,
                        "valor": "té"
                      },
                      {
                        "resaltada": false,
                        "valor": "5"
                      }
                    ]
                  ],
                  "nombre": "ventas-por-mes"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Son 2 + 2 = 4 filas y 2 + 1 = 3 columnas. Los meses pueden salir en otro orden. En el panel aparecen también unas consultas de ayuda que Excel usa para leer cada archivo. No las borres."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Juntar dos meses"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una carpeta tiene 12 archivos, uno por mes. Todos llevan los encabezados tienda, producto, precio y unidades, y 30 filas de datos."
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
                    "value": "¿Cuántas filas y cuántas columnas tendrá la tabla?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En junio.csv alguien escribió piezas en lugar de unidades. ¿Qué problema tendrás y qué haces antes de importar?"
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
    "ensena": "importar-carpeta",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Guardar en esa carpeta cualquier otra cosa, como una lista de precios o una foto. Excel intenta leer todos los archivos, también los de las carpetas que haya dentro, y el que tiene otra forma da error o llena la tabla de filas que no son ventas. Deja la carpeta solo para archivos iguales."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/importar-una-carpeta",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes un sobre de recibos por cada día. Los vacías todos en una sola pila y, para no perder el rastro, escribes en cada recibo de qué sobre salió."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El sobre del lunes tiene un recibo y el del martes dos. La pila los reúne en tres filas y añade, resaltada, una columna con el sobre del que salió cada uno.",
          "operacion": "poner unas filas debajo de otras",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "unidades",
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
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "sobre lunes"
            },
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "unidades",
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
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "sal"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "sobre martes"
            },
            {
              "columnas": [
                {
                  "nombre": "sobre",
                  "resaltada": true
                },
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "unidades",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "pan"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "pan"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "sal"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "la pila"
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
            "value": "A juntar en una sola tabla todos los archivos de una carpeta."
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
            "value": "Cada mes guardas un archivo de ventas. A final de año tienes doce. Importarlos uno a uno te da doce tablas sueltas, y para sumar el año las necesitas en una."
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
            "value": "Mismos encabezados, misma pila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de fiarte del total, cuenta: archivos por filas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Un dato raro? Mira de qué archivo vino y corrígelo allí."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/import-data-from-a-folder-with-multiple-files-power-query",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "4 + 3 = 7 filas. En las tres de marzo diría marzo.csv."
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
                    "value": "12 × 30 = 360 filas. Las 4 columnas de los archivos más Source.Name dan 5."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Excel busca en cada archivo un encabezado que se llame unidades, y en junio.csv no está. Esos 30 datos no llegarían a su columna. Abres junio.csv, escribes unidades en lugar de piezas y lo guardas."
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
      "importar una carpeta",
      "Combinar archivos"
    ],
    "titulo": "Importar una carpeta"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/odbc": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Abres el mismo libro en otra computadora. Al ir a Desde ODBC, tienda no sale en la lista. ¿Ha desaparecido la base de datos?"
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
                    "children": [
                      {
                        "type": "text",
                        "value": "ODBC"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Open Database Connectivity, conectividad abierta de bases de datos) es una forma común de pedir datos, la misma para cualquier base de datos."
                  }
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
                        "value": "controlador ODBC"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (ODBC driver) es el traductor. Se instala en tu computadora y entiende una clase de base de datos. Suele darlo la empresa que la hace."
                  }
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
                        "value": "DSN"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (data source name, nombre del origen de datos) es un nombre guardado en tu computadora. Reúne qué controlador usar y adónde ir: el servidor y la base de datos."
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
            "value": "Un DSN funciona como un contacto del celular. Tocas el nombre y no marcas el número."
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
                "value": "Este ejemplo también se lee, no se practica. Imagina que la persona encargada ya instaló el controlador en tu computadora y guardó un DSN llamado tienda. Dentro de él van el servidor y la base de datos."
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
                        "value": "En la pestaña Datos, pulsas Obtener datos > Desde otros orígenes (From Other Sources) > Desde ODBC (From ODBC):"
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
              "descripcion": "La pestaña Datos elegida en la cinta y, debajo, el botón Obtener datos con la opción Desde otros orígenes. En la lista, resaltada, está elegido Desde ODBC.",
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
                  "valor": "Obtener datos ▾ Desde otros orígenes ▸"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Desde ODBC",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Desde la web",
                    "Desde ODBC",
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
                        "value": "En Nombre del origen de datos (DSN) abres la lista, eliges tienda y pulsas Aceptar:"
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
                "id": "excel-conectar-base-de-datos",
                "nombre": "Excel · conectar con una base de datos",
                "plantilla": "\"titulo\" \"servidor\" \"base\" \"dsn\" \"usuario\" \"contrasena\" \"botones\""
              },
              "descripcion": "El cuadro Desde ODBC. En Nombre del origen de datos (DSN), resaltado, está elegido tienda. Abajo están los botones Aceptar y Cancelar.",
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
                  "valor": "Desde ODBC"
                },
                {
                  "activa": null,
                  "area": "servidor",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Server",
                  "es": "Servidor",
                  "id": "servidor",
                  "prefijo": "Servidor:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "base",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Servidor",
                  "elegido": null,
                  "en": "Database (optional)",
                  "es": "Base de datos (opcional)",
                  "id": "base-de-datos",
                  "prefijo": "Base de datos (opcional):",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "dsn",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el cuadro Desde ODBC",
                  "elegido": null,
                  "en": "Data source name (DSN)",
                  "es": "Nombre del origen de datos (DSN)",
                  "id": "dsn",
                  "prefijo": "Nombre del origen de datos (DSN):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tienda"
                },
                {
                  "activa": null,
                  "area": "usuario",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el cuadro que pide las credenciales",
                  "elegido": null,
                  "en": "User name",
                  "es": "Nombre de usuario",
                  "id": "usuario",
                  "prefijo": "Nombre de usuario:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "contrasena",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Nombre de usuario",
                  "elegido": null,
                  "en": "Password",
                  "es": "Contraseña",
                  "id": "contrasena",
                  "prefijo": "Contraseña:",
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
                        "value": "Excel pregunta quién eres. Como con SQL Server, eliges Base de datos a la izquierda, escribes tu usuario y tu contraseña, y aceptas (Conectar)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Se abre Navegador. Eliges la tabla products y pulsas Cargar."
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/odbc/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Una tabla con 3 productos y 4 columnas, como las otras veces. Cambia lo que tuviste que escribir:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Con el botón de SQL Server escribes el servidor, la base de datos y el usuario. Con ODBC eliges el DSN y escribes el usuario; el servidor y la base de datos ya van dentro del DSN.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "dato",
                      "resaltada": false
                    },
                    {
                      "nombre": "SQL Server",
                      "resaltada": false
                    },
                    {
                      "nombre": "ODBC",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "servidor"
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
                        "valor": "base de datos"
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
                        "valor": "DSN"
                      },
                      {
                        "resaltada": false,
                        "valor": "no"
                      },
                      {
                        "resaltada": false,
                        "valor": "sí"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "usuario"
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
                  "nombre": "qué escribes tú"
                }
              ]
            },
            "tipo": "datos"
          }
        ],
        "titulo": "Conectar con un DSN"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una clínica te pasa cuatro cosas para trabajar con ODBC:"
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
                    "value": "a) una pieza que descargas e instalas en tu computadora"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "b) inventario, un nombre que eliges en la lista de Desde ODBC"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "c) srv-almacen, la computadora donde están los datos"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "d) una contraseña"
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
                    "value": "Di qué es cada una: servidor, DSN, credencial o controlador."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La clínica compra otra computadora y los datos pasan a srv-nuevo. ¿Qué hay que corregir, tu libro o el DSN?"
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
    "ensena": "odbc",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Instalar un controlador de 32 bits cuando tu Excel es de 64 bits. Son dos variantes de una misma aplicación, y Excel las llama arquitecturas. Excel y el controlador deben ser de la misma. Si no, el DSN no aparece o sale un aviso de que las arquitecturas no coinciden. Tu Excel dice cuál es en su ventana de información (Archivo > Cuenta > Acerca de Excel)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/odbc",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hablas español y necesitas algo de alguien que solo habla japonés. No aprendes japonés: hablas con un traductor, siempre en español, y él se encarga del resto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Excel pide una tabla al controlador, siempre de la misma forma. El controlador traduce el pedido al idioma de la base de datos.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Excel"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Excel",
                  "hasta": "Controlador",
                  "rotulo": "pide una tabla"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Controlador"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Controlador",
                  "hasta": "Base de datos",
                  "rotulo": "lo traduce"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Base de datos"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Excel → Controlador: pide una tabla",
            "Controlador → Base de datos: lo traduce"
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
            "value": "A conectar Excel con una base de datos que no tiene su propio botón en la lista."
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
            "value": "Abres Obtener datos y buscas el nombre de la base de datos de tu empresa. No está. Muchas bases de datos se entienden con Excel de otra manera: a través de ODBC."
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
            "value": "El controlador traduce; el DSN recuerda la dirección."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si hay un botón propio para tu base de datos, prueba ese primero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El DSN vive en la computadora, no en el libro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/access/administer-odbc-data-sources",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/bases-de-datos-y-odbc"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. El DSN está guardado en la primera computadora, no en el libro ni en el servidor. En la segunda hay que instalar el controlador y crear otro DSN con ese nombre."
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
                    "value": "a) controlador, b) DSN, c) servidor, d) credencial."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El DSN. El libro solo dice «inventario», y ese nombre no cambia. La dirección del servidor va dentro del DSN: se corrige ahí y el libro sigue funcionando."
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
      "ODBC",
      "DSN",
      "controlador ODBC"
    ],
    "titulo": "ODBC"
  },
  "analisis-de-datos/excel/importacion-y-conexiones/otros-libros-y-carpetas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un libro tiene una hoja llamada precios. En A1 dice «Lista de enero», la fila 2 está vacía y en A3:C20 hay una tabla llamada tPrecios. ¿Qué eliges en Navegador, la hoja o la tabla?"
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
                "value": "Importar de un libro"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " lee un archivo .xlsx sin abrirlo en pantalla, trae la tabla o la hoja que elijas y guarda la conexión. Para elegir se abre el "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "cuadro Navegador"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Navigator), con la lista de tablas y hojas de ese libro. No tiene que ver con el navegador de internet."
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
                    "value": "Una tabla de Excel trae justo sus encabezados y sus filas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una hoja trae todo lo escrito en ella, también un título suelto o una nota al margen."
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
            "value": "Un vínculo de libro, como "
          },
          {
            "type": "inlineCode",
            "value": "=[clientes.xlsx]Hoja1!$B$2"
          },
          {
            "type": "text",
            "value": ", lee una celda con una fórmula. Importar trae una tabla entera."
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
                        "value": "Abre ventas.xlsx y guárdalo con otro nombre, igual que guardaste products.csv y en la misma carpeta. Esta vez el nombre es catalog y el tipo, Libro de Excel (Excel Workbook). Lo que tienes en pantalla ya es la copia, catalog.xlsx. Ciérrala. ventas.xlsx sigue intacto."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En importaciones.xlsx, en la pestaña Datos, pulsa Obtener datos (Get Data). Elige Desde un archivo (From File) y, en la lista que sale al lado, Desde un libro de Excel (From Excel Workbook):"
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
              "descripcion": "La pestaña Datos elegida en la cinta y, debajo, el botón Obtener datos con la opción Desde un archivo. En la lista que se abre al lado, resaltada, está elegido Desde un libro de Excel. También están Desde un texto/CSV y Desde una carpeta.",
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
                  "valor": "Obtener datos ▾ Desde un archivo ▸"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Desde un libro de Excel",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Desde un libro de Excel",
                    "Desde un texto/CSV",
                    "Desde una carpeta"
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
                        "value": "Elige catalog.xlsx y pulsa Importar. Se abre Navegador."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A la izquierda están primero las tablas y después las hojas. Haz clic en tProducts. A la derecha se ve lo que vas a traer:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-navegador",
                "nombre": "Excel · Navegador",
                "plantilla": "\"titulo titulo\" \"objetos vista\" \"botones botones\""
              },
              "descripcion": "El cuadro Navegador. A la izquierda, resaltada, la lista del libro catalog.xlsx, con las tablas tCustomers, tProducts y tSales y las hojas Customers, Products y Sales. Está elegida tProducts. A la derecha, el comienzo de sus filas, product_id, P1, P2 y P3.",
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
                  "valor": "Navegador"
                },
                {
                  "activa": null,
                  "area": "objetos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda",
                  "elegido": "tProducts",
                  "en": "Display Options list",
                  "es": "Lista de objetos",
                  "id": "objetos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "catalog.xlsx",
                    "tCustomers",
                    "tProducts",
                    "tSales",
                    "Customers",
                    "Products",
                    "Sales"
                  ]
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha",
                  "elegido": null,
                  "en": "Preview",
                  "es": "Vista previa",
                  "id": "vista-previa",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "product_id …",
                    "P1 …",
                    "P2 …",
                    "P3 …"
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
                    "Cargar",
                    "Transformar datos",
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
                "value": "La figura muestra solo algunas de las tablas y hojas."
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
                        "value": "Pulsa Cargar."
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
        "id": "analisis-de-datos/excel/importacion-y-conexiones/otros-libros-y-carpetas/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Hay otra hoja nueva, con la tabla tProducts: 3 productos y 4 columnas. En el panel aparece debajo de lo que ya tenías:"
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
              "descripcion": "El panel Consultas y conexiones. En la lista, resaltada, están products, compras y codes, que vienen de fichas anteriores, y al final tProducts, con 3 filas cargadas.",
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
                  "valor": "Consultas y conexiones"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Consultas",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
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
                  "diagrama": false,
                  "donde": "debajo de las pestañas",
                  "elegido": null,
                  "en": "Queries list",
                  "es": "Lista de consultas",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "products · 3 filas cargadas.",
                    "compras · 3 filas cargadas.",
                    "codes · 2 filas cargadas.",
                    "tProducts · 3 filas cargadas."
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
                "value": "Los productos de products y tProducts son los mismos, pero cada consulta recuerda un original distinto: products mira products.csv y tProducts mira catalog.xlsx."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Traer la tabla de productos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El libro inventario.xlsx tiene dos hojas, enero y resumen. En enero hay una tabla llamada tEnero, que ocupa A1:D13. En B2 de resumen está el total."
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
                    "value": "Quieres la lista completa de enero. ¿Qué eliges en Navegador? ¿Cuántas filas cargadas dirá el panel y cuántas columnas tendrá la tabla?"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Solo quieres ver el total de resumen en una celda de tu libro. ¿Qué usas y cómo se escribe?"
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
    "ensena": "importar-de-libro",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Corregir un precio en catalog.xlsx e importarlo sin haber guardado. Excel lee el archivo guardado, no lo que ves en la otra ventana, y llega el precio viejo. Guarda primero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/importacion-y-conexiones/otros-libros-y-carpetas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un libro es como un mueble con cajones. Lees los rótulos, eliges uno y te llevas una copia de lo que hay dentro. El mueble se queda como estaba."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El libro catalog.xlsx contiene la hoja Products y la hoja Customers. Dentro de Products está la tabla tProducts, que es la que quieres copiar.",
          "pasos": [],
          "raices": [
            {
              "hijos": [
                {
                  "hijos": [
                    {
                      "hijos": [],
                      "rotulo": "tProducts · una tabla"
                    }
                  ],
                  "rotulo": "Products · una hoja"
                },
                {
                  "hijos": [],
                  "rotulo": "Customers · otra hoja"
                }
              ],
              "rotulo": "catalog.xlsx · el libro"
            }
          ],
          "relaciones": [
            "catalog.xlsx · el libro contiene Products · una hoja",
            "Products · una hoja contiene tProducts · una tabla",
            "catalog.xlsx · el libro contiene Customers · otra hoja"
          ],
          "tipo": "contenedor"
        },
        "tipo": "diagrama"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A traer a tu libro una tabla que está dentro de otro libro de Excel."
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
            "value": "Los precios están en el libro de otra persona, entre otras ocho hojas. Tú solo necesitas una tabla, y no quieres abrir ese libro ni tocarlo."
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
            "value": "Elige la tabla antes que la hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda, vínculo; una lista, importación."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/importar-datos-de-or%C3%ADgenes-de-datos-power-query-be4330b3-5356-486c-a168-b68e9e616f5a",
    "requiere": [
      "analisis-de-datos/excel/importacion-y-conexiones/definicion",
      "analisis-de-datos/excel/referencias/entre-hojas-y-libros"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "tPrecios. Trae solo A3:C20, con sus encabezados. La hoja traería también el título y la fila vacía, y tendrías que quitarlos."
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
                    "value": "tEnero. De la fila 1 a la 13 hay 13 filas; la primera lleva los encabezados, así que quedan 13 − 1 = 12 filas de datos. De la A a la D hay 4 columnas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un vínculo de libro. Para una sola celda no hace falta importar nada:"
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
          "code": "=[inventario.xlsx]resumen!$B$2",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      }
    ],
    "terminos": [
      "importar de un libro",
      "Navegador"
    ],
    "titulo": "Importar de otro libro"
  }
};
