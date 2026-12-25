// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/analysis-toolpak-y-regresion": {
    "anticipa": [
      "solver",
      "vba"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Te equivocaste en el último pedido: tardó 30 minutos, no 25. Corriges B6. Vas a la hoja del informe y sigue poniendo 3 en km. ¿Por qué? ¿Qué haces?"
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
            "value": "Un complemento (add-in) es una pieza que añade comandos a Excel. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Herramientas para análisis"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Analysis ToolPak) es un complemento que ya viene con Excel para computadora. Trae 19 herramientas de estadística, entre ellas Regresión, Histograma y Media móvil, que es el promedio móvil."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Eliges una, dices en un cuadro dónde están los datos y Excel escribe un informe. El de Regresión contiene números, no fórmulas. Si cambias un dato, el informe no cambia: hay que volver a pedirlo."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe los cinco pedidos de la pizzería:"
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
              "description": "Una hoja con dos columnas desde A1, km y minutos. 1 y 13, 2 y 17, 3 y 17, 4 y 23, 5 y 25.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "km"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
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
                      "value": "1"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "13"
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
                      "value": "2"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "17"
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
                      "value": "3"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "17"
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
                      "value": "4"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "23"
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
                      "value": "5"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "25"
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
                        "value": "Activa el complemento. Solo hace falta la primera vez. Sigue este camino, que empieza en la cinta. En Administrar elige Complementos de Excel (Excel Add-ins); suele venir puesto."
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
              "descripcion": "Cinco pasos en orden. Archivo, File, arriba. Opciones, Options, abajo. Complementos, Add-ins, a la izquierda. Administrar, Manage, abajo. Ir, Go, abajo.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "en español",
                      "resaltada": false
                    },
                    {
                      "nombre": "en inglés",
                      "resaltada": false
                    },
                    {
                      "nombre": "dónde",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "Archivo"
                      },
                      {
                        "resaltada": false,
                        "valor": "File"
                      },
                      {
                        "resaltada": false,
                        "valor": "arriba"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Opciones"
                      },
                      {
                        "resaltada": false,
                        "valor": "Options"
                      },
                      {
                        "resaltada": false,
                        "valor": "abajo"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Complementos"
                      },
                      {
                        "resaltada": false,
                        "valor": "Add-ins"
                      },
                      {
                        "resaltada": false,
                        "valor": "izquierda"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Administrar"
                      },
                      {
                        "resaltada": false,
                        "valor": "Manage"
                      },
                      {
                        "resaltada": false,
                        "valor": "abajo"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Ir"
                      },
                      {
                        "resaltada": false,
                        "valor": "Go"
                      },
                      {
                        "resaltada": false,
                        "valor": "abajo"
                      }
                    ]
                  ],
                  "nombre": "qué pulsar, en orden"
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
                        "value": "Se abre este cuadro. Marca el cuadrito de Herramientas para análisis y pulsa Aceptar (OK):"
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
                "id": "excel-complementos",
                "nombre": "Excel · Complementos",
                "plantilla": "\"titulo\" \"complementos\" \"botones\""
              },
              "descripcion": "El cuadro Complementos, con la lista recortada. Está marcado Herramientas para análisis. Abajo está elegido Aceptar.",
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
                    "☐ Herramientas para análisis - VBA",
                    "☐ Solver"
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
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Análisis de datos (Data Analysis). Elige Regresión (Regression) y pulsa Aceptar:"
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
                "id": "excel-analisis-de-datos",
                "nombre": "Excel · Análisis de datos",
                "plantilla": "\"titulo\" \"funciones\" \"botones\""
              },
              "descripcion": "El cuadro Análisis de datos, con la lista recortada. Está elegida Regresión. Abajo está elegido Aceptar.",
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
                  "valor": "Análisis de datos"
                },
                {
                  "activa": null,
                  "area": "funciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro, una lista",
                  "elegido": "Regresión",
                  "en": "Analysis Tools",
                  "es": "Funciones para análisis",
                  "id": "funciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Histograma",
                    "Media móvil",
                    "Regresión",
                    "Muestra"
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
                        "value": "Rellena el cuadro:"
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
                                "value": "En Rango Y de entrada (Input Y) escribe B1:B6. Son los minutos con su título, lo que quieres explicar."
                              }
                            ],
                            "tipo": "texto"
                          }
                        ],
                        [
                          {
                            "datos": [
                              {
                                "type": "text",
                                "value": "En Rango X de entrada (Input X) escribe A1:A6. Son los kilómetros, aquello de lo que depende."
                              }
                            ],
                            "tipo": "texto"
                          }
                        ],
                        [
                          {
                            "datos": [
                              {
                                "type": "text",
                                "value": "Marca Rótulos (Labels), porque la fila 1 lleva los títulos."
                              }
                            ],
                            "tipo": "texto"
                          }
                        ],
                        [
                          {
                            "datos": [
                              {
                                "type": "text",
                                "value": "En las opciones de salida, deja elegida En una hoja nueva."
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
              "start": 5
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-regresion",
                "nombre": "Excel · Regresión",
                "plantilla": "\"titulo\" \"rangoy\" \"rangox\" \"rotulos\" \"salida\" \"botones\""
              },
              "descripcion": "El cuadro Regresión, recortado. El rango Y de entrada es B1:B6 y el rango X, A1:A6. Está marcado Rótulos. En las opciones de salida está elegida En una hoja nueva. Abajo está elegido Aceptar.",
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
                  "valor": "Regresión"
                },
                {
                  "activa": null,
                  "area": "rangoy",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Input Y Range",
                  "es": "Rango Y de entrada",
                  "id": "rango-y",
                  "prefijo": "Rango Y de entrada:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "B1:B6"
                },
                {
                  "activa": null,
                  "area": "rangox",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del rango Y",
                  "elegido": null,
                  "en": "Input X Range",
                  "es": "Rango X de entrada",
                  "id": "rango-x",
                  "prefijo": "Rango X de entrada:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A1:A6"
                },
                {
                  "activa": null,
                  "area": "rotulos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los rangos",
                  "elegido": null,
                  "en": "Labels",
                  "es": "Rótulos",
                  "id": "rotulos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "☑ Rótulos"
                },
                {
                  "activa": null,
                  "area": "salida",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Rótulos",
                  "elegido": null,
                  "en": "Output options",
                  "es": "Opciones de salida",
                  "id": "salida",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "○ Rango de salida",
                    "◉ En una hoja nueva",
                    "○ En un libro nuevo"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a los rangos",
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
                        "value": "Pulsa Aceptar."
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
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/analysis-toolpak-y-regresion/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Excel añade una hoja con el informe. Tiene muchas cifras. Busca estas cuatro. Las dos primeras están arriba y las otras dos, en la última tabla:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Dos trozos del informe, con un nombre recortado. En Estadísticas de la regresión, el Coeficiente de determinación R^2 es 0.9375 y las Observaciones, 5. En la última tabla, la columna Coeficientes muestra 10 en Intercepción y 3 en km.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "dato",
                      "resaltada": false
                    },
                    {
                      "nombre": "número",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "…determinación R^2"
                      },
                      {
                        "resaltada": false,
                        "valor": "0.9375"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Observaciones"
                      },
                      {
                        "resaltada": false,
                        "valor": "5"
                      }
                    ]
                  ],
                  "nombre": "Estadísticas de la regresión"
                },
                {
                  "columnas": [
                    {
                      "nombre": "línea",
                      "resaltada": false
                    },
                    {
                      "nombre": "Coeficientes",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "Intercepción"
                      },
                      {
                        "resaltada": false,
                        "valor": "10"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "km"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ]
                  ],
                  "nombre": "última tabla"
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
                        "value": "Coeficiente de determinación R^2 (R Square) es el R²."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Observaciones (Observations) son las parejas de números, los cinco pedidos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Intercepción (Intercept) es la intersección, en la columna Coeficientes (Coefficients)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "km es el título que escribiste. Su coeficiente, 3, es la pendiente: minutos por kilómetro."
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
                "value": "Es la misma regla que con las funciones: 10 + 3 × kilómetros."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El informe de los pedidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una lavandería apunta cuántos kilos lava y cuántos minutos tarda. En la hoja de los pedidos, desde D1, escribe los títulos kilos y minutos y estas parejas: 1 y 10, 2 y 12, 3 y 16, 4 y 22. ¿Qué pones en los dos rangos? Pide el informe. Si el cuadro aún tiene los rangos del ejemplo, cámbialos. ¿Qué regla sale? ¿Cuánto tardarán 6 kilos?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra las hojas nuevas, la de los datos y las de los informes: haz clic con el botón derecho en cada pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "herramientas-para-analisis",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Buscar Análisis de datos en la pestaña Datos, no verlo y pensar que tu Excel no lo tiene. Lo más probable es que falte activar el complemento. Repite los pasos 2 y 3. El comando aparece al final de la pestaña."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/analysis-toolpak-y-regresion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Compras un taladro y en la caja hay una bolsa con más puntas. La bolsa es tuya desde el primer día. Solo tienes que abrirla una vez; después, cada trabajo consiste en elegir la punta y usarla."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro pasos unidos por flechas. Activar el complemento, una sola vez. Elegir la herramienta. Decir dónde están los datos. Leer el informe.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Activar el complemento"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Activar el complemento",
                  "hasta": "Elegir la herramienta",
                  "rotulo": "una sola vez"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Elegir la herramienta"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Elegir la herramienta",
                  "hasta": "Decir dónde están los datos",
                  "rotulo": "Aceptar"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Decir dónde están los datos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Decir dónde están los datos",
                  "hasta": "Leer el informe",
                  "rotulo": "Aceptar"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Leer el informe"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Activar el complemento → Elegir la herramienta: una sola vez",
            "Elegir la herramienta → Decir dónde están los datos: Aceptar",
            "Decir dónde están los datos → Leer el informe: Aceptar"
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
            "value": "En una Mac, el camino para activarlo es el menú Herramientas (Tools) y Complementos de Excel (Excel Add-ins)."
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
            "value": "A sacar un informe estadístico completo rellenando un cuadro, sin escribir fórmulas."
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
            "value": "La pizzería quiere la pendiente, la intersección y el R² de sus pedidos. Con funciones son tres fórmulas. Si tu jefa pide después otras diez cifras, son diez más. Excel tiene una herramienta que las calcula todas de una vez, pero viene apagada."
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
            "value": "El informe trae mucho más de lo que necesitas. Decide antes qué números buscas y no te pierdas en el resto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/cargar-las-herramientas-para-an%C3%A1lisis-en-excel-6a63e598-cd6d-42e3-9317-6b40ba1a66b4",
    "requiere": [
      "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/regresion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El informe guarda los números de cuando lo pediste, y no tiene fórmulas que miren B6. Vuelve a la hoja de los pedidos y pide otra vez Regresión en Análisis de datos. En el informe nuevo, km vale 4."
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
            "value": "En el rango Y, E1:E5, los minutos. En el rango X, D1:D5, los kilos. Marcas Rótulos, porque los rangos empiezan en los títulos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El informe da 5 en Intercepción y 4 en kilos. La regla es 5 + 4 × kilos. Para 6 kilos: 5 + 4 × 6 = 29 minutos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Herramientas para análisis",
      "Analysis ToolPak"
    ],
    "titulo": "Herramientas para análisis"
  },
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una heladería vendió 80, 70 y 60 helados en tres semanas. Supón que seguirá bajando lo mismo. ¿Cuál es el pronóstico de la cuarta? Llega la semana y vende 55. ¿Cuál es el error y qué significa?"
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
                "value": "pronóstico"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (forecast) es un número calculado para algo que aún no ha pasado. Sale de dos cosas:"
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
                        "value": "El historial:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " lo que ya pasó, en orden."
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
                        "value": "Una suposición:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " lo que crees que seguirá igual."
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
            "value": "Con el mismo historial, otra suposición da otro pronóstico."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando llega el día, se ve cuánto falló. El "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "error"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " del pronóstico es lo que pasó menos lo pronosticado. Si es positivo, pasó más de lo que decías. Si es negativo, pasó menos."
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
                        "value": "Este es el historial de la panadería:"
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
              "descripcion": "En la semana 1 se vendieron 100 panes, en la 2, 120 y en la 3, 140.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "semana",
                      "resaltada": false
                    },
                    {
                      "nombre": "panes",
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
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "120"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "140"
                      }
                    ]
                  ],
                  "nombre": "panes vendidos"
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
                        "value": "Abre la hoja de pruebas, Scratch. Escribe A2391 en el cuadro de nombres y pulsa Entrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Primera suposición: la semana 4 será como la media de las otras tres. Escribe la primera de las dos fórmulas de abajo y pulsa Entrar. AVERAGE (PROMEDIO) calcula la media."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Segunda suposición: volverá a subir 20, como las dos veces anteriores. Escribe la segunda fórmula en A2392 y pulsa Entrar."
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
              "code": "=AVERAGE(100,120,140)\n=140+20",
              "exampleId": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/definicion/1",
              "exampleTitle": "Los panes de la cuarta semana",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "120\n160",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2391 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2391 muestra 120 y A2392, 160. A2391 está seleccionada y la barra de fórmulas contiene =AVERAGE(100,120,140).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2391",
                        "selected": true,
                        "tabla": null,
                        "value": "120"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2391",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2391
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2392",
                        "selected": false,
                        "tabla": null,
                        "value": "160"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2392",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2392
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2393",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2393",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2393
                  }
                ],
                "selection": "A2391",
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
                  "valor": "A2391"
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
                  "valor": "=AVERAGE(100,120,140)"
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
                  "activa": "Scratch",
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
                "value": "Hay un historial y dos pronósticos. Pasa la semana y vendes 150 panes. Ahora sí puedes medirlos:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Con la media, el pronóstico era 120 y el error es 150 menos 120, 30. Con la subida, el pronóstico era 160 y el error es 150 menos 160, menos 10. Está resaltada la segunda fila.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "suposición",
                      "resaltada": false
                    },
                    {
                      "nombre": "cuenta",
                      "resaltada": false
                    },
                    {
                      "nombre": "error",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "la media"
                      },
                      {
                        "resaltada": false,
                        "valor": "150 − 120"
                      },
                      {
                        "resaltada": false,
                        "valor": "30"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "sube 20"
                      },
                      {
                        "resaltada": true,
                        "valor": "150 − 160"
                      },
                      {
                        "resaltada": true,
                        "valor": "−10"
                      }
                    ]
                  ],
                  "nombre": "cuánto falló cada uno"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Para comparar, no mires el signo: quedarse a 10 panes es mejor que quedarse a 30. La segunda suposición falló menos. La media se queda atrás cuando los números suben cada semana."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Los panes de la cuarta semana"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio tuvo 40, 46, 52 y 58 clientes en cuatro meses. Calcula el pronóstico del quinto mes con las dos suposiciones de la ficha. En el quinto mes vienen 61. ¿Qué error tuvo cada una? ¿Cuál falló menos?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "pronostico",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dar el número y callar la suposición. «La semana 4 venderemos 160 panes» suena a algo seguro. Di «160, si volvemos a subir 20». Si mañana abre otra panadería enfrente, todos sabrán que ese 160 ya no vale."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Estás en la parada. Han pasado autobuses a las 8:00, a las 8:10 y a las 8:20. Nadie te lo ha dicho, pero esperas otro a las 8:30. Has mirado lo que ya pasó y has supuesto que seguirá igual."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "De los autobuses de las 8:00, las 8:10 y las 8:20 sale una flecha hacia las 8:30. La flecha dice supones, uno cada 10 minutos.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "8:00, 8:10, 8:20"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "8:00, 8:10, 8:20",
                  "hasta": "8:30",
                  "rotulo": "supones: uno cada 10 minutos"
                }
              ],
              "nodos": [
                {
                  "rotulo": "8:30"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "8:00, 8:10, 8:20 → 8:30: supones: uno cada 10 minutos"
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
            "value": "En este grupo verás varias maneras de calcular un pronóstico. Las dos últimas fichas contestan a otra pregunta: si la casualidad basta para explicar lo que has visto."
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
            "value": "A calcular un pronóstico y a medir después cuánto falló."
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
            "value": "Tienes una panadería. En las tres últimas semanas vendiste 100, 120 y 140 panes. Hoy compras la harina de la cuarta semana, y esa semana aún no ha llegado. Necesitas un número, aunque nadie pueda asegurarlo."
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
            "value": "Apunta tus pronósticos antes de saber qué pasó. Al cabo de unas semanas verás qué suposición te sirve mejor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/statistical-functions-reference",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/average"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Baja 10 cada semana, así que el pronóstico es 60 − 10 = 50."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El error es 55 − 50 = 5. Es positivo: vendió 5 helados más de lo que decía el pronóstico."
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
                    "value": "Como la media: suman 196, y 196 ÷ 4 = 49. El error es 61 − 49 = 12."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sube lo mismo: cada mes sube 6, y 58 + 6 = 64. El error es 61 − 64 = −3."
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
            "value": "Falló menos la segunda, por 3 clientes. Para comparar, mira solo la distancia y olvida el signo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "pronóstico",
      "pronósticos"
    ],
    "titulo": "Pronósticos y análisis estadístico"
  },
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-ets": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué cambias en la fórmula de D1 para el trimestre 13? ¿Qué número esperas ver, más o menos?"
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
                "value": "estacionalidad"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (seasonality) es un dibujo que se repite cada cierto número de filas. Aquí, cada 4."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "FORECAST.ETS (PRONOSTICO.ETS) hace un pronóstico que sigue tres cosas: si los últimos números son altos o bajos, si van subiendo o bajando y su estacionalidad. Lo más reciente pesa más que lo antiguo. Lleva estas partes:"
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
                    "value": "La posición de la que quieres saber el número."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Los números que ya conoces."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Sus posiciones, siempre con el mismo paso: 1, 2, 3…"
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cada cuántas filas se repite el dibujo. Si no la escribes, Excel intenta averiguarlo."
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
            "value": "Está en Excel para computadora desde la versión 2016. En Excel para la web y en el celular no funciona: si solo tienes uno de esos, lee el ejemplo sin escribir la fórmula."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla. Los trimestres 1 a 4 son el primer año, 5 a 8 el segundo y 9 a 12 el tercero."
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
              "description": "Una hoja con dos columnas desde A1, trimestre y cajas. Del trimestre 1 al 12, las cajas son 20, 50, 90, 40, 30, 60, 100, 50, 40, 70, 110 y 60.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": true,
                      "value": "trimestre"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "cajas"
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
                      "value": "1"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "20"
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
                      "value": "2"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "50"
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
                      "value": "3"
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
                      "value": "4"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "40"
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
                      "value": "5"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "30"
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
                      "value": "6"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "60"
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
                      "value": "7"
                    },
                    {
                      "ref": "B8",
                      "selected": false,
                      "value": "100"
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
                      "value": "8"
                    },
                    {
                      "ref": "B9",
                      "selected": false,
                      "value": "50"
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
                      "value": "9"
                    },
                    {
                      "ref": "B10",
                      "selected": false,
                      "value": "40"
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
                      "value": "10"
                    },
                    {
                      "ref": "B11",
                      "selected": false,
                      "value": "70"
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
                      "value": "11"
                    },
                    {
                      "ref": "B12",
                      "selected": false,
                      "value": "110"
                    }
                  ],
                  "fija": false,
                  "number": 12
                },
                {
                  "cells": [
                    {
                      "ref": "A13",
                      "selected": false,
                      "value": "12"
                    },
                    {
                      "ref": "B13",
                      "selected": false,
                      "value": "60"
                    }
                  ],
                  "fija": false,
                  "number": 13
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
                        "value": "Quieres el trimestre 15, el de julio a septiembre del cuarto año. En D1 escribe esta fórmula y pulsa Entrar:"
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
              "code": "=FORECAST.ETS(15,B2:B13,A2:A13,4)",
              "language": "excel",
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
                        "value": "Para comparar, en D2 pide lo mismo a la recta y pulsa Entrar:"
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
              "code": "=FORECAST.LINEAR(15,B2:B13,A2:A13)",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-ets/1",
        "resultado": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "D1 muestra 120 o un número muy parecido."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "D2 muestra 87.937063."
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
              "descripcion": "En los trimestres 3, 7 y 11 se vendieron 90, 100 y 110 cajas. Para el 15, FORECAST.ETS da cerca de 120 y la recta, cerca de 88. Está resaltado el resultado de FORECAST.ETS.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "trimestre",
                      "resaltada": false
                    },
                    {
                      "nombre": "cajas",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "90"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "7"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "11"
                      },
                      {
                        "resaltada": false,
                        "valor": "110"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "15, con FORECAST.ETS"
                      },
                      {
                        "resaltada": true,
                        "valor": "cerca de 120"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "15, con la recta"
                      },
                      {
                        "resaltada": false,
                        "valor": "cerca de 88"
                      }
                    ]
                  ],
                  "nombre": "los trimestres de julio a septiembre"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La recta pronostica menos que cualquiera de esos tres trimestres. FORECAST.ETS continúa la serie de las cimas: 90, 100, 110 y 120."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El próximo trimestre fuerte"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Elige entre FORECAST.ETS y FORECAST.LINEAR para cada caso. Si es la primera, di qué pones en la cuarta parte."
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
                    "value": "Las visitas diarias a una piscina durante cuatro semanas. Los sábados y los domingos se llena."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La altura de una planta, medida cada día durante un mes."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las ventas mensuales de una juguetería en tres años. En diciembre se multiplican."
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
            "value": "En la piscina, los cuatro sábados fueron 200, 210, 220 y 230 visitas. ¿Qué esperas para el quinto?"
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
    "ensena": "pronostico-con-estacionalidad",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner 12 en la cuarta parte porque el año tiene 12 meses. Ese número cuenta filas de tu tabla, no meses. Aquí cada fila es un trimestre, y el dibujo vuelve a empezar cada 4 filas. Con una fila por mes, entonces sí sería 12."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-ets",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Estos son tres años de la heladería. Cada cuatro trimestres hay una montaña, y cada montaña es 10 más alta que la anterior. Tapa el gráfico con la mano. ¿Cómo dibujarías el cuarto año?"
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
            "8",
            "9",
            "10",
            "11",
            "12"
          ],
          "descripcion": "Una línea de doce trimestres con tres montañas de la misma forma, cada una 10 más alta que la anterior. Las cimas están en los trimestres 3, 7 y 11, con 90, 100 y 110 cajas. Los puntos más bajos son los trimestres 1, 5 y 9, con 20, 30 y 40.",
          "ejes": {
            "horizontal": "trimestre",
            "vertical": "cajas"
          },
          "etiquetas": [],
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "helados",
              "valores": [
                20,
                50,
                90,
                40,
                30,
                60,
                100,
                50,
                40,
                70,
                110,
                60
              ]
            }
          ],
          "tipo": "lineas",
          "titulo": "Helados por trimestre"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Has mirado dos cosas: el dibujo que se repite y cuánto sube de un año a otro."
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
            "value": "A pronosticar números que repiten el mismo dibujo cada año o cada semana."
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
            "value": "Una heladería apunta sus ventas cada trimestre, es decir, cada tres meses. Todos los años vende mucho de julio a septiembre y poco de enero a marzo. Una recta no sabe nada de eso: pasa por en medio, y se queda corta justo cuando más helado hace falta."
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
            "value": "Haz antes un gráfico de líneas solo con la columna de los números, aquí B1:B13. Necesitas ver el dibujo repetido al menos dos veces; con un solo año no se sabe si era costumbre o casualidad."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/pronostico-ets-funci%C3%B3n-pronostico-ets-15389b8b-677e-4fbd-bd95-21d464333f41",
    "requiere": [
      "analisis-de-datos/excel/graficos/lineas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambias el 15 por un 13. Es un trimestre de enero a marzo, como el 1, el 5 y el 9, que valen 20, 30 y 40. Lo esperable es algo cercano a 50."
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
                    "value": "FORECAST.ETS con 7: hay una fila por día y el dibujo se repite cada semana."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "FORECAST.LINEAR: la planta crece y no repite ningún dibujo."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "FORECAST.ETS con 12: hay una fila por mes y se repite cada año."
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
            "value": "Para el quinto sábado, cerca de 240: el dibujo se repite y cada sábado suma 10 al anterior."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "FORECAST.ETS",
      "PRONOSTICO.ETS",
      "estacionalidad"
    ],
    "titulo": "FORECAST.ETS"
  },
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-linear-y-trend": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres el pronóstico de la semana 8. ¿Qué cambias en la fórmula? ¿Qué número saldrá?"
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
            "value": "FORECAST.LINEAR (PRONOSTICO.LINEAL) busca la recta que pasa más cerca de los puntos y dice qué altura tiene en la posición que pidas. Lleva tres partes, en este orden:"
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
                    "value": "La posición de la que quieres saber el número. Aquí, la semana 6."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Los números que ya conoces. Aquí, los zumos."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La posición de cada uno. Aquí, las semanas."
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
            "value": "Para elegir la recta, mide cuánto queda cada punto por encima o por debajo y multiplica cada distancia por sí misma. Se queda con la recta en la que esos resultados suman menos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Su suposición es que los números seguirán en esa misma recta."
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
                        "value": "Este es el historial del puesto:"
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
              "descripcion": "Semana 1, 30 zumos. Semana 2, 40. Semana 3, 30. Semana 4, 50. Semana 5, 50.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "semana",
                      "resaltada": false
                    },
                    {
                      "nombre": "zumos",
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
                        "valor": "30"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "40"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "30"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "5"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ]
                  ],
                  "nombre": "zumos vendidos"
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
                        "value": "En A2401 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Cada pareja de llaves, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "{"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "}"
                      },
                      {
                        "type": "text",
                        "value": ", encierra una lista escrita a mano: primero los zumos y después sus semanas. Si tu Excel usa la coma para los decimales, escribe los datos en una hoja y usa rangos, como se explica al final del ejemplo."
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
              "code": "=FORECAST.LINEAR(6,{30,40,30,50,50},{1,2,3,4,5})",
              "exampleId": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-linear-y-trend/1",
              "exampleTitle": "Los zumos de la semana 6",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-linear-y-trend/1",
        "resultado": [
          {
            "datos": {
              "code": "55",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2401 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2401, seleccionada, muestra 55. La barra de fórmulas contiene =FORECAST.LINEAR(6,{30,40,30,50,50},{1,2,3,4,5}).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2401",
                        "selected": true,
                        "tabla": null,
                        "value": "55"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2401",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2401
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2402",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2402",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2402
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2403",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2403",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2403
                  }
                ],
                "selection": "A2401",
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
                  "valor": "A2401"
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
                  "valor": "=FORECAST.LINEAR(6,{30,40,30,50,50},{1,2,3,4,5})"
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
                  "activa": "Scratch",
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
                "value": "El pronóstico es 55 zumos. Esta es la altura de la recta en cada semana:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "La recta vale 30, 35, 40, 45 y 50 en las semanas 1 a 5 y 55 en la 6. Los zumos reales fueron 30, 40, 30, 50 y 50. La semana 6 está resaltada y aún no tiene venta.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "semana",
                      "resaltada": false
                    },
                    {
                      "nombre": "zumos",
                      "resaltada": false
                    },
                    {
                      "nombre": "recta",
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
                        "valor": "30"
                      },
                      {
                        "resaltada": false,
                        "valor": "30"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "40"
                      },
                      {
                        "resaltada": false,
                        "valor": "35"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "30"
                      },
                      {
                        "resaltada": false,
                        "valor": "40"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      },
                      {
                        "resaltada": false,
                        "valor": "45"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "5"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "6"
                      },
                      {
                        "resaltada": true,
                        "valor": "?"
                      },
                      {
                        "resaltada": true,
                        "valor": "55"
                      }
                    ]
                  ],
                  "nombre": "los puntos y la recta"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La recta sube 5 cada semana. Unos puntos quedan por encima y otros, por debajo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si tienes los datos en una hoja, pon los rangos en lugar de las llaves. Con las semanas en A2:A6 y los zumos en B2:B6 sería "
              },
              {
                "type": "inlineCode",
                "value": "=FORECAST.LINEAR(6,B2:B6,A2:A6)"
              },
              {
                "type": "text",
                "value": "."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Los zumos de la semana 6"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mides una planta cuatro días seguidos: 2, 5, 6 y 9 centímetros. Escribe en A2402 de Scratch la fórmula que pronostica el quinto día. Después cambia el 5 por 100 en la misma celda. ¿Te crees los dos resultados?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "pronostico-lineal",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambiar el orden de las listas y poner antes las semanas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=FORECAST.LINEAR(6,{1,2,3,4,5},{30,40,30,50,50})"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel no avisa. Da −1.25, porque ahora contesta a otra pregunta: qué semana correspondería a 6 zumos. De las dos listas, primero va la de los zumos, que son lo que pronosticas, y después la de las semanas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/forecast-linear-y-trend",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dibuja un punto por semana. Pon encima una regla, de modo que pase lo más cerca posible de los cinco. Alárgala hasta la semana 6 y mira a qué altura llega."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Cinco puntos, semana 1 con 30 zumos, semana 2 con 40, semana 3 con 30 y semanas 4 y 5 con 50. Una recta sube entre ellos, de 30 en la semana 1 a 50 en la semana 5.",
          "ejes": {
            "horizontal": "semana",
            "vertical": "zumos"
          },
          "etiquetas": [],
          "partes": [],
          "puntos": [
            [
              1,
              30
            ],
            [
              2,
              40
            ],
            [
              3,
              30
            ],
            [
              4,
              50
            ],
            [
              5,
              50
            ]
          ],
          "tendencia": true,
          "tipo": "dispersion",
          "titulo": "La regla sobre los puntos"
        },
        "tipo": "grafica"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "TREND (TENDENCIA) hace la misma cuenta y puede dar varias semanas de una vez. En un libro antiguo puedes ver FORECAST (PRONOSTICO), el nombre que tenía esta función antes de Excel 2016."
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
            "value": "A pronosticar el número siguiente cuando los datos suben o bajan a saltos."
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
            "value": "Un puesto vendió 30, 40, 30, 50 y 50 zumos en cinco semanas. Las ventas suben, pero no siempre lo mismo: una semana suben 10, otra bajan 10 y otra suben 20. No puedes decir «suma 20 a la última». Necesitas la subida del conjunto."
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
            "value": "Cuanto más lejos esté la semana que pides, menos te fíes. Ningún negocio sube lo mismo para siempre."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/forecast-and-forecast-linear-functions",
    "requiere": [
      "analisis-de-datos/excel/graficos/dispersion",
      "analisis-de-datos/excel/graficos/lineas",
      "analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambias solo la primera parte: un 8 en lugar del 6. La recta sube 5 por semana, así que desde los 55 de la semana 6 sube dos veces más. Saldrá 65."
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
            "value": "=FORECAST.LINEAR(5,{2,5,6,9},{1,2,3,4})"
          },
          {
            "type": "text",
            "value": " da 11. Es creíble: el quinto día sigue a los otros cuatro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con 100 en lugar de 5 da 220. La cuenta está bien, pero la suposición no: esa planta no tiene por qué crecer igual durante tres meses hasta medir más que una persona."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "FORECAST.LINEAR",
      "PRONOSTICO.LINEAL",
      "TREND"
    ],
    "titulo": "FORECAST.LINEAR"
  },
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/promedio-movil": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la semana 7 el cine vende 90 entradas. ¿Qué tres números entran en la media de esa semana? ¿Cuánto vale?"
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
                "value": "promedio móvil"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (moving average) es la media de los últimos números de una lista. Siempre se toman los mismos: los tres últimos, por ejemplo. En cada fila entra el número nuevo y sale el más antiguo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Tú eliges cuántos números entran. Con más, la línea sale más lisa, pero tarda más en notar un cambio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "También sirve de pronóstico. Supone que lo próximo se parecerá a lo último, así que el pronóstico de la semana siguiente es la última media."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla:"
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
              "description": "Una hoja con tres columnas desde A1, semana, entradas y media de 3. Las entradas de las semanas 1 a 6 son 30, 60, 30, 60, 90 y 60. La tercera columna está vacía y C4 está seleccionada.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "semana"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "entradas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "media de 3"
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
                      "value": "1"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "30"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": ""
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
                      "value": "2"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "60"
                    },
                    {
                      "ref": "C3",
                      "selected": false,
                      "value": ""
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
                      "value": "3"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "30"
                    },
                    {
                      "ref": "C4",
                      "selected": true,
                      "value": ""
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
                      "value": "4"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "60"
                    },
                    {
                      "ref": "C5",
                      "selected": false,
                      "value": ""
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
                      "value": "5"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "90"
                    },
                    {
                      "ref": "C6",
                      "selected": false,
                      "value": ""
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
                      "value": "6"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "60"
                    },
                    {
                      "ref": "C7",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 7
                }
              ],
              "selection": "C4",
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
                        "value": "Deja vacías C2 y C3: ahí todavía no hay tres semanas. En C4 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=AVERAGE(B2:B4)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. AVERAGE (PROMEDIO) calcula la media de esas tres celdas. Sale 40."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Vuelve a seleccionar C4. Arrastra el controlador de relleno, el cuadrito de su esquina, hasta C7:"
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
              "descripcion": "C4, seleccionada, muestra 40, y la barra de fórmulas contiene =AVERAGE(B2:B4). En la esquina inferior derecha de C4 está el cuadrito del controlador de relleno.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Hoja1",
                "propuesta": null,
                "relleno": "C4",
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
                        "value": "semana"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "entradas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "media de 3"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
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
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "30"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": true,
                        "tabla": null,
                        "value": "40"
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
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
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
                        "value": "5"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "90"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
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
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=AVERAGE(B2:B4)"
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
                    "Sales",
                    "Targets",
                    "Scratch",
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
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/promedio-movil/1",
        "resultado": [
          {
            "datos": {
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 4,
              "description": "La columna media de 3 muestra 40, 50, 60 y 70 desde C4 hasta C7. C2 y C3 siguen vacías.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "semana"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "entradas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "media de 3"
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
                      "value": "1"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "30"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": ""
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
                      "value": "2"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "60"
                    },
                    {
                      "ref": "C3",
                      "selected": false,
                      "value": ""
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
                      "value": "3"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "30"
                    },
                    {
                      "ref": "C4",
                      "selected": true,
                      "value": "40"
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
                      "value": "4"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "60"
                    },
                    {
                      "ref": "C5",
                      "selected": true,
                      "value": "50"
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
                      "value": "5"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "90"
                    },
                    {
                      "ref": "C6",
                      "selected": true,
                      "value": "60"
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
                      "value": "6"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "60"
                    },
                    {
                      "ref": "C7",
                      "selected": true,
                      "value": "70"
                    }
                  ],
                  "fija": false,
                  "number": 7
                }
              ],
              "selection": "C4:C7",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La ventana se ha movido sola, porque el rango es relativo: C5 usa B3:B5 y C7 usa B5:B7. Este gráfico de líneas compara las dos columnas. No hace falta que lo dibujes:"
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
                "6"
              ],
              "descripcion": "Dos líneas. La de las entradas sube y baja, 30, 60, 30, 60, 90 y 60. La de la media de 3 empieza en la semana 3 y sube sin saltos, 40, 50, 60 y 70.",
              "ejes": {
                "horizontal": "semana"
              },
              "etiquetas": [],
              "partes": [],
              "porcentaje": false,
              "series": [
                {
                  "nombre": "entradas",
                  "valores": [
                    30,
                    60,
                    30,
                    60,
                    90,
                    60
                  ]
                },
                {
                  "nombre": "media de 3",
                  "valores": [
                    null,
                    null,
                    40,
                    50,
                    60,
                    70
                  ]
                }
              ],
              "tipo": "lineas",
              "titulo": "Entradas y su promedio móvil"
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
                        "value": "El cine no va peor. La media sube 10 cada semana."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "El pronóstico de la semana 7 es 70, la última media. Si las ventas siguen subiendo, se quedará corto."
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
        "titulo": "Las entradas del cine"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una biblioteca prestó 8, 4, 12, 16 y 8 libros en cinco días. Escribe en la misma hoja, desde E1, las columnas día, libros y media de 2. Haz el promedio móvil de dos días. ¿En qué celda va la primera fórmula y cuál es? ¿Cuál es el pronóstico del sexto día?"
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
    "ensena": "promedio-movil",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Copiar la fórmula también hacia arriba. En C3 queda "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGE(B1:B3)"
          },
          {
            "type": "text",
            "value": ". B1 guarda un título, y AVERAGE se lo salta sin avisar. Muestra 45, la media de solo dos semanas. Parece un resultado más, pero no se puede comparar con los otros."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/promedio-movil",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe las seis ventas una debajo de otra. Recorta en un cartón una ventana por la que se vean tres. Ponla sobre las tres primeras y calcula su media. Baja el cartón una semana: por abajo entra una nueva y por arriba sale la más antigua. Vuelve a calcular."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro posiciones de la ventana. En las semanas 1 a 3 se ven 30, 60 y 30, con media 40. En las semanas 2 a 4, 60, 30 y 60, con media 50. En las semanas 3 a 5, 30, 60 y 90, con media 60. En las semanas 4 a 6, 60, 90 y 60, con media 70.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "semanas",
                  "resaltada": false
                },
                {
                  "nombre": "se ven",
                  "resaltada": false
                },
                {
                  "nombre": "media",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1 a 3"
                  },
                  {
                    "resaltada": false,
                    "valor": "30, 60, 30"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2 a 4"
                  },
                  {
                    "resaltada": false,
                    "valor": "60, 30, 60"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3 a 5"
                  },
                  {
                    "resaltada": false,
                    "valor": "30, 60, 90"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4 a 6"
                  },
                  {
                    "resaltada": false,
                    "valor": "60, 90, 60"
                  },
                  {
                    "resaltada": false,
                    "valor": "70"
                  }
                ]
              ],
              "nombre": "la ventana baja"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las entradas saltan. Las medias, no: 40, 50, 60 y 70."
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
            "value": "A quitar los saltos de una lista para ver hacia dónde va."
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
            "value": "Un cine pequeño vendió 30, 60, 30, 60, 90 y 60 entradas en seis semanas. Una semana sube y la siguiente baja. Mirando solo las dos últimas, 90 y 60, dirías que el cine va peor. ¿Va peor de verdad?"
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
            "value": "Si apuntas algo cada día, prueba con 7 números. Así cada media incluye todos los días de la semana una vez, y no te engaña que los sábados siempre se venda más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/usar-las-herramientas-para-an%C3%A1lisis-para-realizar-an%C3%A1lisis-de-datos-complejos-6c67ccf0-f4a9-487c-8dec-bdb5a2cefab6",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/average",
      "analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series",
      "analisis-de-datos/excel/referencias/relativas",
      "analisis-de-datos/excel/graficos/lineas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Entran 90, 60 y 90, los de las semanas 5, 6 y 7. Suman 240, y 240 ÷ 3 = 80."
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
            "value": "La primera va en G3, porque en la fila del segundo día ya hay dos números. Es "
          },
          {
            "type": "inlineCode",
            "value": "=AVERAGE(F2:F3)"
          },
          {
            "type": "text",
            "value": ", y la copias hasta G6:"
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
          "count": 4,
          "description": "La tabla desde E1. Los libros de los días 1 a 5 son 8, 4, 12, 16 y 8. La media de 2 empieza en G3 y muestra 6, 8, 14 y 12.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "E1",
                  "selected": false,
                  "value": "día"
                },
                {
                  "ref": "F1",
                  "selected": false,
                  "value": "libros"
                },
                {
                  "ref": "G1",
                  "selected": false,
                  "value": "media de 2"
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
                  "value": "1"
                },
                {
                  "ref": "F2",
                  "selected": false,
                  "value": "8"
                },
                {
                  "ref": "G2",
                  "selected": false,
                  "value": ""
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
                  "value": "2"
                },
                {
                  "ref": "F3",
                  "selected": false,
                  "value": "4"
                },
                {
                  "ref": "G3",
                  "selected": true,
                  "value": "6"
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
                  "value": "3"
                },
                {
                  "ref": "F4",
                  "selected": false,
                  "value": "12"
                },
                {
                  "ref": "G4",
                  "selected": true,
                  "value": "8"
                }
              ],
              "fija": false,
              "number": 4
            },
            {
              "cells": [
                {
                  "ref": "E5",
                  "selected": false,
                  "value": "4"
                },
                {
                  "ref": "F5",
                  "selected": false,
                  "value": "16"
                },
                {
                  "ref": "G5",
                  "selected": true,
                  "value": "14"
                }
              ],
              "fija": false,
              "number": 5
            },
            {
              "cells": [
                {
                  "ref": "E6",
                  "selected": false,
                  "value": "5"
                },
                {
                  "ref": "F6",
                  "selected": false,
                  "value": "8"
                },
                {
                  "ref": "G6",
                  "selected": true,
                  "value": "12"
                }
              ],
              "fija": false,
              "number": 6
            }
          ],
          "selection": "G3:G6",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El pronóstico del sexto día es 12, la última media: (16 + 8) ÷ 2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "promedio móvil",
      "promedios móviles",
      "media móvil"
    ],
    "titulo": "Promedio móvil"
  },
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/pruebas-de-hipotesis": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Repites la prueba con tu hermano, pero solo quedan cuatro vasos. Acierta los cuatro. Con el mismo límite, ¿qué decides?"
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
                "value": "prueba de hipótesis"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (hypothesis test) pone a prueba la explicación más sencilla: que fue casualidad. Se hace en tres pasos:"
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
                    "value": "Supón que no pasa nada especial. Aquí, que tu amiga contesta al azar. Esa suposición se llama "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "hipótesis nula"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (null hypothesis)."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Calcula qué parte de las veces saldría un resultado como el tuyo, o todavía más raro, si la suposición fuera cierta. Es el "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "valor p"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (p-value), un número de 0 a 1."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Compáralo con un límite elegido antes de empezar. El más habitual es 0.05, que son 5 de cada 100 veces."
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
            "value": "Si el valor p es menor que el límite, la casualidad se queda corta y descartas la hipótesis nula. Si no, no puedes descartarla, pero eso no demuestra que sea cierta: quizá faltan datos."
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
                        "value": "Antes de darle el primer vaso, elige el límite: 0.05."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La mitad es 0.5. Ocho aciertos seguidos son 0.5 multiplicado por sí mismo ocho veces, y eso se escribe con el signo "
                      },
                      {
                        "type": "inlineCode",
                        "value": "^"
                      },
                      {
                        "type": "text",
                        "value": ". En A2421 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar."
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
              "code": "=0.5^8",
              "exampleId": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/pruebas-de-hipotesis/1",
              "exampleTitle": "Los ocho vasos",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/pruebas-de-hipotesis/1",
        "resultado": [
          {
            "datos": {
              "code": "0.00390625",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2421. La celda muestra los decimales que caben:"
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
              "descripcion": "Excel en la hoja Scratch. A2421, seleccionada, muestra 0.0039063, con menos decimales porque no caben más. La barra de fórmulas contiene =0.5^8.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2421",
                        "selected": true,
                        "tabla": null,
                        "value": "0.0039063"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2421",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2421
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2422",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2422",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2422
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2423",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2423",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2423
                  }
                ],
                "selection": "A2421",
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
                  "valor": "A2421"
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
                  "valor": "=0.5^8"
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
                  "activa": "Scratch",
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
                "value": "El valor p es 0.0039: unas 4 de cada 1000 veces. No hay nada más raro que acertarlos todos, así que no hay que sumar nada. Si hubiera fallado alguno, esta cuenta ya no serviría."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Es menor que 0.05. Descartas que tu amiga contestara al azar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Los ocho vasos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un mago dice que adivina si una carta es roja o negra sin verla. En la baraja hay la mitad de cada color, y tras cada carta la devuelves y vuelves a mezclar. Acierta cinco de cinco."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuál es el valor p? ¿Qué decides con el límite 0.05? ¿Y si hubieras elegido 0.01? Con ese límite, ¿cuántos aciertos seguidos harían falta?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "prueba-de-hipotesis",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Leer el 0.0039 como «hay un 0.4 % de posibilidades de que lo hiciera al azar». El valor p no mide eso. Parte de que contesta al azar y dice cuántas veces saldría algo así."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La diferencia importa. Si 1000 personas que no distinguen nada hacen la prueba, unas 4 acertarán los ocho vasos. Si solo te presentan a esas 4, te parecerán expertas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/pruebas-de-hipotesis",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que tu amiga no distingue nada y contesta al azar. En cada vaso acierta la mitad de las veces. Dos aciertos seguidos ya cuestan más: la mitad de la mitad. Y cada vaso nuevo vuelve a partir por dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "1 vaso",
            "2",
            "3",
            "4",
            "5"
          ],
          "descripcion": "Cinco columnas que se reducen a la mitad. De 1000 personas que contestan al azar, 500 aciertan 1 vaso, 250 aciertan 2 seguidos, 125 aciertan 3, unas 63 aciertan 4 y unas 31 aciertan 5.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "personas",
              "valores": [
                500,
                250,
                125,
                63,
                31
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "De cada 1000 que adivinan, cuántos siguen sin fallar"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Acertar un vaso por suerte es fácil. Acertar muchos seguidos es muy raro. Cuanto más raro, más cuesta creer que fue suerte."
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
            "value": "A decidir, con un número, si la casualidad basta para explicar lo que has visto."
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
            "value": "Una amiga dice que distingue dos refrescos con los ojos cerrados. Preparas ocho vasos y en cada uno echas el refresco que salga al tirar una moneda. Los prueba uno a uno y acierta los ocho. ¿Los distingue de verdad o ha tenido suerte? «A mí me convence» no es una respuesta. Quieres un número."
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
            "value": "Decide el límite y el número de vasos antes de empezar. Si sigues dando vasos hasta que el número te guste, al final te gustará."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm",
    "requiere": [
      "analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El valor p es "
          },
          {
            "type": "inlineCode",
            "value": "=0.5^4"
          },
          {
            "type": "text",
            "value": ", 0.0625: unas 6 de cada 100 veces. No es menor que 0.05, así que no puedes descartar la suerte."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Eso no demuestra que conteste al azar. Con cuatro vasos no hay forma de saberlo: ni acertándolos todos se baja de 0.05."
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
            "value": "El valor p es "
          },
          {
            "type": "inlineCode",
            "value": "=0.5^5"
          },
          {
            "type": "text",
            "value": ", 0.03125."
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
                    "value": "Con 0.05: es menor, y descartas la suerte."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Con 0.01: no es menor, y no puedes descartarla."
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
            "value": "Para bajar de 0.01 hacen falta siete aciertos seguidos: seis dan 0.015625 y siete, 0.0078125."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "prueba de hipótesis",
      "pruebas de hipótesis",
      "valor p",
      "hipótesis nula"
    ],
    "titulo": "Prueba de hipótesis"
  },
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/regresion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otra pizzería hace la misma cuenta. Su pendiente es 2 y su intersección, 15. ¿Cuál tarda menos en llegar a una casa a 1 kilómetro? ¿Y a una casa a 10 kilómetros?"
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
                "value": "regresión lineal"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (linear regression) busca la recta que pasa más cerca de los puntos y la describe con dos números:"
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
                        "value": "La pendiente"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (slope): cuánto cambia el resultado, por ejemplo los minutos, cuando la posición, por ejemplo los kilómetros, sube 1. La da SLOPE (PENDIENTE)."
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
                        "value": "La intersección"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (intercept): cuánto vale la recta cuando la posición es 0. La da INTERCEPT (INTERSECCION.EJE)."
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
            "value": "Con ellos calculas cualquier punto de la recta: intersección + pendiente × posición."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un tercer número dice cuánto se ajusta la recta. Va de 0 a 1, se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "R²"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " y lo da RSQ (COEFICIENTE.R2). Con 1, todos los puntos están en la recta. Con 0, la recta no ayuda nada. Es la correlación multiplicada por sí misma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las tres funciones llevan dos listas: primero los resultados y después sus posiciones."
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
                        "value": "Estos son cinco pedidos, con la distancia a la casa y lo que tardaron:"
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
              "descripcion": "A 1 kilómetro tardó 13 minutos, a 2 kilómetros 17, a 3 kilómetros 17, a 4 kilómetros 23 y a 5 kilómetros 25.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "kilómetros",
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
                        "valor": "13"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "17"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "17"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "23"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "5"
                      },
                      {
                        "resaltada": false,
                        "valor": "25"
                      }
                    ]
                  ],
                  "nombre": "pedidos de la pizzería"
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
                        "value": "En A2411 de Scratch, la hoja de pruebas, escribe estas tres fórmulas, una debajo de otra, y pulsa Entrar después de cada una. Cada pareja de llaves, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "{"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "}"
                      },
                      {
                        "type": "text",
                        "value": ", encierra una lista: los minutos y después los kilómetros. Si tu Excel usa la coma para los decimales, escribe las listas en celdas y usa sus rangos."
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
              "code": "=SLOPE({13,17,17,23,25},{1,2,3,4,5})\n=INTERCEPT({13,17,17,23,25},{1,2,3,4,5})\n=RSQ({13,17,17,23,25},{1,2,3,4,5})",
              "exampleId": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/regresion/1",
              "exampleTitle": "Lo que tarda un pedido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/regresion/1",
        "resultado": [
          {
            "datos": {
              "code": "3\n10\n0.9375",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2411 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2411, A2412 y A2413 muestran 3, 10 y 0.9375. A2411 está seleccionada y la barra de fórmulas contiene =SLOPE({13,17,17,23,25},{1,2,3,4,5}).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2411",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2411",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2411
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2412",
                        "selected": false,
                        "tabla": null,
                        "value": "10"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2412",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2412
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2413",
                        "selected": false,
                        "tabla": null,
                        "value": "0.9375"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2413",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2413
                  }
                ],
                "selection": "A2411",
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
                  "valor": "A2411"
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
                  "valor": "=SLOPE({13,17,17,23,25},{1,2,3,4,5})"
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
                  "activa": "Scratch",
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
                        "value": "Cada kilómetro añade unos 3 minutos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "A 0 kilómetros ya van 10 minutos. Puede ser el tiempo de hacer la pizza, antes de salir."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "R² es 0.9375, cerca de 1: los puntos están muy cerca de la recta."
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
              "botones": [],
              "descripcion": "Cinco puntos que suben hacia la derecha, de 13 minutos a 1 kilómetro hasta 25 minutos a 5 kilómetros. Una recta pasa entre ellos. El punto de 2 kilómetros queda un poco por encima y el de 3 kilómetros, un poco por debajo.",
              "ejes": {
                "horizontal": "kilómetros",
                "vertical": "minutos"
              },
              "etiquetas": [],
              "partes": [],
              "puntos": [
                [
                  1,
                  13
                ],
                [
                  2,
                  17
                ],
                [
                  3,
                  17
                ],
                [
                  4,
                  23
                ],
                [
                  5,
                  25
                ]
              ],
              "tendencia": true,
              "tipo": "dispersion",
              "titulo": "Pedidos y su recta"
            },
            "tipo": "grafica"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La regla de la pizzería es 10 + 3 × kilómetros. Para una casa a 6 kilómetros da 10 + 3 × 6 = 28 minutos. El pedido real puede tardar algo más o algo menos, como los de la tabla."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Lo que tarda un pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuatro viajes en taxi, de 2, 4, 6 y 8 kilómetros, costaron 7, 11, 15 y 19 euros. Hazlo sin Excel. ¿Cuánto cobra por kilómetro? ¿Cuánto marca al subir? ¿Qué dará RSQ? ¿Cuánto costará un viaje de 10 kilómetros?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "regresion-lineal",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Fiarse de un R² alto sin mirar los puntos. Un suelo cuadrado con 1, 2, 3, 4 y 5 baldosas por lado necesita 1, 4, 9, 16 y 25. R² da 0.96, casi perfecto. Pero los puntos forman una curva:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Cinco puntos en curva, 1, 4, 9, 16 y 25. La recta queda por debajo de los puntos de los extremos y por encima de los del centro.",
          "ejes": {
            "horizontal": "baldosas por lado",
            "vertical": "baldosas en total"
          },
          "etiquetas": [],
          "partes": [],
          "puntos": [
            [
              1,
              1
            ],
            [
              2,
              4
            ],
            [
              3,
              9
            ],
            [
              4,
              16
            ],
            [
              5,
              25
            ]
          ],
          "tendencia": true,
          "tipo": "dispersion",
          "titulo": "Baldosas de un suelo cuadrado"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con 10 baldosas por lado, la recta dice 53. Hacen falta 10 × 10 = 100."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/regresion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un bote tiene 10 monedas. Cada semana metes 5. Con esos dos números, 10 al empezar y 5 por semana, cualquiera puede calcular cuántas habrá en cualquier semana. La semana 4 habrá 10 + 5 × 4 = 30."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "descripcion": "Cinco puntos en línea recta. Con 0 semanas hay 10 monedas, con 1, 15, con 2, 20, con 3, 25 y con 4, 30. Una recta pasa por todos.",
          "ejes": {
            "horizontal": "semanas",
            "vertical": "monedas"
          },
          "etiquetas": [],
          "partes": [],
          "puntos": [
            [
              0,
              10
            ],
            [
              1,
              15
            ],
            [
              2,
              20
            ],
            [
              3,
              25
            ],
            [
              4,
              30
            ]
          ],
          "tendencia": true,
          "tipo": "dispersion",
          "titulo": "Las monedas del bote"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los datos de verdad no quedan tan alineados. Entonces se busca la recta que mejor los sigue."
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
            "value": "A describir con dos números la recta que siguen unos puntos y a saber cuánto se ajusta a ellos."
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
            "value": "Una pizzería lleva pedidos a domicilio. Sabe que las casas lejanas tardan más, pero quiere saber cuánto más: cuántos minutos añade cada kilómetro. FORECAST.LINEAR te da un resultado suelto. Aquí buscas una regla que valga, más o menos, para cualquier casa."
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
            "value": "Di siempre la pendiente con sus dos medidas: 3 minutos por kilómetro. Un 3 solo no significa nada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/slope-function",
    "requiere": [
      "analisis-de-datos/excel/graficos/dispersion",
      "analisis-de-datos/excel/estadistica-descriptiva/correl"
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
                    "value": "A 1 kilómetro: la primera tarda 10 + 3 × 1 = 13 y la segunda, 15 + 2 × 1 = 17. Gana la primera."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "A 10 kilómetros: la primera tarda 10 + 3 × 10 = 40 y la segunda, 15 + 2 × 10 = 35. Gana la segunda."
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
            "value": "La segunda empieza con más minutos, pero añade menos en cada kilómetro."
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
                    "value": "Cada 2 kilómetros, el precio sube 4 euros. Son 2 euros por kilómetro: la pendiente es 2."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El primer viaje costó 7, y sus 2 kilómetros valen 4. Al subir marcaba 7 − 4 = 3: la intersección es 3."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "RSQ dará 1, porque el precio sube siempre lo mismo y los cuatro puntos están en la recta."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Un viaje de 10 kilómetros: 3 + 2 × 10 = 23 euros."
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
      "regresión lineal",
      "SLOPE",
      "INTERCEPT",
      "RSQ",
      "R²"
    ],
    "titulo": "Regresión lineal"
  },
  "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/t-test": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otra tienda prueba los mismos carteles. Sus medias también son 12 y 15, pero sus días cambian mucho: 4, 12, 20, 8 y 16 con el viejo, y 7, 15, 23, 11 y 19 con el nuevo. ¿Su valor p será mayor o menor que 0.017?"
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
                "value": "prueba t"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (t-test) es una prueba de hipótesis para dos medias. Su hipótesis nula dice que no hay diferencia: con muchísimos datos, las dos medias acabarían siendo iguales."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "T.TEST (PRUEBA.T.N) da directamente el valor p. Sale más pequeño cuando las medias están lejos, cuando los números de cada lista se parecen entre sí y cuando hay muchos. Lleva cuatro partes:"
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
                    "value": "La primera lista."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La segunda lista."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Las colas (tails), que son las direcciones que miras. Pon 2: el cartel nuevo puede vender más o menos que el viejo. No pongas 1 solo porque el número salga más pequeño."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El tipo (type). Pon 3 si son dos grupos distintos. Pon 1 si cada número de una lista tiene su pareja en la otra, como el peso de la misma persona antes y después. El 2 también es para grupos distintos, pero supone que los dos varían lo mismo."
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
                        "value": "El límite se elige antes de ver los datos. Aquí es 0.05. Estas son las ventas de cada día:"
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
              "descripcion": "Con el cartel viejo, las ventas de cinco días fueron 10, 12, 14, 11 y 13, con media 12. Con el nuevo, las de otros cinco días fueron 16, 14, 13, 17 y 15, con media 15.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "cartel",
                      "resaltada": false
                    },
                    {
                      "nombre": "ventas",
                      "resaltada": false
                    },
                    {
                      "nombre": "media",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "viejo"
                      },
                      {
                        "resaltada": false,
                        "valor": "10, 12, 14, 11, 13"
                      },
                      {
                        "resaltada": false,
                        "valor": "12"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "nuevo"
                      },
                      {
                        "resaltada": false,
                        "valor": "16, 14, 13, 17, 15"
                      },
                      {
                        "resaltada": false,
                        "valor": "15"
                      }
                    ]
                  ],
                  "nombre": "ventas por día"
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
                        "value": "Son días distintos, sin parejas: el tipo es 3. En A2431 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Cada pareja de llaves, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "{"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "}"
                      },
                      {
                        "type": "text",
                        "value": ", encierra una lista. Si tu Excel usa la coma para los decimales, escribe las listas en celdas y usa sus rangos."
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
              "code": "=T.TEST({10,12,14,11,13},{16,14,13,17,15},2,3)",
              "exampleId": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/t-test/1",
              "exampleTitle": "El cartel viejo y el nuevo",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/t-test/1",
        "resultado": [
          {
            "datos": {
              "code": "0.017071681",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2431. La celda muestra los decimales que caben:"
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
              "descripcion": "Excel en la hoja Scratch. A2431, seleccionada, muestra 0.0170717, con menos decimales porque no caben más. La barra de fórmulas contiene =T.TEST({10,12,14,11,13},{16,14,13,17,15},2,3).",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2431",
                        "selected": true,
                        "tabla": null,
                        "value": "0.0170717"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2431",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2431
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2432",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2432",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2432
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2433",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2433",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2433
                  }
                ],
                "selection": "A2431",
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
                  "valor": "A2431"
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
                  "valor": "=T.TEST({10,12,14,11,13},{16,14,13,17,15},2,3)"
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
                  "activa": "Scratch",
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
                "value": "El valor p es 0.017. Si los dos carteles vendieran lo mismo, una diferencia de 3 ventas o más, hacia cualquiera de los dos lados, saldría unas 2 de cada 100 veces."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Es menor que 0.05: descartas que los dos vendan lo mismo de media. El número no dice por qué. Si el cartel nuevo coincidió con días de fiesta, la causa puede ser la fiesta."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El cartel viejo y el nuevo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cinco personas hacen un examen, siguen un curso y repiten el examen. Van en el mismo orden en las dos listas. Antes: 5, 6, 4, 7 y 8. Después: 7, 7, 6, 8 y 9."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué tipo pones y por qué? Escribe la fórmula en A2432 de Scratch. ¿Qué decides con el límite 0.05?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "prueba-t",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner tipo 1 con dos grupos distintos. Excel empareja el primer día del cartel viejo con el primero del nuevo, el segundo con el segundo y así hasta el final. Esas parejas no existen."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con las ventas del ejemplo da 0.089, y ya no podrías descartar nada. Además, si escribes las ventas del cartel nuevo en otro orden, cambia. Con el tipo 3, el orden da igual."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/pronosticos-y-analisis-estadistico/t-test",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos panaderías, Norte y Sur, pesan cuatro panecillos cada una. En los dos dibujos las medias son 20 y 30 gramos. En este, el más ligero de Sur pesa más que cualquiera de Norte:"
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
                19,
                21
              ],
              "media": 20,
              "mediana": 20,
              "q1": 19.25,
              "q3": 20.75
            },
            {
              "atipicos": [],
              "bigotes": [
                29,
                31
              ],
              "media": 30,
              "mediana": 30,
              "q1": 29.25,
              "q3": 30.75
            }
          ],
          "categorias": [
            "Norte",
            "Sur"
          ],
          "descripcion": "Dos cajas pequeñas y muy separadas. La de Norte va de 19 a 21 y la de Sur, de 29 a 31.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "tipo": "caja",
          "titulo": "Panecillos muy parecidos, en gramos"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el siguiente, los pesos se mezclan. Con otros cuatro panecillos podría salir al revés:"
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
                5,
                35
              ],
              "media": 20,
              "mediana": 20,
              "q1": 7.5,
              "q3": 32.5
            },
            {
              "atipicos": [],
              "bigotes": [
                10,
                50
              ],
              "media": 30,
              "mediana": 30,
              "q1": 12.5,
              "q3": 47.5
            }
          ],
          "categorias": [
            "Norte",
            "Sur"
          ],
          "descripcion": "Dos cajas largas que se solapan en buena parte. La de Norte va de 5 a 35 y la de Sur, de 10 a 50.",
          "ejes": {},
          "etiquetas": [],
          "partes": [],
          "tipo": "caja",
          "titulo": "Panecillos muy distintos, en gramos"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La misma diferencia convence en el primero y no en el segundo."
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
            "value": "Un valor p muy pequeño puede verse como "
          },
          {
            "type": "inlineCode",
            "value": "2.1E-05"
          },
          {
            "type": "text",
            "value": ". E-05 significa «mueve el punto cinco lugares a la izquierda»: es 0.000021."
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
            "value": "A saber si la diferencia entre dos medias puede ser casualidad."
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
            "value": "Una tienda cambia el cartel de la puerta. Con el viejo, cinco días tuvieron una media de 12 ventas. Con el nuevo, otros cinco tuvieron una media de 15. ¿Vende más el cartel, o fueron días buenos? Las medias solas no lo dicen."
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
            "value": "Un valor p pequeño es una señal de que hay diferencia, no de que sea grande ni de que valga la pena. Para eso mira las medias: aquí son 3 ventas más al día."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/t-test-function",
    "requiere": [
      "analisis-de-datos/excel/agregaciones/average",
      "analisis-de-datos/excel/graficos/caja-y-bigotes"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mayor. La diferencia es la misma, pero los días de los dos carteles se mezclan, como los panecillos del segundo dibujo. Con T.TEST sale 0.47. Esa tienda no puede descartar la casualidad."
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
            "value": "Tipo 1: cada nota de antes tiene su pareja, la de la misma persona después."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=T.TEST({5,6,4,7,8},{7,7,6,8,9},2,1)"
          },
          {
            "type": "text",
            "value": " da 0.0046. Es menor que 0.05 y descartas la casualidad: todas las personas subieron 1 o 2 puntos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con tipo 3 saldría 0.15. Al olvidar quién es quién, esa subida pequeña se pierde entre notas que van de 4 a 9."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "T.TEST",
      "PRUEBA.T.N",
      "prueba t"
    ],
    "titulo": "T.TEST"
  }
};
