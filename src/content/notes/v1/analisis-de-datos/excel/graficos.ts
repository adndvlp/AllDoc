// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/graficos/barras-y-columnas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gráfico de columnas cuenta vasos de agua: el lunes 4 y el martes 8. ¿Cuántas veces es más alta la columna del martes? ¿Cuántas veces parecería más alta si el eje empezara en 3, es decir, si solo se viera lo que pasa de 3?"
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
                "value": "gráfico de columnas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (column chart) dibuja un rectángulo de pie por cada cosa que comparas. Un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "gráfico de barras"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (bar chart) hace lo mismo con los rectángulos tumbados. Cada cosa comparada, como un producto o una tienda, se llama categoría (category)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La longitud representa el número, y se mide desde cero. Por eso, una barra el doble de larga quiere decir el doble."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las columnas van bien con pocas categorías y nombres cortos. Con nombres largos o muchas categorías se leen mejor las barras, porque el nombre queda a su izquierda."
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
                        "value": "Pulsa el botón + (Nueva hoja, New Sheet), a la derecha de las pestañas. Aparece una hoja vacía llamada Hoja1; si ya tenías una con ese nombre, llevará otro número. Escribe en ella estos precios, los de la hoja de productos (Products):"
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
                "B"
              ],
              "count": 1,
              "description": "Una hoja con dos columnas desde A1, producto y precio. Mouse 100, Monitor 300 y Cable 50.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "producto"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "precio"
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
                      "value": "Mouse"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "100"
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
                      "value": "Monitor"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "300"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "Cable"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "50"
                    }
                  ],
                  "fija": false,
                  "number": 4
                }
              ],
              "selection": "A1",
              "sheet": "Hoja1"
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Con tres nombres cortos también valdrían las columnas; elige barras para conocerlas. A la izquierda, pulsa Barra (Bar). Encima de la vista previa, deja el primer dibujo, Barra agrupada (Clustered Bar):"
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Barra y el subtipo es Barra agrupada. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Barra",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Circular",
                    "Barra"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Barra agrupada"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
        "id": "analisis-de-datos/excel/graficos/barras-y-columnas/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "categorias": [
                "Mouse",
                "Monitor",
                "Cable"
              ],
              "descripcion": "Tres barras tumbadas. Abajo está Mouse, que llega a 100. En medio está Monitor, que llega a 300. Arriba está Cable, que llega a 50.",
              "ejes": {},
              "etiquetas": [],
              "horizontal": true,
              "partes": [],
              "porcentaje": false,
              "series": [
                {
                  "nombre": "precio",
                  "valores": [
                    100,
                    300,
                    50
                  ]
                }
              ],
              "tipo": "columnas",
              "titulo": "precio"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Monitor es el más caro: su barra mide el triple que la de Mouse, 300 frente a 100."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El título es precio porque Excel usa el encabezado de la columna. Con una sola serie no hace falta leyenda."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Excel dibuja la primera fila abajo del todo. Por eso Mouse está abajo y Cable, arriba, al revés que en la tabla."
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
        "titulo": "Comparar productos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres un gráfico de barras que ordene estas ciudades por visitas, con la más visitada arriba. ¿En qué orden pones las filas de la tabla antes de insertarlo?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pruébalo en la hoja nueva. Escribe la tabla desde D1, ya en tu orden; si el primer gráfico tapa esas celdas, arrástralo. Haz clic en D1 antes de insertar el gráfico nuevo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "D",
            "E"
          ],
          "count": 1,
          "description": "Una hoja con dos columnas desde D1, ciudad y visitas. Lima 120, Quito 80, Bogotá 200 y La Paz 60.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "D1",
                  "selected": true,
                  "value": "ciudad"
                },
                {
                  "ref": "E1",
                  "selected": false,
                  "value": "visitas"
                }
              ],
              "fija": false,
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "D2",
                  "selected": false,
                  "value": "Lima"
                },
                {
                  "ref": "E2",
                  "selected": false,
                  "value": "120"
                }
              ],
              "fija": false,
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "D3",
                  "selected": false,
                  "value": "Quito"
                },
                {
                  "ref": "E3",
                  "selected": false,
                  "value": "80"
                }
              ],
              "fija": false,
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "D4",
                  "selected": false,
                  "value": "Bogotá"
                },
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "200"
                }
              ],
              "fija": false,
              "number": 4
            },
            {
              "cells": [
                {
                  "ref": "D5",
                  "selected": false,
                  "value": "La Paz"
                },
                {
                  "ref": "E5",
                  "selected": false,
                  "value": "60"
                }
              ],
              "fija": false,
              "number": 5
            }
          ],
          "selection": "D1",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva. Haz clic en su pestaña con el botón derecho del ratón, comprueba que es ella y elige Eliminar (Delete). Si Excel pregunta, vuelve a pulsar Eliminar:"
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
          "descripcion": "El menú que se abre con el botón derecho en la pestaña Hoja1, recortado. Está elegido Eliminar.",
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
              "valor": "la pestaña Hoja1"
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
      }
    ],
    "ensena": "comparar-con-barras",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dejar un eje que no empieza en cero. Cuando los números se parecen mucho, Excel puede cortarlo él solo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "Norte",
            "Sur"
          ],
          "descripcion": "Dos columnas en un eje que empieza en 98. Norte vale 100 y Sur vale 104, pero la columna de Sur se ve tres veces más alta.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "horizontal": false,
          "minimo": 98,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "ventas",
              "valores": [
                100,
                104
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "ventas"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sur parece vender el triple y solo vende 4 más. Haz doble clic en los números del eje. A la derecha se abre un panel. En Mínimo (Minimum) escribe 0 y pulsa Entrar. El otro campo, Máximo (Maximum), no hace falta tocarlo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-panel-de-formato",
            "nombre": "Excel · panel de formato de un gráfico",
            "plantilla": "\"titulo\" \"seccion\" \"opciones\""
          },
          "descripcion": "El panel Dar formato a eje, en su sección Opciones del eje. El campo Mínimo dice 0 y el campo Máximo, 120.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del panel, a la derecha de la hoja",
              "elegido": null,
              "en": "Pane Title",
              "es": "Título del panel",
              "id": "titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Dar formato a eje"
            },
            {
              "activa": null,
              "area": "seccion",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del título",
              "elegido": null,
              "en": "Section",
              "es": "Sección",
              "id": "seccion",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Opciones del eje"
            },
            {
              "activa": null,
              "area": "opciones",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "dentro de la sección",
              "elegido": null,
              "en": "Options",
              "es": "Opciones",
              "id": "opciones",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "Mínimo: 0",
                "Máximo: 120"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/barras-y-columnas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pones tres lápices sobre la mesa, todos con un extremo pegado al mismo borde. El que más sobresale es el más largo. Si uno no empezara en el borde, la comparación no valdría."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "azul",
            "rojo",
            "verde"
          ],
          "descripcion": "Tres barras tumbadas que empiezan en la misma línea. De abajo arriba, azul mide 6, rojo 15 y verde 10.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "horizontal": true,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "largo",
              "valores": [
                6,
                15,
                10
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Largo en centímetros"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A comparar cosas por la longitud de su barra, sin que el dibujo engañe."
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
            "value": "Quieres enseñar qué producto es el más caro y si la diferencia es grande o pequeña. Con los precios escritos, cada persona tiene que hacer la cuenta en su cabeza."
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
            "value": "Mira siempre dónde empieza la regla. Si no es en cero, compara los números y no los dibujos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/tipos-de-gr%C3%A1fico-disponibles-en-office-a6187218-807e-4103-9e0a-27cdb19afb90",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El doble, porque 8 es dos veces 4. Con el eje desde 3, la del lunes mediría 1 y la del martes 5: parecería cinco veces más alta. Los vasos serían los mismos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "botones": [],
          "categorias": [
            "La Paz",
            "Quito",
            "Lima",
            "Bogotá"
          ],
          "descripcion": "Cuatro barras. De arriba abajo, Bogotá 200, Lima 120, Quito 80 y La Paz 60.",
          "ejes": {},
          "etiquetas": [],
          "horizontal": true,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "visitas",
              "valores": [
                60,
                80,
                120,
                200
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "visitas"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "De menor a mayor: La Paz, Quito, Lima y Bogotá. La primera fila se dibuja abajo, así que la última, la mayor, queda arriba."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "gráfico de barras",
      "gráficos de barras",
      "gráfico de columnas",
      "gráficos de columnas",
      "Barra agrupada"
    ],
    "titulo": "Barras y columnas"
  },
  "analisis-de-datos/excel/graficos/caja-y-bigotes": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira la fila de los amigos del puzzle. Si dibujas su caja, ¿dónde estará la raya de la mediana y entre qué números irá la caja?"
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
            "value": "Un gráfico de "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "caja y bigotes"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (box and whisker) resume una lista de números con estas piezas:"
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
                    "value": "La raya de dentro es la "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "mediana"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (median), el número que queda en medio al ordenarlos: hay tantos por debajo como por encima. Si quedan dos en medio, es el punto intermedio entre los dos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La caja guarda la parte central, más o menos la mitad de los números. Empieza en el centro de los que quedan por debajo de la mediana y acaba en el centro de los que quedan por encima."
                  }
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
                        "value": "bigotes"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (whiskers) son las dos rayas que salen de la caja. Llegan hasta el número más bajo y el más alto que no están demasiado lejos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un punto suelto es un "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "valor atípico"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (outlier): está más lejos de la caja que una vez y media lo que mide ella de alto."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La equis es la media (average), que ya conoces."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe estos once tiempos. Da igual el orden:"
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
                "A"
              ],
              "count": 1,
              "description": "Una hoja con una columna desde A1, minutos, y once números. 10, 12, 15, 18, 20, 22, 25, 28, 30, 35 y 60.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "minutos"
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
                      "value": "10"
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
                      "value": "12"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "15"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "18"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "20"
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": "22"
                    }
                  ],
                  "fija": false,
                  "number": 7
                },
                {
                  "cells": [
                    {
                      "ref": "A8",
                      "selected": false,
                      "value": "25"
                    }
                  ],
                  "fija": false,
                  "number": 8
                },
                {
                  "cells": [
                    {
                      "ref": "A9",
                      "selected": false,
                      "value": "28"
                    }
                  ],
                  "fija": false,
                  "number": 9
                },
                {
                  "cells": [
                    {
                      "ref": "A10",
                      "selected": false,
                      "value": "30"
                    }
                  ],
                  "fija": false,
                  "number": 10
                },
                {
                  "cells": [
                    {
                      "ref": "A11",
                      "selected": false,
                      "value": "35"
                    }
                  ],
                  "fija": false,
                  "number": 11
                },
                {
                  "cells": [
                    {
                      "ref": "A12",
                      "selected": false,
                      "value": "60"
                    }
                  ],
                  "fija": false,
                  "number": 12
                }
              ],
              "selection": "A1",
              "sheet": "Hoja1"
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Cajas y bigotes (Box & Whisker) y pulsa Aceptar (OK)."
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Cajas y bigotes, también como subtipo. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Cajas y bigotes",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Histograma",
                    "Cajas y bigotes",
                    "Cascada"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Cajas y bigotes"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/graficos/caja-y-bigotes/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "cajas": [
                {
                  "atipicos": [
                    60
                  ],
                  "bigotes": [
                    10,
                    35
                  ],
                  "media": 25,
                  "mediana": 22,
                  "q1": 15,
                  "q3": 30
                }
              ],
              "categorias": [
                "minutos"
              ],
              "descripcion": "Una caja de 15 a 30 minutos con la raya en 22 y la equis en 25. El bigote de abajo llega a 10 y el de arriba, a 35. Hay un punto suelto en 60. Cinco números señalan el punto, los dos bigotes, la caja y la mediana.",
              "ejes": {},
              "etiquetas": [],
              "partes": [
                "atipico",
                "bigote-superior",
                "caja",
                "mediana",
                "bigote-inferior"
              ],
              "tipo": "caja",
              "titulo": "Título del gráfico"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La mediana es 22: cinco pedidos tardaron menos y cinco, más."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Por debajo quedan 10, 12, 15, 18 y 20. El de en medio es 15, y ahí empieza la caja."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Por encima quedan 25, 28, 30, 35 y 60. El de en medio es 30, y ahí acaba."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El punto de 60 es un valor atípico. La caja mide 15 de alto y una vez y media son 22.5. Todo lo que pase de 30 + 22.5, que es 52.5, sale como punto."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La media, 25, está más arriba que la mediana. Tira de ella ese único pedido de 60."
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
        "titulo": "Tiempos de entrega"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos repartidores hicieron siete entregas cada uno. Compara sus cajas. Si te fijas en la mediana, ¿alguno es más rápido? ¿A quién llamas si prometes entregar en menos de 30 minutos?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "cajas": [
            {
              "atipicos": [],
              "bigotes": [
                10,
                40
              ],
              "media": 25,
              "mediana": 25,
              "q1": 15,
              "q3": 35
            },
            {
              "atipicos": [],
              "bigotes": [
                22,
                28
              ],
              "media": 25,
              "mediana": 25,
              "q1": 23,
              "q3": 27
            }
          ],
          "categorias": [
            "Leo",
            "Eva"
          ],
          "descripcion": "Dos cajas con la raya en 25. La de Leo va de 15 a 35, con bigotes en 10 y 40. La de Eva va de 23 a 27, con bigotes en 22 y 28.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "tipo": "caja",
          "titulo": "Minutos por entrega"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "caja-y-bigotes",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que la parte más larga de la caja o de un bigote tiene más datos. No es así: cada parte tiene más o menos los mismos. En el ejemplo, por debajo de la caja hay dos pedidos, 10 y 12, y por encima otros dos, 35 y 60. Una parte larga quiere decir que sus números están más separados entre sí."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/caja-y-bigotes",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Siete amigos hacen el mismo puzzle. Se ponen en fila, del que menos tardó al que más. El cuarto está justo en medio de los siete. A su izquierda quedan tres, y el segundo está en medio de ellos. A su derecha quedan otros tres, y el sexto está en medio. Entre el segundo y el sexto va el grupo central."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Siete amigos ordenados de 10 a 40 minutos, de 5 en 5. Están resaltados el puesto 2, con 15 minutos, el puesto 4, con 25, y el puesto 6, con 35.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
                  "resaltada": false
                },
                {
                  "nombre": "minutos",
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
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4"
                  },
                  {
                    "resaltada": true,
                    "valor": "25"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "6"
                  },
                  {
                    "resaltada": true,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ]
              ],
              "nombre": "amigos en fila"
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
            "value": "A ver de un vistazo dónde está el centro de unos datos, cuánto se separan y si hay alguno muy alejado."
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
            "value": "Los pedidos tardan de media 25 minutos en llegar. ¿Casi todos tardan 25, o unos tardan 10 y otros 60? La media sola no lo dice, y al cliente que espera 60 le importa."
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
            "value": "Un punto suelto no es un error que haya que borrar. Es el primero que conviene investigar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/crear-un-gr%C3%A1fico-de-cajas-y-bigotes-62f4219f-db4b-4754-aca8-4743f6190f0d",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas",
      "analisis-de-datos/excel/agregaciones/average"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La raya estará en 25, el del cuarto puesto. La caja irá de 15 a 35, el segundo y el sexto."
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
            "value": "Ninguno: los dos tienen la mediana en 25. Llamas a Eva: su entrega más lenta fue de 28 minutos. Leo a veces llega en 10, pero también en 35 o en 40."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "caja y bigotes",
      "Cajas y bigotes",
      "bigote",
      "bigotes",
      "mediana",
      "valor atípico",
      "valores atípicos"
    ],
    "titulo": "Caja y bigotes"
  },
  "analisis-de-datos/excel/graficos/cascada": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una cascada empieza en 80. Después tiene un cambio de −30 y otro de +10. ¿Entre qué alturas flota la columna de +10? ¿Qué total debe salir?"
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
                "value": "gráfico de cascada"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (waterfall chart) tiene dos clases de columnas:"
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
                    "value": "Las de los totales, que salen del cero: el número del principio y el del final."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las de los cambios, que flotan. Cada una empieza a la altura donde acabó la anterior. Sube si el cambio es positivo y baja si es negativo."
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
            "value": "Excel les da colores distintos: uno para lo que sube, otro para lo que baja y otro para los totales."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla. Sale de los pedidos completados de la hoja de ventas (Sales): en febrero, internet vendió 400 más que en enero y la tienda, 200 menos."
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
                "B"
              ],
              "count": 1,
              "description": "Una hoja con dos columnas desde A1, paso e importe. Enero 500, Internet 400, Tienda −200 y Febrero 700.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "paso"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "importe"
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
                      "value": "Enero"
                    },
                    {
                      "ref": "B2",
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
                      "value": "Internet"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "400"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "Tienda"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "-200"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "Febrero"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "700"
                    }
                  ],
                  "fija": false,
                  "number": 5
                }
              ],
              "selection": "A1",
              "sheet": "Hoja1"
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Cascada (Waterfall) y pulsa Aceptar (OK)."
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Cascada, también como subtipo. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Cascada",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Histograma",
                    "Cajas y bigotes",
                    "Cascada"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Cascada"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
                        "value": "Excel no sabe qué filas son totales. En el gráfico, haz clic en la columna Febrero: se seleccionan las cuatro. Vuelve a hacer clic en ella y queda seleccionada sola."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en ella con el botón derecho y elige Establecer como total (Set as Total):"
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
                "id": "excel-menu-contextual",
                "nombre": "Excel · menú del botón derecho",
                "plantilla": "\"celda\" \"elemento\" \"menu\" \"submenu\""
              },
              "descripcion": "El menú que se abre con el botón derecho en la columna Febrero, recortado. Está elegido Establecer como total.",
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
                  "valor": "la columna Febrero"
                },
                {
                  "activa": null,
                  "area": "menu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al ratón",
                  "elegido": "Establecer como total",
                  "en": "Context Menu",
                  "es": "Menú contextual",
                  "id": "menu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Agregar etiquetas de datos",
                    "Establecer como total",
                    "Dar formato a punto de datos…"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz lo mismo con la columna Enero, para que tenga el color de los totales. Antes de elegir la opción, comprueba que solo está seleccionada ella."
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
        "id": "analisis-de-datos/excel/graficos/cascada/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "descripcion": "Cuatro columnas. Enero va de 0 a 500. Internet flota de 500 a 900. Tienda baja de 900 a 700. Febrero va de 0 a 700.",
              "ejes": {},
              "etiquetas": [
                "valor"
              ],
              "partes": [],
              "pasos": [
                {
                  "nombre": "Enero",
                  "total": true,
                  "valor": 500
                },
                {
                  "nombre": "Internet",
                  "total": false,
                  "valor": 400
                },
                {
                  "nombre": "Tienda",
                  "total": false,
                  "valor": -200
                },
                {
                  "nombre": "Febrero",
                  "total": true,
                  "valor": 700
                }
              ],
              "tipo": "cascada",
              "titulo": "Título del gráfico"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Internet sube desde 500 hasta 900."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Tienda baja desde 900 hasta 700."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Febrero sale del cero y llega a 700, el número que escribiste. Queda a la misma altura que el último peldaño, así que la tabla está bien: 500 + 400 − 200 = 700."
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
        "titulo": "De enero a febrero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tenías 300 en la cuenta. Entraron 900 de sueldo, pagaste 400 de alquiler y 250 de comida. ¿Qué filas y qué números escribes para hacer la cascada? ¿Cuáles marcas como total?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pruébalo en la hoja nueva: escribe la tabla desde D1 y haz clic en D1 antes de insertar el gráfico."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "grafico-de-cascada",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No marcar la última fila como total. Excel la trata como otro cambio y la suma encima:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Las tres primeras columnas son iguales. Febrero ahora flota de 700 a 1400, como si se hubieran vendido 700 más.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "partes": [],
          "pasos": [
            {
              "nombre": "Enero",
              "total": true,
              "valor": 500
            },
            {
              "nombre": "Internet",
              "total": false,
              "valor": 400
            },
            {
              "nombre": "Tienda",
              "total": false,
              "valor": -200
            },
            {
              "nombre": "Febrero",
              "total": false,
              "valor": 700
            }
          ],
          "tipo": "cascada",
          "titulo": "Título del gráfico"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Febrero flota desde 700 y acaba en 1400, el doble de lo que se vendió. Si la última columna no toca el cero, falta Establecer como total."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/cascada",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una hucha empieza con 10 monedas. Metes 5 y sacas 3. Al abrirla hay 12. Cada movimiento sale desde donde te dejó el anterior, como los peldaños de una escalera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Cuatro columnas. La primera va de 0 a 10. La segunda flota de 10 a 15. La tercera baja de 15 a 12. La cuarta va de 0 a 12.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "partes": [],
          "pasos": [
            {
              "nombre": "Al empezar",
              "total": true,
              "valor": 10
            },
            {
              "nombre": "Metes",
              "total": false,
              "valor": 5
            },
            {
              "nombre": "Sacas",
              "total": false,
              "valor": -3
            },
            {
              "nombre": "Al acabar",
              "total": true,
              "valor": 12
            }
          ],
          "tipo": "cascada",
          "titulo": "Monedas de la hucha"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A explicar paso a paso cómo un número se convirtió en otro."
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
            "value": "En enero vendiste 500 y en febrero, 700. Te preguntan de dónde salen los 200 de más. La verdad tiene dos partes: internet subió mucho y la tienda bajó. Dos columnas, una por mes, no lo cuentan."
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
            "value": "Este dibujo explica una diferencia. Si no hay un antes y un después, no lo necesitas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/crear-un-gr%C3%A1fico-de-cascada-8de1ece4-ff21-4d37-acd7-546f5527f185",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Entre 50 y 60. El primer cambio baja de 80 a 50, y el segundo empieza ahí y sube 10. El total es 60."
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
            "value": "Cinco filas: Inicio 300, Sueldo 900, Alquiler −400, Comida −250 y Final 550. El final se calcula: 300 + 900 − 400 − 250 = 550. Se marcan como total Inicio y Final."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Cinco columnas. Inicio va de 0 a 300. Sueldo sube hasta 1200. Alquiler baja a 800. Comida baja a 550. Final va de 0 a 550.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "partes": [],
          "pasos": [
            {
              "nombre": "Inicio",
              "total": true,
              "valor": 300
            },
            {
              "nombre": "Sueldo",
              "total": false,
              "valor": 900
            },
            {
              "nombre": "Alquiler",
              "total": false,
              "valor": -400
            },
            {
              "nombre": "Comida",
              "total": false,
              "valor": -250
            },
            {
              "nombre": "Final",
              "total": true,
              "valor": 550
            }
          ],
          "tipo": "cascada",
          "titulo": "La cuenta este mes"
        },
        "tipo": "grafica"
      }
    ],
    "terminos": [
      "gráfico de cascada",
      "gráficos de cascada",
      "Establecer como total"
    ],
    "titulo": "Cascada"
  },
  "analisis-de-datos/excel/graficos/circular-y-anillos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una clase de 20 estudiantes, 15 vienen a pie y 5 en autobús. ¿Qué parte del círculo ocupan quienes vienen a pie? ¿Cambiaría el dibujo si fueran 150 y 50?"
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
                "value": "gráfico circular"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (pie chart) reparte un círculo en trozos. El círculo entero es la suma de todos los números, el 100 %. El porcentaje de un trozo es su número dividido entre esa suma y multiplicado por 100. Cada trozo lleva un color, y la leyenda dice de quién es cada uno."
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
                "value": "gráfico de anillos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (doughnut chart) hace lo mismo con un hueco en el centro. En Excel está entre los dibujos del tipo Circular."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "Rosa",
            "Iván",
            "Noa"
          ],
          "descripcion": "El reparto de la pizza dibujado como un anillo, con un hueco en el centro. Rosa ocupa la mitad, 50 %. Iván y Noa ocupan un cuarto cada uno, 25 %.",
          "ejes": {},
          "etiquetas": [
            "porcentaje"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Valor",
              "valores": [
                10,
                5,
                5
              ]
            }
          ],
          "tipo": "anillo",
          "titulo": "Dinero para la pizza"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo sirven si se cumplen tres condiciones:"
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
                    "value": "Los números son partes de un mismo total y ninguna se cuenta dos veces."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "No hay números negativos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Hay pocos trozos. Con más de cinco o seis ya cuesta compararlos; usa barras."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas, y escribe esta tabla. Es la suma de los pedidos completados de la hoja de ventas (Sales) por canal: Online (internet) y Store (tienda)."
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
                "B"
              ],
              "count": 1,
              "description": "Una hoja con dos columnas desde A1, canal y venta. Online 800 y Store 400.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "canal"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "venta"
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
                      "value": "Online"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "800"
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
                      "value": "Store"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "400"
                    }
                  ],
                  "fija": false,
                  "number": 3
                }
              ],
              "selection": "A1",
              "sheet": "Hoja1"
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Circular (Pie), deja el primer dibujo y pulsa Aceptar (OK)."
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Circular y el subtipo también es Circular. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Circular",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Circular",
                    "Barra"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Circular"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
                        "value": "Los trozos salen sin números. Pulsa el botón + que sale a la derecha del gráfico. Pon el ratón encima de Etiquetas de datos (Data Labels), pulsa la flecha de su derecha y elige Más opciones (More Options):"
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
                "id": "excel-elementos-de-grafico",
                "nombre": "Excel · botón + de un gráfico",
                "plantilla": "\"boton\" \"elementos\" \"submenu\""
              },
              "descripcion": "La lista del botón Elementos de gráfico. Está abierta la flecha de Etiquetas de datos y, en su segundo menú, recortado, está elegido Más opciones.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del gráfico seleccionado",
                  "elegido": null,
                  "en": "Chart Elements",
                  "es": "Elementos de gráfico",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "+ Elementos de gráfico"
                },
                {
                  "activa": null,
                  "area": "elementos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al botón, con un cuadrito por elemento",
                  "elegido": "☑ Etiquetas de datos ▸",
                  "en": "Elements",
                  "es": "Lista de elementos",
                  "id": "elementos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "☑ Título del gráfico",
                    "☑ Etiquetas de datos ▸",
                    "☑ Leyenda"
                  ]
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de un elemento, al pulsar su flecha ▸",
                  "elegido": "Más opciones…",
                  "en": "Submenu",
                  "es": "Segundo menú",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Centro",
                    "Extremo externo",
                    "Más opciones…"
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
                        "value": "A la derecha se abre un panel. En Opciones de etiqueta (Label Options), marca Porcentaje (Percentage) y quita la marca de Valor (Value):"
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
                "id": "excel-panel-de-formato",
                "nombre": "Excel · panel de formato de un gráfico",
                "plantilla": "\"titulo\" \"seccion\" \"opciones\""
              },
              "descripcion": "El panel Formato de etiquetas de datos, en su sección Opciones de etiqueta. Está marcado Porcentaje. Nombre de categoría y Valor están sin marcar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel, a la derecha de la hoja",
                  "elegido": null,
                  "en": "Pane Title",
                  "es": "Título del panel",
                  "id": "titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Formato de etiquetas de datos"
                },
                {
                  "activa": null,
                  "area": "seccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título",
                  "elegido": null,
                  "en": "Section",
                  "es": "Sección",
                  "id": "seccion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Opciones de etiqueta"
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "dentro de la sección",
                  "elegido": null,
                  "en": "Options",
                  "es": "Opciones",
                  "id": "opciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☐ Nombre de categoría",
                    "☐ Valor",
                    "☑ Porcentaje"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/graficos/circular-y-anillos/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "categorias": [
                "Online",
                "Store"
              ],
              "descripcion": "Un círculo en dos trozos. Online ocupa dos tercios, 67 %. Store ocupa el tercio restante, 33 %.",
              "ejes": {},
              "etiquetas": [
                "porcentaje"
              ],
              "partes": [],
              "series": [
                {
                  "nombre": "Valor",
                  "valores": [
                    800,
                    400
                  ]
                }
              ],
              "tipo": "circular",
              "titulo": "venta"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El total es 800 + 400 = 1200."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Online es 800 ÷ 1200 × 100 = 66.67. Redondeado, el 67 %: dos de cada tres."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Store es 400 ÷ 1200 × 100 = 33.33. Redondeado, el 33 %."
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
        "titulo": "Parte de cada canal"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una familia gana 1000 al mes y los reparte así: 500 en alquiler, 300 en comida y 200 en lo demás. ¿Qué porcentaje es cada parte?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al mes siguiente gana 1250 y guarda los 250 nuevos como ahorro. Los gastos no cambian. ¿Qué le pasa al trozo del alquiler?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Compruébalo en la hoja nueva. Escribe desde D1 una tabla con las cuatro filas del segundo mes: alquiler, comida, lo demás y ahorro. Haz clic en D1 e inserta otro gráfico circular."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "partes-de-un-total",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dibujar respuestas que no suman un total. Se pregunta a 100 personas cómo se mueven, y cada una puede decir varias: 60 autobús, 45 bici y 30 tren."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "autobús",
            "bici",
            "tren"
          ],
          "descripcion": "Un círculo en tres trozos. Autobús 44 %, bici 33 % y tren 22 %.",
          "ejes": {},
          "etiquetas": [
            "porcentaje"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Valor",
              "valores": [
                60,
                45,
                30
              ]
            }
          ],
          "tipo": "circular",
          "titulo": "Cómo se mueven"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El gráfico dice que va en autobús el 44 %, pero fueron 60 de cada 100. Las respuestas suman 135 y el círculo reparte esas 135: 60 ÷ 135 × 100 = 44.44. Si cada persona puede dar varias respuestas, usa barras."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los tres trozos suman 99 y no 100 porque Excel ha redondeado cada uno. Eso no es un error."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/circular-y-anillos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cortas una pizza en trozos. Quien pone más dinero se lleva un trozo más grande. Todos los trozos juntos forman la pizza entera, ni más ni menos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "Rosa",
            "Iván",
            "Noa"
          ],
          "descripcion": "Un círculo en tres trozos. El de Rosa, con 10, ocupa la mitad. Los de Iván y Noa, con 5 cada uno, ocupan un cuarto cada uno.",
          "ejes": {},
          "etiquetas": [
            "nombre",
            "valor"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Valor",
              "valores": [
                10,
                5,
                5
              ]
            }
          ],
          "tipo": "circular",
          "titulo": "Dinero para la pizza"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A enseñar qué parte de un total se lleva cada grupo."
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
            "value": "Vendes por internet y en tienda. No te preguntan cuánto vendió cada canal, sino qué parte del total viene de internet: ¿la mitad, más, mucho más?"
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
            "value": "Pregúntate de qué total es parte cada trozo. Si no sabes decirlo en una frase, elige otro dibujo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/agregar-un-gr%C3%A1fico-circular-1a5f08ae-ba40-46f2-9ed0-ff84873b7863",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas",
      "analisis-de-datos/excel/libro-hojas-y-celdas/fechas-y-porcentajes",
      "analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres cuartos, el 75 %: 15 de 20. No cambiaría, porque 150 de 200 también es el 75 %. El círculo enseña partes y no cantidades."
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
            "value": "El primer mes, alquiler 50 %, comida 30 % y lo demás 20 %, sobre un total de 1000. En el segundo, el total es 1250 y los tres trozos encogen:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "alquiler",
            "comida",
            "lo demás",
            "ahorro"
          ],
          "descripcion": "Un círculo en cuatro trozos. Alquiler 40 %, comida 24 %, lo demás 16 % y ahorro 20 %.",
          "ejes": {},
          "etiquetas": [
            "porcentaje"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Valor",
              "valores": [
                500,
                300,
                200,
                250
              ]
            }
          ],
          "tipo": "circular",
          "titulo": "Reparto del segundo mes"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El alquiler baja al 40 %, 500 ÷ 1250 × 100, aunque sigue siendo 500. Un trozo más pequeño no quiere decir menos dinero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "gráfico circular",
      "gráficos circulares",
      "gráfico de anillos",
      "gráficos de anillos",
      "Etiquetas de datos",
      "Opciones de etiqueta"
    ],
    "titulo": "Circular y anillos"
  },
  "analisis-de-datos/excel/graficos/combinado-y-eje-secundario": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el gráfico de la lluvia, la línea de marzo queda más alta que la columna de marzo. ¿Quiere decir que hubo más grados que litros?"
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
                "value": "gráfico combinado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (combo chart) mezcla dos tipos de dibujo, casi siempre columnas y una línea."
          }
        ],
        "tipo": "texto"
      },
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
                "value": "eje secundario"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (secondary axis) es una segunda regla vertical, a la derecha. Tiene sus propias marcas. La serie que se mide con ella no usa la de la izquierda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hace falta cuando los números tienen tamaños muy distintos o miden cosas distintas, como dinero y porcentajes."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. Escribe la tabla. En C2 y C3 van dos fórmulas: la venta de cada mes dividida entre su meta. Al pulsar Entrar verás el resultado, un número con muchos decimales."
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
              "count": 1,
              "description": "Una hoja con tres columnas desde A1, mes, ventas y cumplimiento. Enero tiene 500 y la fórmula =500/600. Febrero tiene 700 y la fórmula =700/650.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "mes"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "ventas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "cumplimiento"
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
                      "value": "enero"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "500"
                    },
                    {
                      "ref": "C2",
                      "selected": true,
                      "value": "=500/600"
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
                      "value": "febrero"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "700"
                    },
                    {
                      "ref": "C3",
                      "selected": false,
                      "value": "=700/650"
                    }
                  ],
                  "fija": false,
                  "number": 3
                }
              ],
              "selection": "C2",
              "sheet": "Hoja1"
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
                        "value": "Selecciona C2:C3 y, en la pestaña Inicio (Home), pulsa el botón %:"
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
              "descripcion": "La pestaña Inicio elegida en la cinta. Debajo, resaltado, el botón del porcentaje.",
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
                  "valor": "%"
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
            "datos": [
              {
                "type": "text",
                "value": "Ahora se ve 83% y 108%. Un 100 % es llegar justo a la meta."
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A la izquierda elige Combinado (Combo), el último de la lista. Abajo sale un renglón por serie, con una lista ▾ para elegir su tipo y un cuadrito que dice Eje secundario (Secondary Axis). En ventas, elige Columna agrupada. En cumplimiento, elige Línea y marca el cuadrito:"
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada y Combinado elegido. La serie ventas es Columna agrupada, sin eje secundario. La serie cumplimiento es Línea y tiene marcado Eje secundario. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Combinado",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Circular",
                    "Combinado"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Combinación personalizada"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "ventas: Columna agrupada ▾, ☐ Eje secundario",
                    "cumplimiento: Línea ▾, ☑ Eje secundario"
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
              "start": 5
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/graficos/combinado-y-eje-secundario/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "categorias": [
                "enero",
                "febrero"
              ],
              "descripcion": "Dos columnas, 500 en enero y 700 en febrero, medidas a la izquierda. Una línea que va del 83 % al 108 %, medida en el eje de la derecha. Tres números señalan el eje vertical, el eje secundario y la leyenda.",
              "ejes": {},
              "etiquetas": [],
              "partes": [
                "eje-vertical",
                "eje-secundario",
                "leyenda"
              ],
              "porcentaje": true,
              "secundario": true,
              "series": [
                {
                  "nombre": "ventas",
                  "valores": [
                    500,
                    700
                  ]
                },
                {
                  "nombre": "cumplimiento",
                  "valores": [
                    0.8333,
                    1.0769
                  ]
                }
              ],
              "tipo": "combinado",
              "titulo": "Título del gráfico"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Las columnas se leen a la izquierda: 500 y 700."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La línea se lee a la derecha: 83 % y 108 %. En enero no se llegó a la meta y en febrero se pasó."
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
        "titulo": "Ventas y cumplimiento"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda por internet apunta sus visitas y qué parte de ellas compra. ¿Qué serie llevas al eje secundario? ¿En qué mes hubo más compras?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber las compras de un mes, multiplica sus visitas por su porcentaje. En abril, el 5% de 1000 son 50."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Haz el gráfico en la hoja nueva: escribe la tabla desde E1, con el signo %, y haz clic en E1 antes de insertarlo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "E",
            "F",
            "G"
          ],
          "count": 1,
          "description": "Una hoja con tres columnas desde E1, mes, visitas y compra. Abril 1000 y 5%, mayo 2000 y 4%, junio 3000 y 2%.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "E1",
                  "selected": true,
                  "value": "mes"
                },
                {
                  "ref": "F1",
                  "selected": false,
                  "value": "visitas"
                },
                {
                  "ref": "G1",
                  "selected": false,
                  "value": "compra"
                }
              ],
              "fija": false,
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "E2",
                  "selected": false,
                  "value": "abril"
                },
                {
                  "ref": "F2",
                  "selected": false,
                  "value": "1000"
                },
                {
                  "ref": "G2",
                  "selected": false,
                  "value": "5%"
                }
              ],
              "fija": false,
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "E3",
                  "selected": false,
                  "value": "mayo"
                },
                {
                  "ref": "F3",
                  "selected": false,
                  "value": "2000"
                },
                {
                  "ref": "G3",
                  "selected": false,
                  "value": "4%"
                }
              ],
              "fija": false,
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "junio"
                },
                {
                  "ref": "F4",
                  "selected": false,
                  "value": "3000"
                },
                {
                  "ref": "G4",
                  "selected": false,
                  "value": "2%"
                }
              ],
              "fija": false,
              "number": 4
            }
          ],
          "selection": "E1",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "eje-secundario",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No marcar Eje secundario. Las dos series usan la regla de las ventas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "enero",
            "febrero"
          ],
          "descripcion": "Las mismas dos columnas. La línea de cumplimiento está pegada al cero, porque se mide con la regla de las ventas, que llega a 800.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "porcentaje": false,
          "secundario": false,
          "series": [
            {
              "nombre": "ventas",
              "valores": [
                500,
                700
              ]
            },
            {
              "nombre": "cumplimiento",
              "valores": [
                0.8333,
                1.0769
              ]
            }
          ],
          "tipo": "combinado",
          "titulo": "Título del gráfico"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La línea no está vacía. Vale 0.83 y 1.08, y en una regla que llega a 800 no se distinguen del cero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/combinado-y-eje-secundario",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la página del tiempo, las columnas dicen cuánta lluvia cayó y la raya, la temperatura. A la izquierda hay una regla de litros. A la derecha, otra de grados."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "enero",
            "febrero",
            "marzo"
          ],
          "descripcion": "Tres columnas que bajan, 60, 40 y 20 litros, medidas a la izquierda. Una línea que sube, 8, 11 y 15 grados, medida a la derecha.",
          "ejes": {
            "secundario": "grados",
            "vertical": "litros"
          },
          "etiquetas": [],
          "partes": [],
          "porcentaje": false,
          "secundario": true,
          "series": [
            {
              "nombre": "lluvia",
              "valores": [
                60,
                40,
                20
              ]
            },
            {
              "nombre": "temperatura",
              "valores": [
                8,
                11,
                15
              ]
            }
          ],
          "tipo": "combinado",
          "titulo": "Lluvia y temperatura"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A poner en un mismo gráfico dos números que se miden con reglas distintas."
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
            "value": "Quieres ver, mes a mes, cuánto se vendió y qué parte de la meta se alcanzó. Las ventas son cientos. El cumplimiento es un porcentaje, que por dentro es un número cercano a 1. Con una sola regla, uno de los dos no se ve."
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
            "value": "Basta cambiar dónde empieza o acaba una de las reglas para que las series parezcan juntarse o separarse. No saques conclusiones del punto donde se cruzan."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/crear-un-gr%C3%A1fico-combinado-cf2c969a-b11e-4a62-bb8f-da021177452f",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas",
      "analisis-de-datos/excel/graficos/lineas",
      "analisis-de-datos/excel/libro-hojas-y-celdas/fechas-y-porcentajes"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. Fueron 15 grados y 20 litros. Cada cosa se mide con su regla, así que sus alturas no se comparan entre sí."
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
            "value": "La serie compra: sus números van de 0.02 a 0.05 y junto a las visitas serían una raya en el cero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "abril",
            "mayo",
            "junio"
          ],
          "descripcion": "Tres columnas de visitas que suben, 1000, 2000 y 3000. Una línea que baja del 5 % al 4 % y al 2 %, medida a la derecha.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "porcentaje": true,
          "secundario": true,
          "series": [
            {
              "nombre": "visitas",
              "valores": [
                1000,
                2000,
                3000
              ]
            },
            {
              "nombre": "compra",
              "valores": [
                0.05,
                0.04,
                0.02
              ]
            }
          ],
          "tipo": "combinado",
          "titulo": "Visitas y compra"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En mayo: 50 en abril, 80 en mayo y 60 en junio. El gráfico no lo dice a simple vista. La columna más alta es la de junio y el punto más alto de la línea, el de abril."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "gráfico combinado",
      "gráficos combinados",
      "eje secundario",
      "Combinado"
    ],
    "titulo": "Combinado y eje secundario"
  },
  "analisis-de-datos/excel/graficos/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Este gráfico cuenta las horas de estudio de tres días. ¿Cuántas series tiene y dónde lo ves? ¿Qué día se estudió más en la segunda semana que en la primera?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "lunes",
            "martes",
            "jueves"
          ],
          "descripcion": "Tres grupos de dos columnas. El lunes, 2 horas en la semana 1 y 1 en la semana 2. El martes, 1 y 2. El jueves, 3 y 3.",
          "ejes": {},
          "etiquetas": [],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "semana 1",
              "valores": [
                2,
                1,
                3
              ]
            },
            {
              "nombre": "semana 2",
              "valores": [
                1,
                2,
                3
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Horas de estudio"
        },
        "tipo": "grafica"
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
                "value": "gráfico"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (chart) es un dibujo de los números que hay en unas celdas. Cada número se convierte en una altura, un tamaño o una posición. El dibujo sigue unido a las celdas: si cambias un número, el dibujo cambia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Estas palabras salen en casi todos los gráficos:"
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
                        "value": "Eje"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (axis): una línea con marcas que sirve de regla. Lo normal es que uno lleve los números y el otro, lo que comparas."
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
                        "value": "Serie de datos"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (data series): unos números que se dibujan juntos. Lo normal es que sean los de una misma columna de la hoja y lleven el mismo color."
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
                        "value": "Leyenda"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (legend): la lista que dice qué significa cada color."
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
                        "value": "Haz clic en la pestaña Targets y después en A2. La tabla tiene tres columnas: month (mes), target (lo que se quería vender) y actual (lo que se vendió). Basta con elegir una celda: Excel usa la tabla entera."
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
              "count": 1,
              "description": "La hoja Targets. En la fila 2, enero de 2026 tiene 600 en target y 500 en actual. En la fila 3, febrero tiene 650 y 700. Está seleccionada A2.",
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
                      "selected": true,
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
                      "selected": false,
                      "value": "650"
                    },
                    {
                      "ref": "C3",
                      "selected": false,
                      "value": "700"
                    }
                  ],
                  "fija": false,
                  "number": 3
                }
              ],
              "selection": "A2",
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
                        "value": "En la pestaña Insertar (Insert) de la cinta, pulsa Gráficos recomendados (Recommended Charts):"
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
              "descripcion": "La pestaña Insertar elegida en la cinta. Debajo, resaltado, el botón Gráficos recomendados.",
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
                  "valor": "Gráficos recomendados"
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
                        "value": "Se abre el cuadro Insertar gráfico (Insert Chart). Pulsa arriba la pestaña Todos los gráficos (All Charts). A la izquierda, elige Columna (Column). En el centro hay una muestra grande del gráfico, la vista previa. Encima de ella hay unos dibujos pequeños: elige el primero, Columna agrupada (Clustered Column):"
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico con la pestaña Todos los gráficos elegida. En la lista de tipos, recortada en esta figura, está elegido Columna. El subtipo es Columna agrupada. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Columna",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Circular",
                    "Barra"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Columna agrupada"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
                        "value": "Pulsa Aceptar (OK). El gráfico queda encima de las celdas, como un papel suelto. Si tapa la tabla, arrástralo desde una zona blanca del propio gráfico."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Encima de las columnas pone Título del gráfico (Chart Title). Haz clic ahí, escribe Meta y venta y pulsa Entrar. Es posible que, mientras escribes, las letras solo se vean en la barra de fórmulas."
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
        "id": "analisis-de-datos/excel/graficos/definicion/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "categorias": [
                "2026-01-01",
                "2026-02-01"
              ],
              "descripcion": "Dos grupos de dos columnas. En enero, target llega a 600 y actual a 500. En febrero, target llega a 650 y actual a 700. Cinco números señalan el título, el eje vertical, el eje horizontal, una serie y la leyenda.",
              "ejes": {},
              "etiquetas": [],
              "horizontal": false,
              "partes": [
                "titulo",
                "eje-vertical",
                "eje-horizontal",
                "serie",
                "leyenda"
              ],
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
              "titulo": "Meta y venta"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La altura de cada columna se lee en el eje de la izquierda. Abajo está el mes: 2026-01-01 es enero y 2026-02-01, febrero."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Enero: la meta era 600 y se vendieron 500. No se llegó."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Febrero: la meta era 650 y se vendieron 700. Se superó."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Hay dos series, target y actual. La leyenda dice de qué color es cada una."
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
        "titulo": "Comparar metas y ventas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Llega una corrección: en febrero se vendieron 600, no 700. ¿Cuál de las cuatro columnas del gráfico cambia de número? ¿Se sigue llegando a la meta de febrero? Piénsalo. Después escribe 600 en C3 de Targets, pulsa Entrar y mira el gráfico."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, escribe otra vez 700 en C3. Borra el gráfico: haz clic en su borde y pulsa la tecla de suprimir (Supr)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "grafico",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Incluir la fila del total en el gráfico. Aquí se ha dibujado también la suma de las tres tiendas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "Norte",
            "Sur",
            "Este",
            "Total"
          ],
          "descripcion": "Cuatro columnas. Norte 20, Sur 14, Este 17 y Total 51. La del total es tan alta que las otras tres se ven pequeñas.",
          "ejes": {},
          "etiquetas": [],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "ventas",
              "valores": [
                20,
                14,
                17,
                51
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Ventas por tienda"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El total no es una tienda más: es la suma de las tres. Su columna encoge a las otras y cuesta ver sus diferencias."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para dejarlo fuera, no basta con elegir una celda, porque Excel usaría la tabla entera. Antes de insertar el gráfico, selecciona desde los encabezados hasta la última tienda, sin la fila del total."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres amigos apilan sus monedas, una pila al lado de otra. No hace falta contarlas para ver quién tiene más: es la pila más alta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "Rosa",
            "Iván",
            "Noa"
          ],
          "descripcion": "Tres columnas, una por amigo, tan altas como sus monedas. La de Rosa llega a 9, la de Iván a 4 y la de Noa a 6.",
          "ejes": {},
          "etiquetas": [],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "monedas",
              "valores": [
                9,
                4,
                6
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Monedas ahorradas"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A convertir una tabla de números en un dibujo y a nombrar sus partes."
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
            "value": "La hoja Targets (metas) guarda dos números por mes: cuánto se quería vender y cuánto se vendió. Para saber en qué meses se llegó a la meta, hay que leer los números y compararlos de dos en dos. Con dos meses es fácil. Con doce cansa, y es fácil saltarse uno."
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
            "value": "Escribe la pregunta antes de insertar el dibujo. Si no responde a ninguna, sobra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "A simple vista se ve quién gana. Para saber por cuánto, vuelve a la tabla."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/create-a-chart-from-start-to-finish",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos: lo dice la leyenda, semana 1 y semana 2. El martes, con 2 horas en lugar de 1. El lunes bajó y el jueves fue igual."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "botones": [],
          "categorias": [
            "2026-01-01",
            "2026-02-01"
          ],
          "descripcion": "El mismo gráfico con actual en 600 en febrero. En los dos meses, la columna de actual queda por debajo de la de target.",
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
                600
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Meta y venta"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo cambia la columna actual de febrero, de 700 a 600, sin tocar el gráfico. Ya no se llega: 600 es menos que 650."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel también ajusta el eje él solo: antes llegaba a 800 y ahora puede llegar a 700. Por eso las otras tres columnas se ven algo más altas, aunque valen lo mismo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "gráfico",
      "gráficos",
      "leyenda",
      "serie de datos",
      "Insertar gráfico",
      "Todos los gráficos"
    ],
    "titulo": "Gráficos"
  },
  "analisis-de-datos/excel/graficos/diagrama-de-pareto": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el gráfico anterior, ¿qué porcentaje marca la línea sobre Tarde y qué quiere decir?"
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
                "value": "diagrama de Pareto"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Pareto chart) junta dos dibujos:"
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
                    "value": "Columnas ordenadas de mayor a menor. Se leen a la izquierda."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una línea con el "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "porcentaje acumulado"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (cumulative percentage). Se lee a la derecha."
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
            "value": "El porcentaje acumulado dice qué parte del total llevas sumada al llegar a una columna, con ella incluida. Se calcula en tres pasos: suma esa columna y todas las de su izquierda, divide entre el total y multiplica por 100. En la última siempre es el 100 %."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla. No hace falta ordenarla:"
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
                "B"
              ],
              "count": 1,
              "description": "Una hoja con dos columnas desde A1, motivo y casos. Talla 60, Color 12, Roto 90, Otro 8 y Tarde 30.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "motivo"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "casos"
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
                      "value": "Talla"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "60"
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
                      "value": "Color"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "12"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "Roto"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "90"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "Otro"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "8"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "Tarde"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "30"
                    }
                  ],
                  "fija": false,
                  "number": 6
                }
              ],
              "selection": "A1",
              "sheet": "Hoja1"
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A la izquierda elige Histograma (Histogram). Excel guarda ahí el Pareto, aunque abajo lleva nombres y no tramos. Es el segundo de los dibujos que hay encima de la vista previa. Elígelo y pulsa Aceptar (OK)."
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Histograma y el subtipo es Pareto. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Histograma",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Histograma",
                    "Cascada"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Pareto"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/graficos/diagrama-de-pareto/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "categorias": [
                "Roto",
                "Talla",
                "Tarde",
                "Color",
                "Otro"
              ],
              "descripcion": "Cinco columnas de mayor a menor, Roto 90, Talla 60, Tarde 30, Color 12 y Otro 8. Una línea sube del 45 % al 75 %, al 90 %, al 96 % y al 100 %.",
              "ejes": {},
              "etiquetas": [
                "valor"
              ],
              "partes": [],
              "series": [
                {
                  "nombre": "Valor",
                  "valores": [
                    90,
                    60,
                    30,
                    12,
                    8
                  ]
                },
                {
                  "nombre": "Porcentaje acumulado",
                  "valores": [
                    0.45,
                    0.75,
                    0.9,
                    0.96,
                    1
                  ]
                }
              ],
              "tipo": "pareto",
              "titulo": "Título del gráfico"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Excel ha ordenado los motivos: primero Roto y después Talla."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En total hay 200 devoluciones. Roto y Talla juntos son 90 + 60 = 150."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La línea sobre Talla marca el 75 %, porque 150 ÷ 200 × 100 = 75."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Si arreglas esos dos motivos de cinco, quitas tres de cada cuatro devoluciones."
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
        "titulo": "Motivos de devolución"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Estas son las ventas de tres productos: Cable 400, Monitor 1200 y Mouse 500. Di en qué orden saldrán las columnas y calcula los tres porcentajes acumulados. Usa los tres pasos de la definición."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Compruébalo en la hoja nueva: escribe la tabla desde D1, haz clic en D1 e inserta otro Pareto. La línea no lleva escritos los porcentajes; mira si sus puntos quedan más o menos a la altura de los tuyos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "pareto",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Leer la línea como si fuera el porcentaje de cada motivo. Sobre Talla marca el 75 %, y es fácil decir que «el 75 % se devuelve por la talla». No es así: ese 75 % incluye también a Roto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber la parte de un solo motivo, usa su columna. La de Talla es 60 y el total, 200: 60 ÷ 200 × 100 = 30. Por la talla se devuelve el 30 %."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/diagrama-de-pareto",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vas a vaciar un trastero. Empiezas por la caja más grande y sigues con la segunda. Con dos cajas fuera ya has liberado casi todo el sitio; las demás apenas se notan."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "caja 1",
            "caja 2",
            "caja 3",
            "caja 4"
          ],
          "descripcion": "Cuatro columnas de mayor a menor. La caja 1 ocupa 6, la caja 2 ocupa 3 y las cajas 3 y 4, 1 cada una.",
          "ejes": {},
          "etiquetas": [],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "espacio",
              "valores": [
                6,
                3,
                1,
                1
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Espacio que ocupa cada caja"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A encontrar las pocas causas que explican la mayor parte de un problema."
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
            "value": "Los clientes devuelven pedidos por cinco motivos y no puedes arreglarlos todos a la vez. Quieres saber cuáles atacar primero y cuánto problema quitarías."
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
            "value": "Este dibujo ordena por tamaño, no por gravedad. Un motivo raro puede ser el más urgente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-ES/Excel/create-a-pareto-chart",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas",
      "analisis-de-datos/excel/graficos/combinado-y-eje-secundario",
      "analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El 90 %. Los tres primeros motivos, Roto, Talla y Tarde, son 90 + 60 + 30 = 180 de las 200 devoluciones: 180 ÷ 200 × 100 = 90."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "botones": [],
          "categorias": [
            "Monitor",
            "Mouse",
            "Cable"
          ],
          "descripcion": "Tres columnas, Monitor 1200, Mouse 500 y Cable 400. La línea sube del 57 % al 81 % y al 100 %.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Valor",
              "valores": [
                1200,
                500,
                400
              ]
            },
            {
              "nombre": "Porcentaje acumulado",
              "valores": [
                0.5714285714285714,
                0.8095238095238095,
                1
              ]
            }
          ],
          "tipo": "pareto",
          "titulo": "Ventas por producto"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Monitor, Mouse y Cable. El total es 2100."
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
                    "value": "Monitor: 1200 ÷ 2100 × 100 = 57.14, el 57 %."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Con Mouse: 1700 ÷ 2100 × 100 = 80.95, el 81 %."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Con Cable: 2100 ÷ 2100 × 100 = 100, el 100 %."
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
      "diagrama de Pareto",
      "diagramas de Pareto",
      "porcentaje acumulado",
      "Pareto"
    ],
    "titulo": "Diagrama de Pareto"
  },
  "analisis-de-datos/excel/graficos/dispersion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una frutería apunta la temperatura de cada día y los helados que vende. Un punto está en 30 hacia la derecha y 12 hacia arriba, con la temperatura en el eje de abajo. ¿Qué pasó ese día?"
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
                "value": "gráfico de dispersión"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (scatter chart) pone un punto por cada pareja de números. El primer número dice cuánto a la derecha va el punto y el segundo, cuánto arriba. Los dos ejes llevan números."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que se mira es la forma del conjunto. Si los puntos suben hacia la derecha, los dos números crecen a la vez. Si bajan, uno crece cuando el otro disminuye. Si no hay forma, no se ve relación."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. Los datos salen de la hoja de ventas (Sales), así que se copian."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Ve a esa hoja, selecciona F1:F9 y pulsa las teclas Ctrl y C a la vez para copiar. Vuelve a la hoja nueva, haz clic en A1 y pulsa Ctrl y V para pegar. Es unit_price, el precio de una unidad."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Vuelve a la hoja de ventas, copia E1:E9 y pégalo en B1 de la hoja nueva. Es quantity, la cantidad de unidades. La hoja queda así:"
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
                "B"
              ],
              "count": 1,
              "description": "Una hoja con dos columnas, unit_price y quantity, y ocho filas. 100 y 2, 300 y 1, 300 y 2, 100 y 3, 50 y 2, 50 y 4, 300 y 1, 50 y 2.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "unit_price"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "quantity"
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
                      "value": "100"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "2"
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
                      "value": "300"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "1"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "300"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "2"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "100"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "3"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "50"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "2"
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": "50"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "4"
                    }
                  ],
                  "fija": false,
                  "number": 7
                },
                {
                  "cells": [
                    {
                      "ref": "A8",
                      "selected": false,
                      "value": "300"
                    },
                    {
                      "ref": "B8",
                      "selected": false,
                      "value": "1"
                    }
                  ],
                  "fija": false,
                  "number": 8
                },
                {
                  "cells": [
                    {
                      "ref": "A9",
                      "selected": false,
                      "value": "50"
                    },
                    {
                      "ref": "B9",
                      "selected": false,
                      "value": "2"
                    }
                  ],
                  "fija": false,
                  "number": 9
                }
              ],
              "selection": "A1",
              "sheet": "Hoja1"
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A la izquierda elige X Y (Dispersión), en inglés X Y (Scatter). La primera columna da la posición hacia la derecha, X, y la segunda, la altura, Y. Elige el primer dibujo, el de puntos sueltos:"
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido X Y (Dispersión) y el subtipo es Dispersión. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "X Y (Dispersión)",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Circular",
                    "Barra",
                    "X Y (Dispersión)"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Dispersión"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
                        "value": "Pulsa Aceptar (OK). Nadie sabrá qué mide cada eje si no lo pones. Con el gráfico seleccionado, pulsa el botón + que sale a su derecha. Se abre una lista con las piezas del gráfico (Elementos de gráfico, Chart Elements). Marca Títulos del eje (Axis Titles):"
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
                "id": "excel-elementos-de-grafico",
                "nombre": "Excel · botón + de un gráfico",
                "plantilla": "\"boton\" \"elementos\" \"submenu\""
              },
              "descripcion": "El botón Elementos de gráfico y su lista, recortada. Están marcados Ejes, Títulos del eje y Título del gráfico. Leyenda está sin marcar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del gráfico seleccionado",
                  "elegido": null,
                  "en": "Chart Elements",
                  "es": "Elementos de gráfico",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "+ Elementos de gráfico"
                },
                {
                  "activa": null,
                  "area": "elementos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto al botón, con un cuadrito por elemento",
                  "elegido": null,
                  "en": "Elements",
                  "es": "Lista de elementos",
                  "id": "elementos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☑ Ejes",
                    "☑ Títulos del eje",
                    "☑ Título del gráfico",
                    "☐ Leyenda"
                  ]
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de un elemento, al pulsar su flecha ▸",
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Aparecen dos textos que dicen Título del eje. Haz clic en el de abajo, escribe Precio y pulsa Entrar. Haz lo mismo con el de la izquierda y escribe Cantidad."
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
        "id": "analisis-de-datos/excel/graficos/dispersion/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "descripcion": "Seis puntos visibles. Con precio 50 hay puntos en 2 y 4 unidades. Con precio 100, en 2 y 3. Con precio 300, en 1 y 2.",
              "ejes": {
                "horizontal": "Precio",
                "vertical": "Cantidad"
              },
              "etiquetas": [],
              "partes": [],
              "puntos": [
                [
                  100,
                  2
                ],
                [
                  300,
                  1
                ],
                [
                  300,
                  2
                ],
                [
                  100,
                  3
                ],
                [
                  50,
                  2
                ],
                [
                  50,
                  4
                ],
                [
                  300,
                  1
                ],
                [
                  50,
                  2
                ]
              ],
              "tendencia": false,
              "tipo": "dispersion",
              "titulo": "quantity"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A la izquierda, lo barato, hay pedidos de hasta 4 unidades. A la derecha, con precio 300, nadie pide más de 2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Hay ocho pedidos y solo se ven seis puntos. Dos parejas se repiten, 300 con 1 y 50 con 2, y un punto tapa a otro igual."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Parece que lo caro se pide menos, pero ocho pedidos son muy pocos para asegurarlo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Arriba pone quantity, el encabezado de la segunda columna. Puedes hacer clic ahí y escribir otro título."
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
        "titulo": "Precio y cantidad"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cinco estudiantes apuntan sus horas de estudio y su nota. Escribe la tabla en la hoja nueva, desde D1. Haz clic en D1 e inserta otro gráfico de dispersión. ¿Qué forma tienen los puntos? ¿Cuál se sale de esa forma?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "D",
            "E"
          ],
          "count": 1,
          "description": "Una hoja con dos columnas desde D1, horas y nota. 1 y 3, 2 y 5, 4 y 7, 5 y 9, 6 y 2.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "D1",
                  "selected": true,
                  "value": "horas"
                },
                {
                  "ref": "E1",
                  "selected": false,
                  "value": "nota"
                }
              ],
              "fija": false,
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "D2",
                  "selected": false,
                  "value": "1"
                },
                {
                  "ref": "E2",
                  "selected": false,
                  "value": "3"
                }
              ],
              "fija": false,
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "D3",
                  "selected": false,
                  "value": "2"
                },
                {
                  "ref": "E3",
                  "selected": false,
                  "value": "5"
                }
              ],
              "fija": false,
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "D4",
                  "selected": false,
                  "value": "4"
                },
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "7"
                }
              ],
              "fija": false,
              "number": 4
            },
            {
              "cells": [
                {
                  "ref": "D5",
                  "selected": false,
                  "value": "5"
                },
                {
                  "ref": "E5",
                  "selected": false,
                  "value": "9"
                }
              ],
              "fija": false,
              "number": 5
            },
            {
              "cells": [
                {
                  "ref": "D6",
                  "selected": false,
                  "value": "6"
                },
                {
                  "ref": "E6",
                  "selected": false,
                  "value": "2"
                }
              ],
              "fija": false,
              "number": 6
            }
          ],
          "selection": "D1",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "grafico-de-dispersion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir Línea en lugar de X Y (Dispersión). Con los mismos datos sale esto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8"
          ],
          "descripcion": "Dos líneas sobre los números del 1 al 8. La de unit_price sube y baja entre 50 y 300. La de quantity está pegada al cero.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "unit_price",
              "valores": [
                100,
                300,
                300,
                100,
                50,
                50,
                300,
                50
              ]
            },
            {
              "nombre": "quantity",
              "valores": [
                2,
                1,
                2,
                3,
                2,
                4,
                1,
                2
              ]
            }
          ],
          "tipo": "lineas",
          "titulo": "Título del gráfico"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel ha dibujado una línea por columna. Abajo no está el precio, sino el orden: 1 es el primer pedido y 8, el último. Las parejas se han perdido."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/dispersion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el suelo de una plaza hay baldosas. Todos salen de la misma esquina. Le dices a cada persona: camina hacia la derecha tantos pasos como años tienes y, después, hacia el fondo tantos como hermanos tienes. Desde un balcón, el fondo se ve arriba. Miras si los mayores acaban más arriba."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Seis puntos, uno por persona. Los de la izquierda, con 8 y 10 años, están abajo, con 1 y 0 hermanos. Los de la derecha, con 62 y 70 años, están arriba, con 5 y 4.",
          "ejes": {
            "horizontal": "años",
            "vertical": "hermanos"
          },
          "etiquetas": [],
          "partes": [],
          "puntos": [
            [
              8,
              1
            ],
            [
              10,
              0
            ],
            [
              30,
              2
            ],
            [
              45,
              3
            ],
            [
              62,
              5
            ],
            [
              70,
              4
            ]
          ],
          "tendencia": false,
          "tipo": "dispersion",
          "titulo": "Personas en la plaza"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A dibujar parejas de números para ver si se mueven juntos."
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
            "value": "Sospechas que, cuando un producto es caro, la gente compra menos unidades. Cada pedido tiene los dos números, el precio y la cantidad. Quieres ver los dos a la vez, pedido por pedido."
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
            "value": "Que dos cosas se muevan juntas no demuestra que una cause la otra. Puede haber una tercera detrás de las dos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/present-your-data-in-a-scatter-chart-or-a-line-chart",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hizo 30 grados y se vendieron 12 helados. Primero se lee el eje de abajo y después, el de la izquierda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "botones": [],
          "descripcion": "Cuatro puntos suben hacia la derecha, de 1 hora con un 3 a 5 horas con un 9. El quinto está abajo a la derecha, 6 horas con un 2.",
          "ejes": {
            "horizontal": "Horas",
            "vertical": "Nota"
          },
          "etiquetas": [],
          "partes": [],
          "puntos": [
            [
              1,
              3
            ],
            [
              2,
              5
            ],
            [
              4,
              7
            ],
            [
              5,
              9
            ],
            [
              6,
              2
            ]
          ],
          "tendencia": false,
          "tipo": "dispersion",
          "titulo": "nota"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuatro puntos suben: con más horas, más nota. Se sale quien estudió 6 horas y sacó un 2. El gráfico no dice por qué; dice a quién preguntar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "gráfico de dispersión",
      "gráficos de dispersión",
      "Títulos del eje"
    ],
    "titulo": "Dispersión"
  },
  "analisis-de-datos/excel/graficos/graficos-dinamicos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tabla dinámica tiene canal en Filas y muestra dos grupos. En la tabla, no en el gráfico, pones un filtro que deja solo uno. ¿Cuántas columnas quedan en su gráfico dinámico?"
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
                "value": "gráfico dinámico"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (PivotChart) es un gráfico unido a una tabla dinámica. Los grupos del área Filas forman el eje de abajo y los cálculos del área Valores, las alturas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La unión va en los dos sentidos. Si filtras o cambias campos en el gráfico, cambia la tabla dinámica, y al revés."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No todos los dibujos valen. Un gráfico dinámico puede ser de columnas, barras, líneas o circular, pero no de dispersión."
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
                        "value": "Ve a la hoja Resumen, la de la ficha «Tablas dinámicas», y haz clic en A4. La tabla dinámica debe estar así, con status en Filas, la suma de amount en Valores y ningún filtro:"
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
              "descripcion": "La hoja Resumen con la tabla dinámica en A3:B7. Cancelled 600, completed 1200, pending 300 y Total general 2100. Está seleccionada A4.",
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Insertar (Insert) de la cinta, pulsa Gráfico dinámico (PivotChart). Si se abre una lista, elige la primera opción, que se llama igual."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el cuadro, elige Columna (Column) y el primer dibujo, Columna agrupada. Pulsa Aceptar (OK)."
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
        "id": "analisis-de-datos/excel/graficos/graficos-dinamicos/1",
        "resultado": [
          {
            "datos": {
              "botones": [
                "Suma de amount",
                "status ▾"
              ],
              "categorias": [
                "cancelled",
                "completed",
                "pending"
              ],
              "descripcion": "Tres columnas. Cancelled 600, completed 1200 y pending 300. El gráfico lleva dos botones grises, Suma de amount y status con una flecha.",
              "ejes": {},
              "etiquetas": [],
              "horizontal": false,
              "partes": [],
              "porcentaje": false,
              "series": [
                {
                  "nombre": "Total",
                  "valores": [
                    600,
                    1200,
                    300
                  ]
                }
              ],
              "tipo": "columnas",
              "titulo": "Total"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Cada grupo de la tabla dinámica es una columna. La fila Total general no se dibuja."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Arriba pone Total, y quizá también en una leyenda. Es el nombre que Excel da a la serie, no la suma de todo."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Los botones grises son los campos que usa el gráfico. El que lleva flecha sirve para filtrar."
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
                "value": "Prueba el filtro. Pulsa status ▾ en el gráfico, deja marcado solo completed (completados) y pulsa Aceptar:"
              }
            ],
            "tipo": "texto"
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
              "descripcion": "El menú que abre el botón status del gráfico. En la lista de valores, resaltada, solo completed está marcado. Abajo está elegido Aceptar.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "orden",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del menú",
                  "elegido": null,
                  "en": "Sort",
                  "es": "Ordenar",
                  "id": "orden",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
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
                  "diagrama": false,
                  "donde": "debajo de las opciones de orden",
                  "elegido": null,
                  "en": "Clear Filter",
                  "es": "Borrar filtro",
                  "id": "borrar",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "condiciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del menú",
                  "elegido": null,
                  "en": "Column filters",
                  "es": "Filtros de la columna",
                  "id": "condiciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Filtros de texto ▸"
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del menú, al elegir los filtros de la columna",
                  "elegido": null,
                  "en": "Conditions",
                  "es": "Condiciones",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo, con una casilla por valor",
                  "elegido": null,
                  "en": "List of values",
                  "es": "Lista de valores",
                  "id": "valores",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "■ (Seleccionar todo)",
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
                  "diagrama": false,
                  "donde": "abajo del menú",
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
                "value": "El gráfico se queda con una columna:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "botones": [
                "Suma de amount",
                "status ▾"
              ],
              "categorias": [
                "completed"
              ],
              "descripcion": "Una sola columna, completed, con 1200. Siguen los dos botones.",
              "ejes": {},
              "etiquetas": [],
              "horizontal": false,
              "partes": [],
              "porcentaje": false,
              "series": [
                {
                  "nombre": "Total",
                  "valores": [
                    1200
                  ]
                }
              ],
              "tipo": "columnas",
              "titulo": "Total"
            },
            "tipo": "grafica"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Mira ahora la tabla dinámica; si el gráfico la tapa, arrástralo. También se ha quedado con completed, y su Total general dice 1200."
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
            "value": "Sin filtros puestos, haz que el gráfico muestre las ventas por canal en lugar de por estado. Haz clic en el gráfico y usa el panel de la derecha, que ahora se llama Campos de gráfico dinámico (PivotChart Fields). En él, las filas pueden llamarse eje (Axis). ¿Qué dos cuadritos cambias? ¿Qué columnas salen?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, vuelve a marcar status y quita channel, para dejar Resumen como estaba. Borra el gráfico: haz clic en su borde y pulsa la tecla de suprimir (Supr). La tabla dinámica se queda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "grafico-dinamico",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que el filtro del gráfico solo afecta al gráfico. Filtras completed para una presentación, guardas el archivo y otra persona copia 1200 de la tabla dinámica como si fuera la venta de todos los estados. Los datos de Sales siguen enteros, pero el resumen no."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quita el filtro al acabar: pulsa status ▾ y elige Borrar filtro de \"status\" (Clear Filter From \"status\"). Vuelven las tres columnas y el total de 2100."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/graficos-dinamicos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ana y Luis comparten en el teléfono la lista de la compra: leche, pan y huevos. Luis quita el pan en su teléfono y desaparece también en el de Ana. Si lo hubiera quitado Ana, habría pasado lo mismo. No son dos listas, es una sola vista en dos sitios."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las dos pantallas después de quitar el pan. En el teléfono de Luis quedan leche y huevos. En el de Ana, también leche y huevos.",
          "operacion": "quitar el pan en uno lo quita en los dos",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "comprar",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "leche"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "huevos"
                  }
                ]
              ],
              "nombre": "teléfono de Luis"
            },
            {
              "columnas": [
                {
                  "nombre": "comprar",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "leche"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "huevos"
                  }
                ]
              ],
              "nombre": "teléfono de Ana"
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
            "value": "A dibujar una tabla dinámica y a cambiar lo que enseña desde el propio dibujo."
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
            "value": "Presentas las ventas por estado y alguien pide verlas por canal. Con un gráfico normal tendrías que preparar otra tabla y dibujarla. Quieres cambiar la pregunta y que el dibujo te siga."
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
            "value": "Si necesitas dos dibujos con filtros distintos, crea dos tablas dinámicas, una para cada uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/get-started/create-a-pivotchart",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion",
      "analisis-de-datos/excel/ordenar-y-filtrar/definicion",
      "analisis-de-datos/excel/graficos/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una. El filtro se ha puesto en la tabla, pero el gráfico está unido a ella y enseña los mismos grupos."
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
            "value": "Quitas la marca de status (estado) y marcas channel (canal). El dibujo cambia solo:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [
            "Suma de amount",
            "channel ▾"
          ],
          "categorias": [
            "Online",
            "Store"
          ],
          "descripcion": "Dos columnas. Online 1400 y Store 700. Los botones son Suma de amount y channel con una flecha.",
          "ejes": {},
          "etiquetas": [],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "Total",
              "valores": [
                1400,
                700
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Total"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Online suma 1400 y Store, 700. Juntas son 2100, como antes: son los mismos pedidos repartidos de otra manera."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "gráfico dinámico",
      "gráficos dinámicos",
      "Campos de gráfico dinámico"
    ],
    "titulo": "Gráficos dinámicos"
  },
  "analisis-de-datos/excel/graficos/histograma-pareto-y-caja": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un histograma tiene los tramos [0, 10] y (10, 20]. Estos son los números: 0, 10, 11, 20, 7. ¿Cuántos hay en cada tramo?"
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
                "value": "histograma"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (histogram) reparte los números en tramos seguidos, todos igual de anchos, y dibuja una columna por tramo. La altura es cuántos números han caído en ese tramo. En Excel, el primer tramo empieza en el número más pequeño."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel escribe cada tramo con un corchete o un paréntesis en cada lado. El corchete quiere decir «este número entra» y el paréntesis, «este número no entra»:"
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
                    "value": "[100, 300] va de 100 a 300, con los dos dentro."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "(300, 500] va desde después de 300 hasta 500. El 300 ya está contado en el tramo anterior."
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
            "value": "Las columnas van pegadas porque los tramos van uno a continuación del otro. Si ves un hueco, es un tramo sin números."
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
                        "value": "Haz clic en la pestaña Sales (ventas) y selecciona I1:I9. Es amount, el importe de cada pedido. Esta vez no basta con elegir una celda: la tabla tiene nueve columnas y solo quieres una."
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
                "G",
                "H",
                "I"
              ],
              "count": 9,
              "description": "Las columnas status, channel y amount de la hoja Sales. Está seleccionado I1:I9, el encabezado amount y los ocho importes, 200, 300, 600, 300, 100, 200, 300 y 100.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "G1",
                      "selected": false,
                      "value": "status"
                    },
                    {
                      "ref": "H1",
                      "selected": false,
                      "value": "channel"
                    },
                    {
                      "ref": "I1",
                      "selected": true,
                      "value": "amount"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "G2",
                      "selected": false,
                      "value": "completed"
                    },
                    {
                      "ref": "H2",
                      "selected": false,
                      "value": "Online"
                    },
                    {
                      "ref": "I2",
                      "selected": true,
                      "value": "200"
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "G3",
                      "selected": false,
                      "value": "completed"
                    },
                    {
                      "ref": "H3",
                      "selected": false,
                      "value": "Store"
                    },
                    {
                      "ref": "I3",
                      "selected": true,
                      "value": "300"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "G4",
                      "selected": false,
                      "value": "cancelled"
                    },
                    {
                      "ref": "H4",
                      "selected": false,
                      "value": "Online"
                    },
                    {
                      "ref": "I4",
                      "selected": true,
                      "value": "600"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "G5",
                      "selected": false,
                      "value": "completed"
                    },
                    {
                      "ref": "H5",
                      "selected": false,
                      "value": "Online"
                    },
                    {
                      "ref": "I5",
                      "selected": true,
                      "value": "300"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "G6",
                      "selected": false,
                      "value": "completed"
                    },
                    {
                      "ref": "H6",
                      "selected": false,
                      "value": "Store"
                    },
                    {
                      "ref": "I6",
                      "selected": true,
                      "value": "100"
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "G7",
                      "selected": false,
                      "value": "completed"
                    },
                    {
                      "ref": "H7",
                      "selected": false,
                      "value": "Online"
                    },
                    {
                      "ref": "I7",
                      "selected": true,
                      "value": "200"
                    }
                  ],
                  "fija": false,
                  "number": 7
                },
                {
                  "cells": [
                    {
                      "ref": "G8",
                      "selected": false,
                      "value": "pending"
                    },
                    {
                      "ref": "H8",
                      "selected": false,
                      "value": "Store"
                    },
                    {
                      "ref": "I8",
                      "selected": true,
                      "value": "300"
                    }
                  ],
                  "fija": false,
                  "number": 8
                },
                {
                  "cells": [
                    {
                      "ref": "G9",
                      "selected": false,
                      "value": "completed"
                    },
                    {
                      "ref": "H9",
                      "selected": false,
                      "value": "Online"
                    },
                    {
                      "ref": "I9",
                      "selected": true,
                      "value": "100"
                    }
                  ],
                  "fija": false,
                  "number": 9
                }
              ],
              "selection": "I1:I9",
              "sheet": "Sales"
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
                        "value": "En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Histograma (Histogram), el primer dibujo, y pulsa Aceptar (OK):"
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Histograma y el subtipo también es Histograma. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Histograma",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Histograma",
                    "Cascada"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Histograma"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
                        "value": "Excel elige él solo el ancho de los tramos. Para decidirlo tú, haz doble clic en los rótulos de abajo. En el panel de la derecha, elige Ancho del rango (Bin Width), escribe 200 y pulsa Entrar. Aquí, rango quiere decir tramo, no un grupo de celdas:"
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
                "id": "excel-panel-de-formato",
                "nombre": "Excel · panel de formato de un gráfico",
                "plantilla": "\"titulo\" \"seccion\" \"opciones\""
              },
              "descripcion": "El panel Dar formato a eje, en su sección Opciones del eje. Está elegido Ancho del rango, con 200 escrito. Automático y Número de rangos están sin elegir.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel, a la derecha de la hoja",
                  "elegido": null,
                  "en": "Pane Title",
                  "es": "Título del panel",
                  "id": "titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Dar formato a eje"
                },
                {
                  "activa": null,
                  "area": "seccion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del título",
                  "elegido": null,
                  "en": "Section",
                  "es": "Sección",
                  "id": "seccion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Opciones del eje"
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "dentro de la sección",
                  "elegido": null,
                  "en": "Options",
                  "es": "Opciones",
                  "id": "opciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "○ Automático",
                    "◉ Ancho del rango: 200",
                    "○ Número de rangos"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/graficos/histograma-pareto-y-caja/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "categorias": [
                "[100, 300]",
                "(300, 500]",
                "(500, 700]"
              ],
              "descripcion": "Tres tramos de 200. De 100 a 300 hay 7 pedidos, de más de 300 a 500 no hay ninguno y de más de 500 a 700 hay 1.",
              "ejes": {},
              "etiquetas": [
                "valor"
              ],
              "partes": [],
              "series": [
                {
                  "nombre": "Cuenta",
                  "valores": [
                    7,
                    0,
                    1
                  ]
                }
              ],
              "tipo": "histograma",
              "titulo": "Título del gráfico"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El primer tramo empieza en 100, el importe más pequeño. Siete de los ocho pedidos valen entre 100 y 300."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El tramo (300, 500] está vacío: ningún pedido cae ahí."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El pedido de 600 está solo a la derecha."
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
                "value": "Las alturas suman 8, los ocho pedidos. Los números de encima de las columnas se añaden en el botón + del gráfico, con Etiquetas de datos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Tamaño de los pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Estos son los minutos que esperaron diez clientes: 5, 8, 12, 14, 15, 17, 19, 24, 25 y 33. El más pequeño es 5 y quieres tramos de 10. Escribe los tramos, con sus corchetes y paréntesis, y cuenta cuántos hay en cada uno."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra el gráfico de Sales: haz clic en su borde y pulsa la tecla de suprimir (Supr)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "histograma",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elegir tramos tan anchos que lo esconden todo. Con 600 de ancho, los ocho pedidos caen juntos:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "[100, 700]"
          ],
          "descripcion": "Un solo tramo, de 100 a 700, con los 8 pedidos.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Cuenta",
              "valores": [
                8
              ]
            }
          ],
          "tipo": "histograma",
          "titulo": "Título del gráfico"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una sola columna no dice nada. Tampoco sirven tramos muy estrechos, que dejan casi una columna por pedido. Prueba dos o tres anchos antes de quedarte con uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/histograma-pareto-y-caja",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una fiesta hay tres mesas: hasta 10 años, de 11 a 20 y de 21 a 30. Cada invitado se sienta en la suya. Al final no miras los nombres; cuentas las sillas ocupadas de cada mesa."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "hasta 10",
            "de 11 a 20",
            "de 21 a 30"
          ],
          "descripcion": "Tres columnas, una por mesa. Hasta 10 años hay 5 invitados, de 11 a 20 hay 2 y de 21 a 30 hay 1.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "invitados",
              "valores": [
                5,
                2,
                1
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Invitados por mesa"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A ver qué tamaños son los más frecuentes en una lista de números."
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
            "value": "¿Cómo son tus pedidos: casi todos pequeños, casi todos grandes, o de todo un poco? Un gráfico con una columna por pedido no contesta. Con mil pedidos tendría mil columnas."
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
            "value": "Aquí no hay productos ni personas, solo cantidades agrupadas por tamaño. Si abajo pondrías nombres, no es este dibujo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/crear-un-histograma-85680173-064b-4024-b39d-80f17ff2f4e8",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres en el primero: 0, 7 y 10. Dos en el segundo: 11 y 20. El 10 se cuenta en el primero, porque ahí lleva corchete y en el segundo, paréntesis."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "botones": [],
          "categorias": [
            "[5, 15]",
            "(15, 25]",
            "(25, 35]"
          ],
          "descripcion": "Tres tramos de 10. De 5 a 15 hay 5 clientes, de más de 15 a 25 hay 4 y de más de 25 a 35 hay 1.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Cuenta",
              "valores": [
                5,
                4,
                1
              ]
            }
          ],
          "tipo": "histograma",
          "titulo": "Minutos de espera"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "[5, 15] tiene 5, contando el 15. (15, 25] tiene 4, contando el 25. (25, 35] tiene 1. En total, 10."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "histograma",
      "histogramas",
      "Ancho del rango"
    ],
    "titulo": "Histograma"
  },
  "analisis-de-datos/excel/graficos/lineas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿En cuál de estos dos casos usarías líneas? El total de visitas de cuatro ciudades distintas, o la temperatura de una sala medida cada hora."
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
                "value": "gráfico de líneas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (line chart) pone un punto por cada número y une los puntos en orden. Lo que se lee es la inclinación de la raya: si sube, el número crece; si es plana, no cambia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La dirección que sigue la raya en conjunto se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "tendencia"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (trend)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sirve cuando el eje de abajo tiene un orden y los pasos son iguales, como los días o los meses. Como no se comparan longitudes, el eje de los números no tiene que empezar en cero. Míralo de todos modos: si la regla va de 100 a 104, una subida de 2 parece enorme."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla. Enero y febrero son las ventas de la hoja de metas (Targets); los otros cuatro meses son inventados."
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
                "B"
              ],
              "count": 1,
              "description": "Una hoja con dos columnas desde A1, mes y ventas. Enero 500, febrero 700, marzo 650, abril 800, mayo 900 y junio 1100.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "mes"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "ventas"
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
                      "value": "enero"
                    },
                    {
                      "ref": "B2",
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
                      "value": "febrero"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "700"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "marzo"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "650"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "abril"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "800"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "mayo"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "900"
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": "junio"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "1100"
                    }
                  ],
                  "fija": false,
                  "number": 7
                }
              ],
              "selection": "A1",
              "sheet": "Hoja1"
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
                        "value": "Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A la izquierda elige Línea (Line). Encima de la vista previa, elige Línea con marcadores (Line with Markers), la que lleva un punto en cada número. Al dejar el ratón encima de un dibujo se ve su nombre."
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
                "id": "excel-insertar-grafico",
                "nombre": "Excel · Insertar gráfico",
                "plantilla": "\"titulo\" \"pestanas\" \"tipos\" \"subtipo\" \"series\" \"botones\""
              },
              "descripcion": "El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Línea y el subtipo es Línea con marcadores. Abajo está elegido Aceptar.",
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
                  "valor": "Insertar gráfico"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos los gráficos",
                  "en": "Dialog Tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Gráficos recomendados",
                    "Todos los gráficos"
                  ]
                },
                {
                  "activa": null,
                  "area": "tipos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda del cuadro",
                  "elegido": "Línea",
                  "en": "Chart Types",
                  "es": "Tipos de gráfico",
                  "id": "tipos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Columna",
                    "Línea",
                    "Circular",
                    "Barra"
                  ]
                },
                {
                  "activa": null,
                  "area": "subtipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la vista previa",
                  "elegido": null,
                  "en": "Chart Subtype",
                  "es": "Subtipo",
                  "id": "subtipo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Línea con marcadores"
                },
                {
                  "activa": null,
                  "area": "series",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la vista previa",
                  "elegido": null,
                  "en": "Chart type for each series",
                  "es": "Tipo de cada serie",
                  "id": "series",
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
        "id": "analisis-de-datos/excel/graficos/lineas/1",
        "resultado": [
          {
            "datos": {
              "botones": [],
              "categorias": [
                "enero",
                "febrero",
                "marzo",
                "abril",
                "mayo",
                "junio"
              ],
              "descripcion": "Una línea con seis puntos. Sube de 500 a 700, baja a 650 en marzo y después sube cada mes, a 800, 900 y 1100.",
              "ejes": {},
              "etiquetas": [],
              "partes": [],
              "porcentaje": false,
              "series": [
                {
                  "nombre": "ventas",
                  "valores": [
                    500,
                    700,
                    650,
                    800,
                    900,
                    1100
                  ]
                }
              ],
              "tipo": "lineas",
              "titulo": "ventas"
            },
            "tipo": "grafica"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La tendencia es a subir: de 500 en enero a 1100 en junio."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Marzo es la única bajada, de 700 a 650."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Hay dos tramos igual de inclinados, los que llegan a febrero y a junio. En cada uno se sube 200."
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
        "titulo": "Ventas de seis meses"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Estas son las visitas de dos tiendas, de lunes a viernes. Antes de dibujarlas, ¿entre qué dos días pasa Norte a tener más visitas que Sur? Compruébalo en la hoja nueva: escribe la tabla desde D1, haz clic en D1 e inserta otro gráfico de Línea con marcadores."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "D",
            "E",
            "F"
          ],
          "count": 1,
          "description": "Una hoja con tres columnas desde D1, día, Norte y Sur. Lunes 10 y 16, martes 12 y 15, miércoles 14 y 13, jueves 15 y 12, viernes 17 y 11.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "D1",
                  "selected": true,
                  "value": "día"
                },
                {
                  "ref": "E1",
                  "selected": false,
                  "value": "Norte"
                },
                {
                  "ref": "F1",
                  "selected": false,
                  "value": "Sur"
                }
              ],
              "fija": false,
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "D2",
                  "selected": false,
                  "value": "lun"
                },
                {
                  "ref": "E2",
                  "selected": false,
                  "value": "10"
                },
                {
                  "ref": "F2",
                  "selected": false,
                  "value": "16"
                }
              ],
              "fija": false,
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "D3",
                  "selected": false,
                  "value": "mar"
                },
                {
                  "ref": "E3",
                  "selected": false,
                  "value": "12"
                },
                {
                  "ref": "F3",
                  "selected": false,
                  "value": "15"
                }
              ],
              "fija": false,
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "D4",
                  "selected": false,
                  "value": "mié"
                },
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "14"
                },
                {
                  "ref": "F4",
                  "selected": false,
                  "value": "13"
                }
              ],
              "fija": false,
              "number": 4
            },
            {
              "cells": [
                {
                  "ref": "D5",
                  "selected": false,
                  "value": "jue"
                },
                {
                  "ref": "E5",
                  "selected": false,
                  "value": "15"
                },
                {
                  "ref": "F5",
                  "selected": false,
                  "value": "12"
                }
              ],
              "fija": false,
              "number": 5
            },
            {
              "cells": [
                {
                  "ref": "D6",
                  "selected": false,
                  "value": "vie"
                },
                {
                  "ref": "E6",
                  "selected": false,
                  "value": "17"
                },
                {
                  "ref": "F6",
                  "selected": false,
                  "value": "11"
                }
              ],
              "fija": false,
              "number": 6
            }
          ],
          "selection": "D1",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "grafico-de-lineas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Borrar la fila de un mes que no tiene dato. Si abril se quedó sin apuntar y quitas su fila, la raya une marzo con mayo y nadie nota que falta un mes. Deja la fila con el mes escrito y el número en blanco:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "enero",
            "febrero",
            "marzo",
            "abril",
            "mayo",
            "junio"
          ],
          "descripcion": "La misma línea con abril sin punto. La raya se corta después de marzo y vuelve a empezar en mayo, en 900.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "ventas",
              "valores": [
                500,
                700,
                650,
                null,
                900,
                1100
              ]
            }
          ],
          "tipo": "lineas",
          "titulo": "ventas"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Ahora el corte avisa de que falta abril. Un cero sería peor: diría que ese mes no se vendió nada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/lineas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la pared marcas la altura de una niña en cada cumpleaños. Si unes las marcas con una raya, la raya cuenta cómo creció: donde sube mucho, creció mucho."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "5 años",
            "6 años",
            "7 años",
            "8 años"
          ],
          "descripcion": "Una línea con cuatro puntos que siempre sube. Va de 108 a 114, a 120 y a 131. El último tramo es el que más sube.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "minimo": 100,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "altura",
              "valores": [
                108,
                114,
                120,
                131
              ]
            }
          ],
          "tipo": "lineas",
          "titulo": "Altura en centímetros"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A ver cómo cambia un número a lo largo del tiempo."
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
            "value": "Tienes las ventas de seis meses. Con columnas se ve qué mes fue el mejor. Pero tu pregunta es otra: si las ventas suben, bajan o se han estancado."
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
            "value": "Si la raya sola ya cuenta la historia, has elegido bien el dibujo. Para saber si el cambio es grande o pequeño, mira los números."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/present-your-data-in-a-scatter-chart-or-a-line-chart",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la temperatura: las horas tienen un orden y van de una en una. Las ciudades no tienen un orden, y unirlas con una raya parecería decir que una se convierte en otra. Para ellas, barras o columnas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "botones": [],
          "categorias": [
            "lun",
            "mar",
            "mié",
            "jue",
            "vie"
          ],
          "descripcion": "Dos líneas que se cruzan. Norte sube de 10 a 17 y Sur baja de 16 a 11. El cruce está entre el martes y el miércoles.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "Norte",
              "valores": [
                10,
                12,
                14,
                15,
                17
              ]
            },
            {
              "nombre": "Sur",
              "valores": [
                16,
                15,
                13,
                12,
                11
              ]
            }
          ],
          "tipo": "lineas",
          "titulo": "Visitas"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Entre el martes y el miércoles. El martes Norte tiene 12 y Sur, 15; el miércoles, 14 y 13. Ahí se cruzan las rayas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "gráfico de líneas",
      "gráficos de líneas",
      "tendencia",
      "Línea con marcadores"
    ],
    "titulo": "Líneas"
  },
  "analisis-de-datos/excel/graficos/minigraficos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mirando solo la rayita de Sur, sin los números, ¿puedes decir si abril fue mejor que marzo? ¿Y cuánto se vendió en abril?"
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
                "value": "minigráfico"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (sparkline) es un dibujo pequeño que va dentro de una celda, detrás de lo que haya escrito en ella. Resume unos cuantos números, casi siempre los de su fila. Cambia si cambian los números."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No lleva título, ejes ni números. Enseña la forma, no las cantidades. Hay de tres tipos: de línea (Line), de columna (Column) y de ganancias o pérdidas (Win/Loss), que solo dice si cada número es positivo o negativo."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla:"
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
              "descripcion": "Una hoja con las ventas de dos zonas en cuatro meses. Sur 10, 12, 15 y 19. Este 40, 38, 41 y 39. Está seleccionado F2:F3, dos celdas vacías a la derecha.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D",
                  "E",
                  "F"
                ],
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
                        "selected": false,
                        "tabla": null,
                        "value": "zona"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "ene"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "feb"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "mar"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": null,
                        "value": "abr"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F1",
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
                        "value": "Sur"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": false,
                        "tabla": null,
                        "value": "19"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F2",
                        "selected": true,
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
                        "value": "Este"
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
                        "value": "38"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "41"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": false,
                        "tabla": null,
                        "value": "39"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F3",
                        "selected": true,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "F2:F3",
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
                  "valor": "F2"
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
                  "valor": " "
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
                  "propio": true,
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
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Selecciona F2:F3, las celdas donde irán los dibujos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Insertar (Insert) de la cinta, busca el grupo Minigráficos (Sparklines), a la derecha de los gráficos, y pulsa Línea (Line)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el cuadro, haz clic en el primer campo, Rango de datos, y escribe B2:E3, los números de las dos zonas. En el segundo, el de la ubicación, ya están las celdas que elegiste. Excel las escribe con el signo $:"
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
                "id": "excel-crear-minigraficos",
                "nombre": "Excel · Crear grupo Minigráfico",
                "plantilla": "\"titulo\" \"rango\" \"ubicacion\" \"botones\""
              },
              "descripcion": "El cuadro Crear grupo Minigráfico. El rango de datos es B2:E3 y la ubicación, F2:F3 con el signo $ delante de cada letra y cada número. Está elegido Aceptar.",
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
                  "valor": "Crear grupo Minigráfico"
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
                  "en": "Data Range",
                  "es": "Rango de datos",
                  "id": "rango-de-datos",
                  "prefijo": "Rango de datos:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B2:E3"
                },
                {
                  "activa": null,
                  "area": "ubicacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del rango de datos",
                  "elegido": null,
                  "en": "Location Range",
                  "es": "Ubicación",
                  "id": "ubicacion",
                  "prefijo": "Ubicación:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "$F$2:$F$3"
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
                        "value": "Pulsa Aceptar (OK)."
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
        "id": "analisis-de-datos/excel/graficos/minigraficos/1",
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
              "descripcion": "La misma tabla con una rayita al final de cada fila. La de Sur sube sin parar. La de Este baja, sube y vuelve a bajar.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D",
                  "E",
                  "F"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "minigraficos": {
                  "celdas": "F2:F3",
                  "datos": "B2:E3",
                  "igual": false,
                  "tipo": "linea"
                },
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
                        "selected": false,
                        "tabla": null,
                        "value": "zona"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "ene"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "feb"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "mar"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": null,
                        "value": "abr"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F1",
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
                        "value": "Sur"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": false,
                        "tabla": null,
                        "value": "19"
                      },
                      {
                        "dibujo": {
                          "mini": {
                            "marcadores": false,
                            "max": 19,
                            "min": 10,
                            "tipo": "linea",
                            "valores": [
                              10,
                              12,
                              15,
                              19
                            ]
                          }
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F2",
                        "selected": true,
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
                        "value": "Este"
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
                        "value": "38"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "41"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": false,
                        "tabla": null,
                        "value": "39"
                      },
                      {
                        "dibujo": {
                          "mini": {
                            "marcadores": false,
                            "max": 41,
                            "min": 38,
                            "tipo": "linea",
                            "valores": [
                              40,
                              38,
                              41,
                              39
                            ]
                          }
                        },
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "F3",
                        "selected": true,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "F2:F3",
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
                  "valor": "F2"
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
                  "valor": " "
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
                  "propio": true,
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
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Sur sube cada mes. Este baja, sube y vuelve a bajar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ventas por zona"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Añade esta zona en la fila 4 de la hoja nueva. Antes de dibujar, di qué forma tendrá su minigráfico. Después créalo en F4. ¿Qué escribes en Rango de datos?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Mira solo su forma. Como lo creas aparte, no usa la misma regla que los otros dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "count": 1,
          "description": "La fila 4 de la hoja nueva. Oeste tiene 30, 24, 20 y 12. Está seleccionada F4, vacía.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "A4",
                  "selected": false,
                  "value": "Oeste"
                },
                {
                  "ref": "B4",
                  "selected": false,
                  "value": "30"
                },
                {
                  "ref": "C4",
                  "selected": false,
                  "value": "24"
                },
                {
                  "ref": "D4",
                  "selected": false,
                  "value": "20"
                },
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "12"
                },
                {
                  "ref": "F4",
                  "selected": true,
                  "value": ""
                }
              ],
              "fija": false,
              "number": 4
            }
          ],
          "selection": "F4",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "minigrafico",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Comparar la altura de dos minigráficos. Cada uno se estira para llenar su celda. Por eso Este parece dar saltos enormes, aunque solo se mueve entre 38 y 41."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para que todos usen la misma regla:"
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
                    "value": "Haz clic en F2. La cinta muestra una pestaña más, Minigráfico (Sparkline). Púlsala y pulsa Eje (Axis). El eje no se ve, pero ahí se elige la regla."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Bajo las opciones del valor mínimo, elige Igual para todos los minigráficos (Same for All Sparklines)."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Abre Eje otra vez y elige lo mismo bajo las opciones del valor máximo."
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
          "descripcion": "La misma tabla con las rayitas en la misma escala. La de Sur sube un poco, abajo en su celda. La de Este va casi plana, arriba en la suya.",
          "hoja": {
            "columns": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "minigraficos": {
              "celdas": "F2:F3",
              "datos": "B2:E3",
              "igual": true,
              "tipo": "linea"
            },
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
                    "selected": false,
                    "tabla": null,
                    "value": "zona"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "ene"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "feb"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "mar"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
                    "selected": false,
                    "tabla": null,
                    "value": "abr"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "F1",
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
                    "value": "Sur"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "10"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "12"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": "15"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E2",
                    "selected": false,
                    "tabla": null,
                    "value": "19"
                  },
                  {
                    "dibujo": {
                      "mini": {
                        "marcadores": false,
                        "max": 41,
                        "min": 10,
                        "tipo": "linea",
                        "valores": [
                          10,
                          12,
                          15,
                          19
                        ]
                      }
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "F2",
                    "selected": true,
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
                    "value": "Este"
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
                    "value": "38"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": "41"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E3",
                    "selected": false,
                    "tabla": null,
                    "value": "39"
                  },
                  {
                    "dibujo": {
                      "mini": {
                        "marcadores": false,
                        "max": 41,
                        "min": 10,
                        "tipo": "linea",
                        "valores": [
                          40,
                          38,
                          41,
                          39
                        ]
                      }
                    },
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "F3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 3
              }
            ],
            "selection": "F2",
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
              "valor": "F2"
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
              "valor": " "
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
              "propio": true,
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
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Han cambiado las dos rayitas, porque las creaste a la vez. Ahora se ve que Este vende más que Sur y que apenas cambia."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/graficos/minigraficos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una libreta apuntas cada semana lo que mide cada planta. Al final del renglón haces un garabato que sube, baja o se queda plano. No sustituye a los números; te dice dónde mirar."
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
          "descripcion": "Dos plantas medidas tres semanas. La rosa mide 5, 8 y 12, y la rayita del final de su fila sube. El cactus mide 4 las tres semanas, y su rayita es plana.",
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
            "minigraficos": {
              "celdas": "E2:E3",
              "datos": "B2:D3",
              "igual": false,
              "tipo": "linea"
            },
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
                    "value": "planta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": null,
                    "value": "s1"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": false,
                    "tabla": null,
                    "value": "s2"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D1",
                    "selected": false,
                    "tabla": null,
                    "value": "s3"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "E1",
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
                    "value": "rosa"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": null,
                    "value": "5"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": null,
                    "value": "8"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D2",
                    "selected": false,
                    "tabla": null,
                    "value": "12"
                  },
                  {
                    "dibujo": {
                      "mini": {
                        "marcadores": false,
                        "max": 12,
                        "min": 5,
                        "tipo": "linea",
                        "valores": [
                          5,
                          8,
                          12
                        ]
                      }
                    },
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
                    "ref": "A3",
                    "selected": false,
                    "tabla": null,
                    "value": "cactus"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": null,
                    "value": "4"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": null,
                    "value": "4"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "D3",
                    "selected": false,
                    "tabla": null,
                    "value": "4"
                  },
                  {
                    "dibujo": {
                      "mini": {
                        "marcadores": false,
                        "max": 4,
                        "min": 4,
                        "tipo": "linea",
                        "valores": [
                          4,
                          4,
                          4
                        ]
                      }
                    },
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
              "valor": "plantas.xlsx - Excel"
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
              "valor": "planta"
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
              "propio": true,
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
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A dibujar, dentro de una celda, cómo cambian los números de su fila."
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
            "value": "Tienes una tabla con las ventas de cada zona, mes a mes. Quieres ver qué zonas suben y cuáles bajan. Un gráfico grande por zona no cabe, y uno solo con todas las líneas sería un ovillo."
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
            "value": "Úsalo para elegir qué fila merece un gráfico completo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/analizar-tendencias-en-datos-con-minigr%C3%A1ficos-be6579cf-a8e3-471a-a459-873614413ce1",
    "requiere": [
      "analisis-de-datos/excel/graficos/definicion",
      "analisis-de-datos/excel/graficos/barras-y-columnas",
      "analisis-de-datos/excel/graficos/lineas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo primero sí: la rayita sube al final. Lo segundo no, porque no hay eje ni números. Hay que mirar la celda E2."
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
            "value": "Baja sin parar, de 30 a 12. En Rango de datos va B4:E4: solo los números, sin el nombre de la zona."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "minigráfico",
      "minigráficos"
    ],
    "titulo": "Minigráficos"
  }
};
